#!/usr/bin/env bash
# Registers the Gravity Forms license, read from the deploy's COMPOSER_AUTH
# (gq.ops.json composer.logins), never from the repository or argv.
set -euo pipefail

wp eval-file scripts/configure-gravity-forms.php
