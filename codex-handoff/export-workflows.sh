#!/usr/bin/env bash
# LOCAL PRIVATE EXPORT. Never commit raw exports. No credentials export.
set -euo pipefail
umask 077
container="${1:-n8n}"
out="${2:-./private-n8n-export}"
mkdir -p "$out"
chmod 700 "$out"
# Confirm exact container and CLI syntax on the live n8n version first.
docker exec "$container" n8n export:workflow --help
# Export to a temporary path within container, then copy to protected local folder.
tmp="/tmp/homematch-workflows-$$.json"
trap 'docker exec "$container" rm -f "$tmp" >/dev/null 2>&1 || true' EXIT
docker exec "$container" n8n export:workflow --all --output="$tmp"
docker cp "$container:$tmp" "$out/workflows.json"
chmod 600 "$out/workflows.json"
echo "Private export saved. Review and sanitize before committing; workflow JSON can contain secrets and PII."
