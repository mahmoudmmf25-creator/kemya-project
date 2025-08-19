#!/usr/bin/env bash
set -euo pipefail
pnpm --filter backend run generate:openapi
pnpm --filter backend run generate:graphql || true