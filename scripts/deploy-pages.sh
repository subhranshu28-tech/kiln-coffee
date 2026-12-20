#!/usr/bin/env bash
# Build the site and publish the static output to the gh-pages branch.
# GitHub Pages serves that branch directly; main keeps the source.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root"

remote="$(git remote get-url origin)"
slug="$(printf '%s' "$remote" | sed -E 's#(git@github.com:|https://github.com/)##; s#\.git$##')"
repo_name="${slug##*/}"

pnpm build
touch dist/.nojekyll

cd dist
cleanup() { rm -rf .git; }
trap cleanup EXIT

rm -rf .git
git init -q -b gh-pages
git add -A
git commit -q -m "publish: static build $(date -u +%Y-%m-%dT%H:%M:%SZ)"
git remote add origin "$remote"
git push -f origin gh-pages

echo "Published gh-pages from $root/dist"

if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
  # Create the Pages site if needed, otherwise leave the existing config alone.
  gh api -X POST "repos/${slug}/pages" \
    -f "source[branch]=gh-pages" -f "source[path]=/" >/dev/null 2>&1 || true
fi

echo "GitHub Pages will rebuild shortly:"
echo "  https://${slug%%/*}.github.io/${repo_name}/"
