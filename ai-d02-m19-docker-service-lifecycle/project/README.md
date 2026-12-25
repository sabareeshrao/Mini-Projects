# D02-M19 — Local Docker Service Lifecycle and Persistent Volumes

A tiny, real HTTP service stores one JSON record in a file. It prepares you for running Qdrant separately from the Python retrieval pipeline. It is a teaching fixture, not Qdrant or a production storage service.

## Prerequisites

D01-M21 (Python project/test environments), D01-M23 (HTTP JSON clients), Python 3.12, Bash/Git Bash, curl, and a running **local** Docker Engine/Desktop (28 or newer required for loopback publication; see [Docker port publishing](https://docs.docker.com/engine/network/port-publishing/)). Linux containers are required. Docker access can confer host-level privileges: use your own development environment, not a remote/shared daemon. This lesson does not install Docker or change host permissions. The image uses Python 3.12 slim Bookworm pinned by its public multi-platform registry digest. No secrets, bind mounts, privileged containers, paid APIs or cloud are needed.

## First prove the HTTP contract without Docker

From this directory:

```bash
python -m unittest discover -s tests -v
```

Ten tests run against a real ephemeral localhost HTTP server and temporary directory, including missing records, invalid JSON and media type, a 503 readiness failure and reopening the same directory. They are **not** Docker verification.

## Then run the genuine Docker lifecycle

```bash
docker version
bash scripts/lifecycle.sh
```

The script builds the image, creates randomly named disposable resources, waits up to 45 seconds for the Docker health status, publishes 8080 to an automatically assigned **127.0.0.1** host port, and validates security settings using `docker inspect`. It writes a sample record, inspects logs, proves the same record is readable after `docker restart`, removes the container, recreates a new instance with the same named volume, and verifies the record again. Finally it runs a deliberately unhealthy instance with `FIXTURE_READY=0`, verifies HTTP 503 and Docker's unhealthy state, and removes **only its own** disposable resources. A best-effort EXIT trap runs cleanup on failure; check Docker if the daemon was unreachable. No blanket prune or volume deletion.

The image runs with UID:GID 10001:10001, no additional capabilities, no privileged flag or host mounts, read-only root filesystem and a writable named volume at /data. The image creates /data with ownership for this user; a new Docker-managed volume inherits the image directory's contents/metadata by default. Local changes to the Python source require a new image build. Containers and volumes have different lifetimes.

### HTTP contract

| Request | Status | JSON |
| --- | --- | --- |
| GET /health (ready) | 200 | {"status":"ok"} |
| GET /record (before write) | 404 | {"error":"record not found"} |
| POST /record with {"text":"vector index ready"} | 201 | {"text":"vector index ready"} |
| GET /record (including after restart and recreation) | 200 | {"text":"vector index ready"} |
| GET /health with FIXTURE_READY=0 | 503 | {"status":"unavailable"} |

POST replaces the single record atomically through a temporary file on the same volume. It requires JSON, a nonblank string up to 120 characters, and a bounded body. The readiness switch affects only /health; Docker health status signals an unhealthy container, not an automatic restart. This serial service demonstrates persistence through container lifecycle, not crash-proof durability, concurrent production workloads or authentication.

## Read the results

The browser is an interactive **static replay**: container IDs, ports, timestamps and build logs vary. Docker-specific output is explicitly expected until the actual script succeeds; native test results are from real local tests. The GitHub Actions job `docker-service-lifecycle` runs both test modes on a Docker-capable Linux runner and checks all eight lifecycle checkpoints. Inspect the job transcript for actual Docker output.

See [Docker volumes](https://docs.docker.com/engine/storage/volumes/) and [Docker HEALTHCHECK](https://docs.docker.com/reference/dockerfile/#healthcheck). Next use these lifecycle concepts with Qdrant in D02-M05.
