#!/bin/sh
# Builds the site from the last commit in a clean copy, so half-finished work can never be published, tests it, and puts it in docs/.
# sh tools/publish.sh [commit]   then look, commit docs/ and push
set -e
cd "$(dirname "$0")/.."; here=$(pwd); at=$(git rev-parse "${1:-HEAD}"); w="$HOME/.tiptoe-build/release"
[ -d "$w" ] || git worktree add -q --detach "$w" "$at"
git -C "$w" checkout -q --detach -f "$at"; ln -sfn "$here/node_modules" "$w/node_modules"; ln -sfn "$(cd "$here/.tmp" && pwd -P)" "$w/.tmp"
cd "$w"; node --test tools/tests/ 2>&1 | grep -E "^ℹ (pass|fail)|^✖" ; node --test tools/tests/ > /dev/null 2>&1
node tools/release.mjs
(ROOT=docs PORT=5221 node tools/serve.mjs > /dev/null 2>&1 & echo $! > "$here/.tmp/publish-serve.pid"); sleep 1
ok=0; for d in desktop phone; do node tools/bots/live-address.mjs $d 4 http://127.0.0.1:5221/ || ok=1; done
kill "$(cat "$here/.tmp/publish-serve.pid")" 2>/dev/null || true
[ $ok = 0 ] || { echo "publish: the built copy did not play, docs untouched"; exit 1; }
cd "$here"; for f in code assets; do rm -rf "docs/$f"; done; cp -R "$w/docs/code" "$w/docs/assets" docs/; for f in index.html site.webmanifest .nojekyll; do cp "$w/docs/$f" docs/; done
node tools/studio-build.mjs | tail -2; echo "built from $(git rev-parse --short "$at")"; du -sh docs
