#!/usr/bin/env bash
# Deploy production lên Vercel hoàn toàn bằng CLI (cần `vercel login` một lần).
#   bash scripts/deploy-vercel.sh            # link (lần đầu) + đẩy biến môi trường + deploy --prod
# Biến lấy từ apps/web/.env.production.local (không commit).
set -euo pipefail
cd "$(dirname "$0")/.."
ENV_FILE=apps/web/.env.production.local
[ -f "$ENV_FILE" ] || { echo "Thiếu $ENV_FILE"; exit 1; }

# Monorepo: deploy từ gốc repo (cần legacy/ và packages/), Root Directory của project = apps/web
if [ ! -f .vercel/project.json ]; then
  vercel link --yes --project math-tutor
fi
PROJECT_ID=$(node -p "require('./.vercel/project.json').projectId")
vercel api "/v9/projects/$PROJECT_ID" -X PATCH --raw-field rootDirectory=apps/web --raw-field framework=nextjs >/dev/null \
  || echo "Không đặt được Root Directory bằng API: đặt tay Settings → Build → Root Directory = apps/web"

while IFS='=' read -r name value; do
  [[ -z "$name" || "$name" == \#* ]] && continue
  printf '%s' "$value" | vercel env add "$name" production --force >/dev/null
  echo "env: $name"
done < "$ENV_FILE"

vercel deploy --prod --yes
