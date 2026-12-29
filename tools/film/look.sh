#!/bin/sh
# Contact sheet of a film: one picture every so often.  sh tools/film/look.sh film.mp4 out.jpg [every .5] [columns 12] [width 200]
n=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1" | awk -v e="${3:-.5}" -v c="${4:-12}" '{print int(($1/e+c)/c)}')
ffmpeg -v error -y -i "$1" -vf "fps=1/${3:-.5},scale=${5:-200}:-2,tile=${4:-12}x$n:padding=3" -frames:v 1 -q:v 3 "$2"
