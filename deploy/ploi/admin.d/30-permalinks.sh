#!/usr/bin/env bash
# Blog posts live under /blog/<slug>/; the Frontend lists them at /blog/.
# Pages keep their own /<slug>/ addresses.
set -euo pipefail

structure='/blog/%postname%/'
if [ "$(wp option get permalink_structure)" != "$structure" ]; then
  wp rewrite structure "$structure"
fi
