"""Importa audios de ElevenLabs descargados a mano (extensión de Chrome) y los pone en el lugar de cada frase.
Uso: python el_import.py el_block1.json CARPETA_O_ZIP
- Si los archivos se llaman 01.mp3, 02.mp3…, se usa ese número.
- Si no, se ordenan por fecha de modificación (el orden en que se descargaron).
Antes de reemplazar, respalda la voz de Kokoro en audio/kokoro/<hash>.mp3. Luego hay que correr pack.py."""
import json, os, re, shutil, sys, tempfile, zipfile, subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
AUDIO = os.path.join(HERE, '..', 'sincro', 'audio')
BACKUP = os.path.join(AUDIO, 'kokoro')
LEDGER = os.path.join(HERE, 'el_done.json')


def duration(p):
    try:
        out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout
        return float(out.strip())
    except Exception:
        return 0.0


def main():
    block = json.load(open(sys.argv[1])); src = sys.argv[2]
    if src.endswith('.zip'):
        tmp = tempfile.mkdtemp(); zipfile.ZipFile(src).extractall(tmp); src = tmp
    files = [os.path.join(dp, f) for dp, _, fs in os.walk(src) for f in fs if f.lower().endswith('.mp3') and not f.startswith('._')]
    numbered = {int(m.group(1)): f for f in files if (m := re.match(r'^(\d{1,3})\.mp3$', os.path.basename(f)))}
    if len(numbered) == len(block):
        order = [numbered[o['n']] for o in block]
    else:
        files.sort(key=os.path.getmtime); order = files
    if len(order) != len(block):
        raise SystemExit(f'Hay {len(order)} audios pero el bloque tiene {len(block)} frases. Revisa que estén todos.')
    os.makedirs(BACKUP, exist_ok=True)
    done = json.load(open(LEDGER)) if os.path.exists(LEDGER) else {}
    for o, f in zip(block, order):
        dst = os.path.join(AUDIO, o['h'] + '.mp3'); bk = os.path.join(BACKUP, o['h'] + '.mp3')
        if os.path.exists(dst) and not os.path.exists(bk): shutil.copy(dst, bk)
        # aviso si la duración no cuadra con el largo del texto (archivo en el lugar equivocado)
        d = duration(f); exp = len(o['text']) / 15
        flag = '  <-- REVISAR' if d and (d < exp * .5 or d > exp * 2) else ''
        print(f"{o['n']:2d} {os.path.basename(f)[:40]:40s} {d:5.1f}s (esperado ~{exp:4.1f}s){flag}")
        shutil.copy(f, dst); done[o['h']] = 'elevenlabs:Isabella'
    json.dump(done, open(LEDGER, 'w'), indent=1)
    print('Listo. Ahora: python pack.py texts.json ../sincro/audio')


if __name__ == '__main__':
    main()
