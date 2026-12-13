#!/usr/bin/env bash
# sandbox helper: start the local PostgreSQL if it is not running, then rebuild the test database
(pg_lsclusters 2>/dev/null | grep -q online) || (service postgresql start >/dev/null 2>&1; sleep 3)
exec "$(dirname "$0")/run-sql.sh" >/dev/null
