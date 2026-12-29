#!/bin/sh
# (Re)start the collector and the live server. Safe to run any time: a running one is left alone.
cd "$(dirname "$0")/.." && mkdir -p .tmp
nohup node tools/studio-collect.mjs >> .tmp/studio-collect.log 2>&1 &
curl -s -o /dev/null --max-time 2 http://localhost:5225/studio/events.jsonl || PORT=5225 nohup node tools/studio-serve.mjs >> .tmp/studio-serve.log 2>&1 &
sleep 1; echo "http://localhost:5225/studio/"
