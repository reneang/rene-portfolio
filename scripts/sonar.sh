#!/usr/bin/env bash
# Scan with a throwaway SonarQube Community Build and fail on any open security or reliability issue.
# The server starts empty on every run, so it checks all the code and keeps no history.
set -euo pipefail
server=sonarqube@sha256:823d10b1fb7b1524c9abd339f13caefbe52a5d1e26f5b3d436099b0aa7e941dc
scanner=sonarsource/sonar-scanner-cli@sha256:8bb84373f00346f9a579adb7ccb2999f8cd050ab7167fa9ae08a16069de03c84
url=http://localhost:9000

trap 'docker rm -f sonar >/dev/null 2>&1 || true' EXIT
docker run -d --name sonar -p 127.0.0.1:9000:9000 -e SONAR_ES_BOOTSTRAP_CHECKS_DISABLE=true "$server" >/dev/null

for _ in $(seq 60); do
  curl -sf "$url/api/system/status" | grep -q '"status":"UP"' && break
  sleep 5
done
curl -sf "$url/api/system/status" | grep -q '"status":"UP"' || { docker logs --tail 50 sonar; exit 1; }

# Replace the default admin password, then make a token for the scanner.
password="Ci-$(openssl rand -hex 16)-A1!"
curl -sf -u admin:admin "$url/api/users/change_password" \
  --data-urlencode login=admin --data-urlencode previousPassword=admin --data-urlencode "password=$password"
token=$(curl -sf -u "admin:$password" -X POST "$url/api/user_tokens/generate?name=ci" | jq -r .token)

# The gate wait only makes the scanner stay until the server has finished the report.
docker run --rm --network host -v "$PWD:/usr/src" -e SONAR_HOST_URL="$url" -e SONAR_TOKEN="$token" "$scanner" \
  -Dsonar.projectKey=portfolio -Dsonar.sources=src,astro.config.mjs -Dsonar.scm.disabled=true \
  -Dsonar.qualitygate.wait=true

issues=$(curl -sf -u "$token:" "$url/api/issues/search?components=portfolio&resolved=false&impactSoftwareQualities=SECURITY,RELIABILITY")
echo "$issues" | jq -r '.issues[] | "\(.component):\(.line // 0) \(.rule) \(.message)"'
count=$(echo "$issues" | jq .total)
echo "Open security or reliability issues: $count"
[ "$count" -eq 0 ]
