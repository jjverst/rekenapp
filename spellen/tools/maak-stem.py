#!/usr/bin/env python3
"""Maakt stem/<sleutel>.mp3 voor elke zin uit zinnen.js.
Gebruik:
  python3 maak-stem.py piper  <pad-naar-piper> <model.onnx>   (gratis Vlaamse stem 'Nathalie')
  GOOGLE_TTS_KEY=... python3 maak-stem.py google [stemnaam]    (Google Cloud, nl-BE)
Bestaande mp3's worden overschreven; voeg --nieuw toe om enkel ontbrekende te maken."""
import json, os, subprocess, sys, base64, urllib.request, tempfile
hier = os.path.dirname(os.path.abspath(__file__))
uit = os.path.join(hier, '..', 'stem'); os.makedirs(uit, exist_ok=True)
zinnen = json.loads(subprocess.check_output(['node', os.path.join(hier, 'zinnen-json.js')]))
args = [a for a in sys.argv[1:] if a != '--nieuw']; enkelNieuw = '--nieuw' in sys.argv
motor = args[0]
for k, t in zinnen.items():
    doel = os.path.join(uit, k + '.mp3')
    if enkelNieuw and os.path.exists(doel): continue
    if motor == 'piper':
        with tempfile.NamedTemporaryFile(suffix='.wav') as w:
            subprocess.run([args[1], '-m', args[2], '--length-scale', '1.05', '-f', w.name], input=t.encode(), check=True, capture_output=True)
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', w.name, '-ac', '1', '-codec:a', 'libmp3lame', '-q:a', '5', doel], check=True)
    else:
        stem = args[1] if len(args) > 1 else 'nl-BE-Chirp3-HD-Zephyr'
        body = json.dumps({'input': {'text': t}, 'voice': {'languageCode': 'nl-BE', 'name': stem},
                           'audioConfig': {'audioEncoding': 'MP3'}}).encode()
        req = urllib.request.Request('https://texttospeech.googleapis.com/v1/text:synthesize', data=body,
                                     headers={'Content-Type': 'application/json', 'X-Goog-Api-Key': os.environ['GOOGLE_TTS_KEY']})
        open(doel, 'wb').write(base64.b64decode(json.load(urllib.request.urlopen(req))['audioContent']))
    print(k, end=' ', flush=True)
print('\nklaar')
