#!/usr/bin/env bash
# Sao lưu database production (Supabase math-tutor) về máy này. Chạy tay hoặc launchd mỗi đêm.
#   bash scripts/backup-db.sh
# Lưu ở ~/Backups/math-tutor (ngoài repo: có dữ liệu học sinh), quyền 600, giữ 30 bản mới nhất.
# Khôi phục: xem docs/BACKUP.md
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="${BACKUP_DIR:-$HOME/Backups/math-tutor}"
KEEP="${BACKUP_KEEP:-30}"
PG_BIN="${PG_BIN:-/opt/homebrew/opt/postgresql@17/bin}"
umask 077
mkdir -p "$OUT"
LOG="$OUT/backup.log"
log() { echo "$(date '+%F %T') $*" >>"$LOG"; }

set -a; . "$ROOT/.env.local"; set +a
: "${SUPABASE_PROJECT_REF:?thiếu SUPABASE_PROJECT_REF trong .env.local}"
: "${SUPABASE_DB_PASSWORD:?thiếu SUPABASE_DB_PASSWORD trong .env.local}"
export PGPASSWORD="$SUPABASE_DB_PASSWORD" PGCONNECT_TIMEOUT=20
CONN="host=aws-1-ap-northeast-2.pooler.supabase.com port=5432 user=postgres.$SUPABASE_PROJECT_REF dbname=postgres sslmode=require"

STAMP="$(date '+%Y-%m-%d_%H%M%S')"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

# 1) toàn bộ schema public (cấu trúc + dữ liệu)
"$PG_BIN/pg_dump" "$CONN" --schema=public --no-owner --no-privileges -Fc -f "$WORK/public.dump"
# 2) tài khoản giáo viên (auth.users, auth.identities): chỉ dữ liệu
"$PG_BIN/pg_dump" "$CONN" --data-only --table=auth.users --table=auth.identities --no-owner -Fc -f "$WORK/auth.dump"

DEST="$OUT/math-tutor_$STAMP.tar"
tar -cf "$DEST" -C "$WORK" public.dump auth.dump
chmod 600 "$DEST"

# kiểm nhanh: đọc được và có bảng events
COUNT=$("$PG_BIN/pg_restore" -l "$WORK/public.dump" | grep -c "TABLE DATA public events" || true)
[ "$COUNT" -ge 1 ] || { log "LỖI: bản sao lưu không có bảng events"; exit 1; }
SIZE=$(du -h "$DEST" | cut -f1)
EV=$(psql "$CONN" -At -c "select count(*) from public.events" 2>/dev/null || echo '?')
log "OK $DEST ($SIZE, events=$EV)"

# giữ KEEP bản mới nhất
ls -1t "$OUT"/math-tutor_*.tar 2>/dev/null | tail -n +"$((KEEP + 1))" | xargs -r rm -f
echo "Đã sao lưu: $DEST ($SIZE, $EV sự kiện)"
