#!/usr/bin/env bash
# Sync this fork with upstream (UDS-Potsdam-Innovation-Lab/buzz-artefakte).
#
#   tools/sync-upstream.sh            # dry run: what is new upstream, is the fork still on top of it
#   tools/sync-upstream.sh --apply    # fast-forward master, rebase nonopp/main on it, rebuild plugins
#
# Nothing is ever pushed. After --apply, review `git log -1` / `git diff` and push by hand:
#   git push fork nonopp/main
set -euo pipefail
cd "$(dirname "$0")/.."

APPLY=0
[ "${1:-}" = "--apply" ] && APPLY=1
[ "${1:-}" != "" ] && [ "$APPLY" = 0 ] && { echo "unknown option: $1"; exit 2; }

git fetch --quiet origin
git fetch --quiet fork || echo "note: could not fetch 'fork' (offline?) — continuing with local refs"

UP="$({ git rev-parse origin/master; })"
if git merge-base --is-ancestor "$UP" master; then
  echo "upstream master : $(git rev-parse --short "$UP") — already in master"
else
  echo "upstream master : $(git rev-parse --short "$UP") — NEW commits:"
  git log --oneline --no-decorate master..origin/master | sed 's/^/    /'
fi

BEHIND=0
if git merge-base --is-ancestor "$UP" nonopp/main; then
  echo "nonopp/main     : on top of upstream ✔"
else
  BEHIND=1
  echo "nonopp/main     : BEHIND upstream — needs rebase onto $(git rev-parse --short "$UP")"
  git log --oneline --no-decorate nonopp/main..origin/master | sed 's/^/    /'
fi
echo "fork commits    : $(git rev-list --count master..nonopp/main) on top of master"
echo "fork remote     : $(git rev-parse --short fork/nonopp/main 2>/dev/null || echo n/a) (fork/nonopp/main)"

if [ "$APPLY" = 0 ]; then
  echo
  echo "dry run — nothing changed. Re-run with --apply to fast-forward master and rebase nonopp/main."
  exit 0
fi

echo
echo "→ fast-forward master to upstream"
git checkout --quiet master
git merge --ff-only --quiet origin/master

echo "→ rebase nonopp/main onto master"
git checkout --quiet nonopp/main
if [ "$BEHIND" = 1 ] || ! git merge-base --is-ancestor master nonopp/main; then
  git rebase master
else
  echo "   already up to date, nothing to rebase"
fi

echo "→ rebuild plugins (tickets, course)"
for p in tickets course; do
  if [ -f "$p/package.json" ] && [ -d "$p/node_modules" ]; then
    (cd "$p" && npm run build --silent) && echo "   $p ✔"
  else
    echo "   $p — skipped (no node_modules: run npm install in $p/ first)"
  fi
done

echo
echo "done. check the result, then:  git push fork nonopp/main"
git log --oneline --no-decorate -3
