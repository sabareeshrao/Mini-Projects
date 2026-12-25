#!/usr/bin/env bash
set -Eeuo pipefail
cd "$(dirname "$0")/.."
docker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print("Docker server", v); sys.exit(0 if int(v.split(".")[0]) >= 28 else "Docker 28+ required for loopback isolation")'
prefix="d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')"
image="$prefix:fixture"
volume="$prefix-data"
container="$prefix-service"

cleanup() {
  docker rm -f "$container" >/dev/null 2>&1 || true
  docker volume rm "$volume" >/dev/null 2>&1 || true
  docker image rm "$image" >/dev/null 2>&1 || true
}
trap cleanup EXIT
docker build --pull -t "$image" .
docker volume create "$volume" >/dev/null

start_container() {
  docker run -d --name "$container" \
    --publish 127.0.0.1::8080 \
    --mount "type=volume,source=$volume,target=/data" \
    --read-only --cap-drop ALL --security-opt no-new-privileges \
    --env "FIXTURE_READY=$1" "$image" >/dev/null
  local binding
  binding="$(docker port "$container" 8080/tcp)"
  [[ "$binding" =~ ^127\.0\.0\.1:[0-9]+$ ]]
  base="http://$binding"
}

wait_health() {
  local wanted="$1" state
  for ((i=0; i<45; i++)); do
    state="$(docker inspect --format '{{.State.Health.Status}}' "$container")"
    [[ "$state" != "$wanted" ]] || return 0
    sleep 1
  done
  docker logs "$container" >&2
  echo "Expected health $wanted, found $state" >&2
  return 1
}

expect_http() {
  local expected="$1" status="$2" actual
  shift 2
  actual="$(curl --noproxy '*' -sS --max-time 5 -w $'\n%{http_code}' "$@")"
  if [[ "$actual" != "$expected"$'\n'"$status" ]]; then
    printf 'Unexpected response: %s\n' "$actual" >&2
    return 1
  fi
  printf 'HTTP %s %s\n' "$status" "$expected"
}

start_container 1
wait_health healthy
docker inspect "$container" | python3 -I -c '
import json, sys
c = json.load(sys.stdin)[0]
h = c["HostConfig"]
assert c["Config"]["User"] == "10001:10001"
assert not h["Privileged"] and h["ReadonlyRootfs"]
assert "ALL" in h["CapDrop"]
assert any(s.startswith("no-new-privileges") for s in h["SecurityOpt"])
assert h["PortBindings"]["8080/tcp"][0]["HostIp"] == "127.0.0.1"
m = c["Mounts"]
assert len(m) == 1 and m[0]["Type"] == "volume"
assert m[0]["Name"] == sys.argv[1] and m[0]["Destination"] == "/data" and m[0]["RW"]
' "$volume"
echo "PASS 1: healthy, loopback only, non-root, read-only root, named volume"
docker port "$container" 8080/tcp
expect_http '{"status":"ok"}' 200 "$base/health"
expect_http '{"error":"record not found"}' 404 "$base/record"
echo "PASS 2: health and initially empty store"
sample='{"text":"vector index ready"}'
expect_http "$sample" 201 -H 'Content-Type: application/json' -d "$sample" "$base/record"
expect_http "$sample" 200 "$base/record"
echo "PASS 3: write and read"
logs="$(docker logs "$container" 2>&1)"
grep -F 'Fixture listening on 0.0.0.0:8080' <<< "$logs"
grep -F '"POST /record HTTP/1.1" 201' <<< "$logs"
echo "PASS 4: app logs expose startup and successful write"

before="$(docker inspect --format '{{.Id}}' "$container")"
docker restart "$container" >/dev/null
wait_health healthy
binding="$(docker port "$container" 8080/tcp)"
[[ "$binding" =~ ^127\.0\.0\.1:[0-9]+$ ]]
base="http://$binding"
[[ "$(docker inspect --format '{{.Id}}' "$container")" == "$before" ]]
expect_http "$sample" 200 "$base/record"
echo "PASS 5: same container restart retained record"
docker stop "$container" >/dev/null
docker rm "$container" >/dev/null
if docker container inspect "$container" >/dev/null 2>&1; then
  echo "Removed container still exists" >&2
  exit 1
fi
docker volume inspect "$volume" >/dev/null
start_container 1
wait_health healthy
[[ "$(docker inspect --format '{{.Id}}' "$container")" != "$before" ]]
expect_http "$sample" 200 "$base/record"
echo "PASS 6: new container, same named volume, same record"

docker stop "$container" >/dev/null
docker rm "$container" >/dev/null
start_container 0
wait_health unhealthy
expect_http '{"status":"unavailable"}' 503 "$base/health"
echo "PASS 7: deliberate HTTP 503 causes Docker unhealthy"
docker stop "$container" >/dev/null
docker rm "$container" >/dev/null
docker volume rm "$volume" >/dev/null
docker image rm "$image" >/dev/null
if docker container inspect "$container" >/dev/null 2>&1 ||
   docker volume inspect "$volume" >/dev/null 2>&1 ||
   docker image inspect "$image" >/dev/null 2>&1; then
  echo "Disposable object still exists" >&2
  exit 1
fi
trap - EXIT
echo "PASS 8: removed only the disposable container, volume and image"
echo "8 Docker lifecycle checkpoints passed"
