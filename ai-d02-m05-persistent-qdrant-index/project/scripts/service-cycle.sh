#!/usr/bin/env bash
set -Eeuo pipefail
cd "$(dirname "$0")/.."
model_dir="${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}"
docker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print("Docker server",v); sys.exit(0 if int(v.split(".")[0]) >= 28 else "Docker 28+ required")'
image="qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92"
prefix="d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')"
volume="$prefix-data"
container="$prefix-qdrant"

cleanup() {
  docker rm -f "$container" >/dev/null 2>&1 || true
  docker volume rm "$volume" >/dev/null 2>&1 || true
}
trap cleanup EXIT
docker pull "$image"
docker volume create "$volume" >/dev/null

connect() {
  binding="$(docker port "$container" 6333/tcp)"
  [[ "$binding" =~ ^127\.0\.0\.1:[0-9]+$ ]]
  base="http://$binding"
  for ((i=0; i<45; i++)); do
    if curl --noproxy '*' -fsS --max-time 2 "$base/readyz" >/dev/null 2>&1; then
      return 0
    fi
    sleep 1
  done
  docker logs "$container" >&2
  return 1
}

start() {
  docker run -d --name "$container" --publish 127.0.0.1::6333 \
    --mount "type=volume,source=$volume,target=/qdrant/storage" \
    --cap-drop ALL --security-opt no-new-privileges \
    --env QDRANT__TELEMETRY_DISABLED=true "$image" >/dev/null
  connect
}

start
docker inspect "$container" | python3 -I -c '
import json, sys
c = json.load(sys.stdin)[0]
h = c["HostConfig"]
assert c["Config"]["User"] == "1000:1000"
assert not h["Privileged"] and "ALL" in h["CapDrop"]
assert any(x.startswith("no-new-privileges") for x in h["SecurityOpt"])
assert h["PortBindings"]["6333/tcp"][0]["HostIp"] == "127.0.0.1"
assert set(h["PortBindings"]) == {"6333/tcp"}
assert len(c["Mounts"]) == 1
m = c["Mounts"][0]
assert m["Type"] == "volume" and m["Name"] == sys.argv[1] and m["Destination"] == "/qdrant/storage"
' "$volume"
echo "PASS 1: ready Qdrant, non-root, loopback and named volume"
docker port "$container" 6333/tcp
docker logs "$container" 2>&1 | tail -8

seed="$(uv run --locked qdrant-index seed --url "$base" --model-dir "$model_dir")"
printf '%s\n' "$seed"
printf '%s' "$seed" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d["upserted"]==d["point_count"]==3 and d["dimensions"]==384; assert d["sample"]["file"]=="demo.pdf" and d["sample"]["model_id"]==d["model_id"]'
echo "PASS 2: three real BGE points and source payload persisted"

lookup() {
  uv run --locked qdrant-index lookup --url "$base" --model-dir "$model_dir"
}
hit="$(lookup)"
printf '%s\n' "$hit"
printf '%s' "$hit" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d["file"]=="demo.pdf" and d["page"]==1 and abs(d["score"]-0.7857)<0.01; assert "database index" in d["text"]'
echo "PASS 3: real semantic lookup returns the source page"

if reject="$(uv run --locked qdrant-index seed --url "$base" --fixture 2>&1)"; then
  echo "Incompatible collection unexpectedly accepted" >&2
  exit 1
fi
grep -F 'Collection model/schema identity mismatch; use a new collection.' <<< "$reject"
echo "PASS 4: mismatched model rejected without rebuilding"

before="$(docker inspect -f '{{.Id}}' "$container")"
docker restart "$container" >/dev/null
connect
[[ "$(docker inspect -f '{{.Id}}' "$container")" == "$before" ]]
python3 -I -c 'import json,sys; a,b=map(json.loads,sys.argv[1:]); assert abs(a.pop("score")-b.pop("score"))<0.0001 and a==b' "$hit" "$(lookup)"
echo "PASS 5: same container restart retained lookup"

docker stop "$container" >/dev/null
docker rm "$container" >/dev/null
docker volume inspect "$volume" >/dev/null
start
[[ "$(docker inspect -f '{{.Id}}' "$container")" != "$before" ]]
after="$(uv run --locked qdrant-index inspect --url "$base" --model-dir "$model_dir")"
printf '%s\n' "$after"
printf '%s' "$after" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d["point_count"]==3 and d["dimensions"]==384; assert d["sample"]["file"]=="demo.pdf"'
python3 -I -c 'import json,sys; a,b=map(json.loads,sys.argv[1:]); assert abs(a.pop("score")-b.pop("score"))<0.0001 and a==b' "$hit" "$(lookup)"
echo "PASS 6: new Qdrant container, same volume, same count and lookup"

docker stop "$container" >/dev/null
docker rm "$container" >/dev/null
docker volume rm "$volume" >/dev/null
if docker container inspect "$container" >/dev/null 2>&1 || docker volume inspect "$volume" >/dev/null 2>&1; then
  echo "Disposable resource remains" >&2
  exit 1
fi
trap - EXIT
echo "PASS 7: removed only disposable container and volume"
echo "7 real Qdrant service lifecycle checkpoints passed"
