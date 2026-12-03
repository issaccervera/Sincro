import numpy as np, soundfile as sf
sr=44100; bpm=76; beat=60/bpm; bar=4*beat
def f(n): return 440*2**((n-69)/12)
# progresión: Cmaj7, Am7, Fmaj7, Gsus/G  (dos vueltas)
chords=[[48,55,64,71],[45,52,60,67],[41,48,57,64],[43,50,59,62]]*2
arps =[[60,64,67,71,72,71,67,64],[57,60,64,67,69,67,64,60],[53,57,60,64,65,64,60,57],[55,59,62,67,69,67,62,59]]
arps = arps + [[n+ (12 if i%4==3 else 0) for i,n in enumerate(a)] for a in arps]
L=int(bar*len(chords)*sr); out=np.zeros((L+sr*4,2))
t_all=np.arange(L+sr*4)/sr
def env(n, a, r):
    e=np.ones(n); a=int(a*sr); r=int(r*sr)
    e[:a]=np.linspace(0,1,a)**2; e[-r:]*=np.linspace(1,0,r)**2; return e
for ci,ch in enumerate(chords):
    s=int(ci*bar*sr); n=int(bar*1.35*sr); t=np.arange(n)/sr; e=env(n,1.2,1.6)
    for k,m in enumerate(ch):
        for det,pan in ((-0.12,0.3),(0.12,0.7)):
            fr=f(m)*(1+det/100)
            w=(np.sin(2*np.pi*fr*t)+0.25*np.sin(2*np.pi*2*fr*t+0.3))*e*0.05
            out[s:s+n,0]+=w*(1-pan); out[s:s+n,1]+=w*pan
    for j,m in enumerate(arps[ci]):
        s2=int((ci*bar+j*beat/2)*sr); n2=int(1.8*sr); t2=np.arange(n2)/sr
        fr=f(m+12); dec=np.exp(-t2*3.2)
        tone=(np.sin(2*np.pi*fr*t2)+0.35*np.sin(2*np.pi*2*fr*t2)+0.12*np.sin(2*np.pi*3.01*fr*t2))*dec*0.07
        att=np.minimum(1,t2/0.006); tone*=att; pan=0.35+0.3*((j%4)/3)
        out[s2:s2+n2,0]+=tone*(1-pan); out[s2:s2+n2,1]+=tone*pan
# envolver la cola al inicio para un loop sin cortes
tail=out[L:]; out=out[:L]; out[:len(tail)]+=tail
# filtro paso bajo suave y eco
a=0.18
for c in range(2):
    y=np.zeros(L); prev=0
    x=out[:,c]
    # vectorizado aproximado: media móvil exponencial por bloques
    from scipy.signal import lfilter
    out[:,c]=lfilter([a],[1,-(1-a)],x)
d=int(0.42*sr)
out[d:,0]+=0.22*out[:-d,1]; out[d:,1]+=0.22*out[:-d,0]
out/=np.max(np.abs(out))/0.5
sf.write('music.wav',out,sr)
print(L/sr,'s')
