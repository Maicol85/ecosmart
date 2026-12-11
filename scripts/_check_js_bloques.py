import io,re,subprocess,sys,os,tempfile
RUTA=sys.argv[1] if len(sys.argv)>1 else '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html'
src=io.open(RUTA,encoding='utf-8').read()
bloques=re.findall(r'<script(?![^>]*\ssrc=)[^>]*>(.*?)</script>', src, re.S)
d=tempfile.mkdtemp(); malos=0
for i,b in enumerate(bloques):
    p=os.path.join(d,'b%02d.js'%i); io.open(p,'w',encoding='utf-8').write(b)
    r=subprocess.run(['node','--check',p],capture_output=True,text=True)
    if r.returncode!=0:
        malos+=1; print('ROJO bloque %d:'%i,'\n'.join(r.stderr.strip().split('\n')[:5]))
print('parsean: %d/%d'%(len(bloques)-malos,len(bloques)))
sys.exit(1 if malos else 0)
