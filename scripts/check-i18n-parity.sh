#!/usr/bin/env bash
# i18n parity + fixed heading IDs, for every translated locale (each directory under i18n/).
#
# 1. Every English doc under docs/ has a translated file at the same path under
#    i18n/<locale>/docusaurus-plugin-content-docs/current/ (and every _category_.json label is translated in current.json
#    is NOT checked here — Docusaurus falls back to English, which the browser pass catches).
#    Every release-notes post under blog/ has a translated file of the same name under
#    i18n/<locale>/docusaurus-plugin-content-blog/ (otherwise that locale shows the English post).
# 2. Every line "<docs-relative-path> <id>" in scripts/fixed-ids.txt exists as "{#<id>}" in the English file and in
#    every locale's file. These IDs are a contract: the plugin deep-links to them, so they never change.
#
# Exit 0 = parity and IDs OK; 1 = something missing (each problem printed).
set -uo pipefail
cd "$( dirname "$0" )/.."
fail=0
locales=()
for d in i18n/*/; do
  locales+=("$(basename "$d")")
done
[ ${#locales[@]} -gt 0 ] || { echo "no locales under i18n/"; exit 1; }
docs=0
posts=0
ids=0
for loc in "${locales[@]}"; do
  DOCS_ROOT="i18n/$loc/docusaurus-plugin-content-docs/current"
  BLOG_ROOT="i18n/$loc/docusaurus-plugin-content-blog"
  while IFS= read -r -d '' f; do
    rel="${f#docs/}"
    docs=$((docs + 1))
    if [ ! -f "$DOCS_ROOT/$rel" ]; then
      echo "MISSING $loc: $DOCS_ROOT/$rel (for docs/$rel)"
      fail=1
    fi
  done < <(find docs -type f \( -name '*.md' -o -name '*.mdx' \) -print0)
  if [ -d blog ]; then
    while IFS= read -r -d '' f; do
      rel="${f#blog/}"
      posts=$((posts + 1))
      if [ ! -f "$BLOG_ROOT/$rel" ]; then
        echo "MISSING $loc: $BLOG_ROOT/$rel (for blog/$rel)"
        fail=1
      fi
    done < <(find blog -type f \( -name '*.md' -o -name '*.mdx' \) -print0)
  fi
  while read -r rel id; do
    id="${id%$'\r'}"   # CRLF checkout on Windows leaves "\r" on the last field
    [ -z "${rel:-}" ] && continue
    case "$rel" in \#*) continue ;; esac
    ids=$((ids + 1))
    for f in "docs/$rel" "$DOCS_ROOT/$rel"; do
      if [ ! -f "$f" ]; then
        echo "MISSING FILE for fixed id {#$id}: $f"
        fail=1
      elif ! grep -qF "{#$id}" "$f"; then
        echo "MISSING ID {#$id} in $f"
        fail=1
      fi
    done
  done < scripts/fixed-ids.txt
done
echo "i18n parity: ${#locales[@]} locales (${locales[*]}): $docs doc files and $posts release-notes posts checked, $ids fixed ids checked against EN"
exit $fail
