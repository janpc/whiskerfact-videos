#!/usr/bin/env python3
"""Busca fotogramas rotos sueltos (destellos de un solo fotograma) en un mp4.
Uso: python3 glitch_check.py <video.mp4>   -> sale con código 1 si hay alguno (FAIL)."""
import subprocess, sys
import numpy as np
cmd = ['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-vf', 'scale=108:192', '-f', 'rawvideo', '-pix_fmt', 'gray', '-']
d = np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.uint8).reshape(-1, 192, 108).astype(float)
df = np.abs(np.diff(d, axis=0)).mean((1, 2))
bad = [i for i in range(1, len(d) - 1) if df[i - 1] > 15 and df[i] > 15]
if bad:
    print(f'FAIL fotogramas rotos: {bad} (s: {[round(i / 30, 2) for i in bad]})'); sys.exit(1)
print(f'OK {len(d)} fotogramas, ninguno roto')
