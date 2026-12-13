#!/usr/bin/env bash
# Applies the Supabase shim + every migration (the real production files) to a throw-away PostgreSQL database.
# Defaults: postgres@127.0.0.1:5432 password "postgres" (override with KM_PG_HOST / KM_PG_PORT / KM_PG_USER / KM_PG_PASSWORD / KM_TEST_DB).
set -euo pipefail
DB=${KM_TEST_DB:-km_test}
cd "$(dirname "$0")/.."
export PGPASSWORD="${KM_PG_PASSWORD:-postgres}"
P=(psql -h "${KM_PG_HOST:-127.0.0.1}" -p "${KM_PG_PORT:-5432}" -U "${KM_PG_USER:-postgres}" -v ON_ERROR_STOP=1 -q -X)
"${P[@]}" -d postgres -c "drop database if exists $DB"
"${P[@]}" -d postgres -c "create database $DB"
for f in supabase/tests/00_supabase_shim.sql supabase/migrations/*.sql; do echo "apply $f"; "${P[@]}" -d "$DB" -f "$f"; done
