import json, os, sys
src, adir = sys.argv[1], sys.argv[2]
items = json.load(open(src))
packs, index = {}, {}
for it in items:
    packs.setdefault(it['u'], []).append(it['h'])
os.makedirs(os.path.join(adir, 'packs'), exist_ok=True)
for u, hs in packs.items():
    off = 0
    with open(os.path.join(adir, 'packs', u + '.mp3'), 'wb') as f:
        for h in hs:
            b = open(os.path.join(adir, h + '.mp3'), 'rb').read()
            f.write(b); index[h] = [u, off, len(b)]; off += len(b)
import hashlib
# versión de cada paquete (huella del contenido): la app la pide como ?v=… para no mezclar audio viejo con un índice nuevo
index['_v'] = {u: hashlib.sha1(open(os.path.join(adir, 'packs', u + '.mp3'), 'rb').read()).hexdigest()[:10] for u in packs}
json.dump(index, open(os.path.join(adir, 'packs', 'index.json'), 'w'), separators=(',', ':'))
print(len(packs), 'packs', len(index), 'audios')
