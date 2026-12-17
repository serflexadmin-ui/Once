"""Copia dependencias de bloques 5 y 6 a la carpeta 7. No modifica los originales.
Ejecutar con Python 3 cuando las tres carpetas estén juntas. Opcional.
"""
from pathlib import Path
import re, shutil
root=Path(__file__).resolve().parent
index=root/'index.html'; html=index.read_text(encoding='utf-8')
refs=re.findall(r'(?:src|href)="(\.\./SENSORIUM-bloque[56]/([^"?]+)(?:\?[^" ]*)?)"',html)
plan=[]
for ref,rel in refs:
    src=(root/ref.split('?')[0]).resolve(); dst=root/rel
    if not src.is_file(): raise SystemExit(f'Falta {src}. No se modificó index.html.')
    if dst.exists() and dst.read_bytes()!=src.read_bytes(): raise SystemExit(f'Conflicto en {dst}. No se modificó index.html.')
    plan.append((src,dst))
for src,dst in plan:
    dst.parent.mkdir(parents=True,exist_ok=True); shutil.copy2(src,dst)
if refs:
    shutil.copy2(index,root/'index-antes-consolidacion.html')
    index.write_text(re.sub(r'\.\./SENSORIUM-bloque[56]/','',html),encoding='utf-8')
print(f'{len(plan)} referencias consolidadas. Probar en servidor HTTP antes de publicar.')
