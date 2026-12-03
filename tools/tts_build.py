"""Genera las voces de Sincro con Kokoro (voz ef_dora, español latinoamericano es-419).
Uso: python tts_build.py texts.json ../sincro/audio [--only N] [--dry]
Nombre de archivo = FNV-1a del texto (igual que SINCRO.hash en la app)."""
import json, os, re, sys, subprocess, tempfile, time
from num2words import num2words


def w(n):
    return num2words(int(n), lang='es')


def dec(m):
    ip, fp = m.group(1), m.group(2)
    if set(fp) == {'0'} and len(fp) > 1:
        fp = '0'
    if fp.startswith('0') or len(fp) > 2:
        frac = ' '.join(w(c) for c in fp)
    else:
        frac = w(fp)
    return f'{w(ip)} punto {frac}'


ORD = {'1': 'primera', '2': 'segunda', '3': 'tercera', '4': 'cuarta', '5': 'quinta', '6': 'sexta', '12': 'doceava', '14': 'catorceava'}
DIG = {str(i): w(i) for i in range(0, 11)}


def code(m):
    pre, fam, lvl, let, plus = m.groups()
    s = []
    if pre:
        s.append(w(pre))
    s.append(' '.join(fam))
    s.append('básico' if lvl == 'B' else w(lvl))
    if let:
        s.append(let)
    if plus:
        s.append('más')
    return ' '.join(s)


def time_(m):
    mi, se = int(m.group(1)), int(m.group(2))
    if se == 0:
        return f'{w(mi)} {"minuto" if mi == 1 else "minutos"}'
    return f'{w(mi)} con {w(se)}'


def norm(t):
    t = t.replace('…', '.').replace('→', ', entonces,').replace('—', ', ').replace('–', ' a ')
    t = t.replace('“', '').replace('”', '').replace('"', '')
    t = re.sub(r'\bTRE\s?(\d)([AaBb]?)\b', lambda m: 'T R E ' + w(m.group(1)) + (' ' + m.group(2).upper() if m.group(2) else ''), t)
    t = re.sub(r'\bTRE\b', 'T R E', t)
    t = re.sub(r'\b12U\b', 'doce y menores', t)
    t = re.sub(r'\bDD\b', 'grado de dificultad', t)
    t = re.sub(r'\b(MB|BM)\b(?! ?\d)', 'marca base', t)
    t = re.sub(r'\bP([123])\b', lambda m: 'posición ' + w(m.group(1)), t)
    t = t.replace('=', ' igual a ')
    t = re.sub(r'\bBM ?(\d+)', lambda m: 'movimiento básico ' + w(m.group(1)), t)
    t = re.sub(r'\bBP ?(\d+)', lambda m: 'posición básica ' + w(m.group(1)), t)
    t = re.sub(r'\bAp\. ?', 'Apéndice ', t)
    t = re.sub(r'\bArt\. ?', 'artículo ', t)
    t = re.sub(r'\bReq\. ', 'requisito ', t)
    t = re.sub(r'\bN\.º ?', 'número ', t)
    t = re.sub(r'\bvs\.', 'contra', t)
    t = re.sub(r'\bUSD\b', 'dólares', t)
    t = re.sub(r'\bdB\b', 'decibeles', t)
    t = re.sub(r'(\d+)\.ª', lambda m: ORD.get(m.group(1), w(m.group(1))), t)
    t = re.sub(r'(\d+)\.º', lambda m: w(m.group(1)) + '°', t)
    t = re.sub(r'\b(\d{1,2}):(\d{2})\b', time_, t)
    t = re.sub(r'\b(?:(\d)(?=R))?(SCD|SC|RO|RC|RD|RU|R|S|T|F|A|C)(B|10|[1-9])([a-f]?)(\+?)(?![\w])', code, t)
    t = re.sub(r'\bSuCon\b', 'su con', t)
    t = t.replace('±', 'más o menos ').replace('×', ' por ').replace('÷', ' entre ').replace('Σ', 'la suma de')
    t = re.sub(r'(?<![\w.])[−-](?=\d)', 'menos ', t)
    t = re.sub(r'(\d)\s*°C', r'\1 grados', t)
    t = re.sub(r'(\d)\s*°', r'\1 grados', t)
    t = re.sub(r'(\d)\s*%', r'\1 por ciento', t)
    t = re.sub(r'(?<![\d.])1\s*s\b', 'un segundo', t)
    t = re.sub(r'(?<![\d.])1\s*m\b', 'un metro', t)
    t = re.sub(r'(?<![\d.])1\s*(segundo|minuto|metro|punto)\b', r'un \1', t)
    t = re.sub(r'(\d)\s*m\b', r'\1 metros', t)
    t = re.sub(r'(\d)\s*s\b', r'\1 segundos', t)
    t = re.sub(r'(\d)\s*h\b', r'\1 horas', t)
    t = re.sub(r'(\d+)\.(\d+)', dec, t)
    t = re.sub(r'(\w)/(\w)', r'\1 o \2', t)
    t = re.sub(r'\d+', lambda m: w(m.group(0)), t)
    t = re.sub(r'\s+', ' ', t).strip()
    return t


def main():
    src, outdir = sys.argv[1], sys.argv[2]
    dry = '--dry' in sys.argv
    only = int(sys.argv[sys.argv.index('--only') + 1]) if '--only' in sys.argv else None
    items = json.load(open(src))
    if only:
        items = items[:only]
    if dry:
        for it in items:
            print('-', it['text'][:160], '\n  >', norm(it['text'])[:200])
        return
    os.makedirs(outdir, exist_ok=True)
    here = os.path.dirname(os.path.abspath(__file__))
    from kokoro_onnx import Kokoro
    import soundfile as sf
    import numpy as np
    k = Kokoro(os.path.join(here, 'kokoro/kokoro-v1.0.onnx'), os.path.join(here, 'kokoro/voices-v1.0.bin'))
    todo = [it for it in items if not os.path.exists(os.path.join(outdir, it['h'] + '.mp3'))]
    print('total', len(items), 'pendientes', len(todo), flush=True)
    t0 = time.time()
    for n, it in enumerate(todo, 1):
        audio, sr = k.create(norm(it['text']), voice='ef_dora', speed=0.92, lang='es-419')
        pad = np.zeros(int(sr * 0.25), dtype=audio.dtype)
        audio = np.concatenate([pad, audio, pad])
        with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as tmp:
            sf.write(tmp.name, audio, sr)
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', tmp.name, '-ac', '1', '-ar', '24000', '-b:a', '40k', os.path.join(outdir, it['h'] + '.mp3')], check=True)
        os.unlink(tmp.name)
        if n % 20 == 0 or n == len(todo):
            el = time.time() - t0
            print(f'{n}/{len(todo)}  {el/60:.1f} min  ETA {el/n*(len(todo)-n)/60:.1f} min', flush=True)


if __name__ == '__main__':
    main()
