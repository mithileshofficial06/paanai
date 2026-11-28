"""Placeholder narration for film v2 (until Mithilesh records his own).
Reads film/narration.json, writes public/film/vo/<id>.mp3 and film/vo.json with each line's length
and word timings (for the captions). Usage: python film/tools/tts.py [voice]
"""
import asyncio
import json
import os
import subprocess
import sys

import edge_tts
import imageio_ffmpeg

HERE = os.path.dirname(os.path.abspath(__file__))
FILM = os.path.dirname(HERE)
OUT = os.path.join(FILM, '..', 'public', 'film2', 'vo')
FF = imageio_ffmpeg.get_ffmpeg_exe()
os.makedirs(OUT, exist_ok=True)
spec = json.load(open(os.path.join(FILM, 'narration.json'), encoding='utf8'))
voice = next((a for a in sys.argv[1:] if not a.startswith('--')), spec['voice'])


def duration(path: str) -> float:
    r = subprocess.run([FF, '-i', path, '-f', 'null', '-'], capture_output=True, text=True)
    t = [l for l in r.stderr.splitlines() if 'time=' in l][-1]
    hh, mm, ss = t.split('time=')[1].split()[0].split(':')
    return int(hh) * 3600 + int(mm) * 60 + float(ss)


async def one(line: dict) -> dict:
    raw = os.path.join(OUT, f"{line['id']}.raw.mp3")
    words = []
    com = edge_tts.Communicate(line.get('say', line['text']), voice, rate=spec['rate'], boundary='WordBoundary')
    with open(raw, 'wb') as fh:
        async for ch in com.stream():
            if ch['type'] == 'audio':
                fh.write(ch['data'])
            elif ch['type'] == 'WordBoundary':
                words.append({'w': ch['text'], 't': ch['offset'] / 1e7, 'd': ch['duration'] / 1e7})
    dst = os.path.join(OUT, f"{line['id']}.mp3")
    # Warm it up a little: gentle low shelf, de-harsh the top, even loudness.
    subprocess.run([FF, '-y', '-loglevel', 'error', '-i', raw, '-af',
                    'highpass=f=70,bass=g=2.5:f=140,treble=g=-1.5:f=7000,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,loudnorm=I=-16:TP=-1.5:LRA=8',
                    '-ar', '48000', '-ac', '2', '-b:a', '192k', dst], check=True)
    os.remove(raw)
    d = duration(dst)
    print(f"{line['id']:8s} {d:5.2f}s  {line['text'][:60]}")
    return {'id': line['id'], 'text': line['text'], 'dur': round(d, 3), 'words': words}


async def main():
    # Keep lines already made (the voice service drops connections); only make the missing ones.
    vo_path = os.path.join(FILM, 'vo.json')
    done = {}
    if os.path.exists(vo_path) and '--all' not in sys.argv:
        done = {r['id']: r for r in json.load(open(vo_path, encoding='utf8'))['lines'] if os.path.exists(os.path.join(OUT, r['id'] + '.mp3'))}
    res = []
    for line in spec['lines']:
        if line['id'] in done:
            res.append(done[line['id']])
            continue
        for attempt in range(3):
            try:
                res.append(await one(line))
                break
            except Exception as e:  # network hiccup
                print('retry', line['id'], e)
                await asyncio.sleep(2)
    order = {l['id']: i for i, l in enumerate(spec['lines'])}
    res.sort(key=lambda r: order[r['id']])
    json.dump({'voice': voice, 'lines': res}, open(vo_path, 'w'), indent=1)
    missing = [l['id'] for l in spec['lines'] if l['id'] not in {r['id'] for r in res}]
    print('missing', missing)
    print('total', round(sum(r['dur'] for r in res), 1), 's')


asyncio.run(main())
