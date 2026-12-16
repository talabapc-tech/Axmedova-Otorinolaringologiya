# -*- coding: utf-8 -*-
"""Verify rendered MP4 integrity, codec, resolution, fps, duration, and audio streams."""
import pathlib, re, subprocess, sys
import imageio_ffmpeg

FF = imageio_ffmpeg.get_ffmpeg_exe()
mp4 = pathlib.Path(sys.argv[1])
if not mp4.exists():
    sys.exit(f"MISSING: {mp4}")

p = subprocess.run([FF, "-i", str(mp4)], stderr=subprocess.PIPE, stdout=subprocess.PIPE, text=True)
info = p.stderr
dur = re.search(r"Duration:\s*([0-9:.]+)", info)
vstream = re.search(r"Stream #0:0.*Video:.*", info)
astream = re.search(r"Stream #0:1.*Audio:.*", info)
mb = mp4.stat().st_size / (1024 * 1024)
print(f"File: {mp4.name} ({mb:.2f} MB)")
print(f"Duration: {dur.group(1) if dur else 'unknown'}")
print(f"Video: {vstream.group(0) if vstream else 'MISSING'}")
print(f"Audio: {astream.group(0) if astream else 'MISSING'}")
