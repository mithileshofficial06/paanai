"""Final pass for film v2: GPU (NVENC) H.264 encode, TV colour range, -14 LUFS for YouTube.
Usage: python film2/tools/master.py out/film2/riso_raw.mp4 out/Paanai_Film_Riso.mp4
"""
import subprocess
import sys

import os

src, dst = sys.argv[1], sys.argv[2]
# Remotion's bundled ffmpeg 7: its NVENC works with the installed driver (591.x); newer builds need driver 610+.
ff = os.path.join(os.path.dirname(__file__), '..', '..', 'node_modules', '@remotion', 'compositor-win32-x64-msvc', 'ffmpeg.exe')
cmd = [ff, '-y', '-loglevel', 'error', '-stats', '-i', src,
       '-vf', 'scale=in_range=pc:out_range=tv,format=yuv420p',
       '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
       '-c:v', 'h264_nvenc', '-preset', 'p7', '-tune', 'hq', '-rc', 'vbr', '-cq', '16', '-b:v', '24M', '-maxrate', '40M', '-bufsize', '80M',
       '-profile:v', 'high', '-movflags', '+faststart',
       '-af', 'loudnorm=I=-14:TP=-1:LRA=9', '-c:a', 'aac', '-b:a', '320k', '-ar', '48000', dst]
subprocess.run(cmd, check=True)
print('wrote', dst)
