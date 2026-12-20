#!/usr/bin/env bash
# Runs a bench page once in headless Chrome and prints its result, so a run is one command.
#   bench/run.sh bench <out> [query]        per-frame benchmark (bench.ts); query e.g. "quick" or "kinds=fib-retracement&strip=clip"
#   bench/run.sh look  <out> [ref] [query]  every tool's look (look.ts); ref = an earlier look run to compare with; query e.g. "fields=extendLeft"
# Needs the bench server: npx vite --config vite.bench.config.ts (port 3100). Restart it after switching git
# branches: it keeps modules of the old branch and the page fails with "does not provide an export named ...".
# Paints in software (--disable-gpu): compare runs with each other, not with a GPU browser.
set -u
mode="$1"; out="$2"
root="$(cd "$(dirname "$0")" && pwd)"
res="$root/results/$out.txt"
if [ "$mode" = look ]; then ref="${3:-}"; q="${4:-}"; url="http://127.0.0.1:3100/look.html?out=$out${ref:+&ref=$ref}${q:+&$q}"; size=1600,1400; wait=120
else q="${3:-}"; url="http://127.0.0.1:3100/?out=$out${q:+&$q}"; size=1600,1000; wait=600; fi
: > "$res"
google-chrome --headless=new --disable-gpu --no-sandbox --user-data-dir="$root/.chrome" --window-size="$size" "$url" >/dev/null 2>&1 &
pid=$!
for _ in $(seq 1 "$wait"); do [ -s "$res" ] && break; sleep 1; done
kill "$pid" 2>/dev/null; wait "$pid" 2>/dev/null
if [ ! -s "$res" ]; then echo "no result for $out (is the bench server up, and fresh?)"; exit 1; fi
if [ "$mode" = look ]; then grep -v '^hash ' "$res"; else sed -n '/ms per frame/,$p' "$res" | grep -v '^JSON'; fi
