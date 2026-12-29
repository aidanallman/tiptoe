#!/bin/sh
# Prints a folder for bulky output (frames, raw video): the external drive if it is mounted, else the local work folder.
here=$(cd "$(dirname "$0")/.." && pwd); d=$(cat "$here/.tmp/bigdisk" 2>/dev/null)
if [ -n "$d" ] && [ -d "$d" ] && [ -w "$d" ]; then echo "$d"; else echo "$here/deliverables/work"; fi
