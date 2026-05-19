#!/usr/bin/env bash

set -uo pipefail

# Move to repo root so npm script resolution is deterministic.
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/../.." && pwd)"
cd "${REPO_ROOT}" || {
  echo '{"continue":false,"stopReason":"Could not access repository root.","systemMessage":"Stop blocked: could not access repository root to run tests."}'
  exit 2
}

if npm run test -- --run >/dev/null 2>&1; then
  echo '{"continue":true,"systemMessage":"Tests passed at stop hook."}'
  exit 0
fi

echo '{"continue":false,"stopReason":"Automated tests failed.","systemMessage":"Stop blocked: test suite failed. Fix failing tests before ending the agent session."}'
exit 2