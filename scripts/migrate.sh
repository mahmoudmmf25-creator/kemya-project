#!/usr/bin/env bash
set -euo pipefail
pnpm --filter backend prisma migrate deploy