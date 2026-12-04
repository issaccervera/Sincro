"""Voces de ElevenLabs para Sincro (Delfi + narración de videos). El resto sigue con Kokoro.
Uso:
  python el_build.py voices                       -> lista voces en español
  python el_build.py sample VOICE_ID [VOICE_ID…]  -> muestras en ../sincro-tools/el_samples/
  python el_build.py build VOICE_ID u04 u05 …     -> genera Delfi + videos de esas unidades (orden dado)
  python el_build.py revert u04                   -> regresa esa unidad a Kokoro
La llave la pone el proxy (encabezado xi-api-key); aquí no se guarda ninguna llave.
Cada audio de Kokoro se respalda en audio/kokoro/<hash>.mp3 antes de reemplazarlo."""
import json, os, shutil, sys, time, urllib.request, urllib.error

HERE = os.path.dirname(os.path.abspath(__file__))
AUDIO = os.path.join(HERE, '..', 'sincro', 'audio')
BACKUP = os.path.join(AUDIO, 'kokoro')
LEDGER = os.path.join(HERE, 'el_done.json')
API = 'https://api.elevenlabs.io/v1'
MODEL = 'eleven_multilingual_v2'
SETTINGS = {'stability': 0.5, 'similarity_boost': 0.8, 'style': 0.25, 'use_speaker_boost': True}
SAMPLE = '¡Hola, Biridiana! Soy Delfi. Hoy vamos con las penalizaciones: si una atleta usa el fondo de la alberca para impulsarse, se restan ocho puntos de la rutina. ¡Tú puedes!'

sys.path.insert(0, HERE)
from tts_build import norm  # mismos números y códigos en palabras que con Kokoro


def req(path, body=None):
    data = json.dumps(body).encode() if body is not None else None
    r = urllib.request.Request(API + path, data=data, method='POST' if data else 'GET',
                               headers={'Content-Type': 'application/json', 'xi-api-key': 'proxy-injected', 'Accept': 'audio/mpeg, application/json'})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(r, timeout=120) as res:
                return res.read()
        except urllib.error.HTTPError as e:
            msg = e.read().decode('utf8', 'replace')[:300]
            if e.code in (429, 500, 502, 503) and attempt < 3:
                time.sleep(3 * (attempt + 1)); continue
            raise SystemExit(f'ElevenLabs {e.code}: {msg}')


def tts(voice, text):
    return req(f'/text-to-speech/{voice}?output_format=mp3_44100_64', {'text': norm(text), 'model_id': MODEL, 'voice_settings': SETTINGS})


def credits():
    s = json.loads(req('/user/subscription'))
    return s.get('tier'), s.get('character_count', 0), s.get('character_limit', 0)


def main():
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'help'
    if cmd == 'voices':
        vs = json.loads(req('/voices'))['voices']
        for v in vs:
            lab = v.get('labels') or {}
            print(v['voice_id'], '|', v['name'], '|', lab.get('gender', ''), lab.get('accent', ''), lab.get('language', ''), '|', (v.get('description') or '')[:60])
        print('plan:', credits())
        return
    if cmd == 'sample':
        out = os.path.join(HERE, 'el_samples'); os.makedirs(out, exist_ok=True)
        for v in sys.argv[2:]:
            open(os.path.join(out, v + '.mp3'), 'wb').write(tts(v, SAMPLE)); print('ok', v)
        print('plan:', credits())
        return
    items = json.load(open(os.path.join(HERE, 'texts.json')))
    done = json.load(open(LEDGER)) if os.path.exists(LEDGER) else {}
    if cmd == 'revert':
        units = set(sys.argv[2:])
        for it in items:
            if it['u'] in units and it['h'] in done:
                shutil.copy(os.path.join(BACKUP, it['h'] + '.mp3'), os.path.join(AUDIO, it['h'] + '.mp3')); done.pop(it['h'])
        json.dump(done, open(LEDGER, 'w'), indent=1); print('revertido', units); return
    if cmd != 'build':
        print(__doc__); return
    voice, units = sys.argv[2], sys.argv[3:]
    todo = [it for it in items if it['k'] == 'delfi'] + [it for u in units for it in items if it['k'] == 'video' and it['u'] == u]
    todo = [it for it in todo if done.get(it['h']) != voice]
    need = sum(len(norm(it['text'])) for it in todo)
    tier, used, limit = credits()
    print(f'plan {tier}: usados {used} de {limit}; esta tanda necesita ~{need} caracteres en {len(todo)} audios')
    if used + need > limit:
        raise SystemExit('No alcanzan los créditos para esta tanda. Elige menos unidades.')
    os.makedirs(BACKUP, exist_ok=True)
    for n, it in enumerate(todo, 1):
        dst = os.path.join(AUDIO, it['h'] + '.mp3'); bk = os.path.join(BACKUP, it['h'] + '.mp3')
        if os.path.exists(dst) and not os.path.exists(bk): shutil.copy(dst, bk)
        open(dst, 'wb').write(tts(voice, it['text']))
        done[it['h']] = voice; json.dump(done, open(LEDGER, 'w'), indent=1)
        print(f'{n}/{len(todo)} {it["u"]}', flush=True)
    print('plan después:', credits())


if __name__ == '__main__':
    main()
