#!/usr/bin/env bash
# Rebuild the GitBook in gitbook/ from the site.
#   one-time setup:  python3 -m venv .venv-gitbook && .venv-gitbook/bin/pip install -r infra/gitbook/requirements.txt
#                    .venv-gitbook/bin/playwright install chromium-headless-shell
#   then:            infra/gitbook/build.sh
set -euo pipefail
cd "$(dirname "$0")/../.."
PY=${PY:-.venv-gitbook/bin/python}
SNAP=$(mktemp -d)
trap 'rm -rf "$SNAP"' EXIT
PAGES=$("$PY" -c "import sys; sys.argv=['x','.','/dev/null']; exec(open('infra/gitbook/convert.py').read().split('if __name__')[0]); print('\n'.join(pages()))")
# Each page is opened in a headless browser so script-drawn diagrams and text are captured.
echo "$PAGES" | xargs "$PY" infra/gitbook/snapshot.py . "$SNAP" >/dev/null
"$PY" infra/gitbook/convert.py . gitbook "$SNAP"
