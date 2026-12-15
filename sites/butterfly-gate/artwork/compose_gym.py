"""Star Steps — score for The Case of the Vanishing Gymnastics Star.

Run with Python 3.10+, NumPy, ffmpeg.  No external samples, MIDI,
audio plug-ins, or soundfonts. This file is the score and the synthesizer.
"""
from pathlib import Path
import json
import math
import random
import subprocess
import numpy as np

OUT = Path(__file__).resolve().parent
SR = 44100
BPM = 100
BEAT = 60 / BPM
BAR = 4 * BEAT
DURATION = 32 * BAR
N = round(DURATION * SR)
TAU = 2 * math.pi
rng = np.random.default_rng(441711)
pr = random.Random(623)
rand = pr.uniform
dry = np.zeros((N, 2), dtype='f')
send = np.zeros(N, dtype='f')

# Pitch spelling here follows the D-major key signature: C and F are sharp.
def key(name):
    return 12 * (int(name[-1]) + 1) + {'C':1,'D':2,'E':4,'F':6,'G':7,'A':9,'B':11}[name[0]]
def hz(midi): return 440. * 2 ** ((midi - 69) / 12.)
def sec(t): return np.arange(round(t * SR), dtype='f') / SR
def decay(t,seconds): return np.exp(-t/seconds)
def rise(t,seconds): return np.minimum(1,t/seconds)**2*(3-2*np.minimum(1,t/seconds))
def fall(t,start,seconds): return 1-rise(np.maximum(0,t-start),seconds)
def colored(t,rate=1300):
    data=rng.standard_normal(3+int(t[-1]*rate)).astype('f')
    x=t*rate;i=x.astype('i')
    return data[i]+(data[i+1]-data[i])*(x-i)
def put(y,start,vol,pan,wet):
    pos=round(start*SR)%N
    a=math.cos((pan+1)*math.pi/4)*vol
    b=math.sin((pan+1)*math.pi/4)*vol
    length=min(N-pos,len(y))
    for dest,part in [(slice(pos,pos+length),y[:length]),(slice(0,len(y)-length),y[length:])]:
        if not len(part): continue
        dry[dest,0]+=part*a
        dry[dest,1]+=part*b
        send[dest]+=part*(wet*vol)

def struck(m,start,hold,level,instr='felt',pan=0):
    """Detuned unisons, inharmonic wire partials, woody transients, dampers."""
    f=hz(m); piano=instr=='felt'; harpy=instr=='harp'; bass=instr=='bass'
    hold=max(.18,hold)
    release=(1.25 if piano else 1.55 if harpy else 1.25)
    t=sec(hold+release)
    amp=(1/(1+max(0,m-66)*.021))
    # Different strings stop at slightly different rates; never cut a tail.
    if piano:
        harmonics=(1,.40,.217,.095,.068,.039,.022,.016,.007)
        base_tau=1.72*(240/f)**.28;pick=.010;stiff=.00018
    elif harpy:
        harmonics=(1,.48,.16,.075,.041,.024,.017,.010,.004)
        base_tau=1.13*(240/f)**.31;pick=.0055;stiff=.00007
    else:
        harmonics=(.85,.78,.43,.139,.1,.08,.067,.029,.009)
        base_tau=1.72*(115/f)**.22;pick=.021;stiff=.00009
    strength=rand(.93,1.065)
    # Finger pressure bends the first few cycles very slightly.
    x=TAU*f*(t+(.000135 if harpy else .000051)*(1-decay(t,.038)))
    wave0=np.zeros_like(t)
    for k,weight in enumerate(harmonics,1):
        phase=x*k*math.sqrt(1+stiff*(k*k-1))
        d=base_tau/(1+.27*(k-1)**1.24)
        energy=weight*rand(.92,1.08)*(strength**min(3,k))
        osc=np.sin(phase+.052*k)
        if k<=3:
            stretch=1.00099 if piano else .99912
            osc=.72*osc+.28*np.sin(phase*stretch+.18)
        wave0+=osc*energy*(.83*decay(t,d)+.17*decay(t,1.63*d))
    # Resonating soundboard and felt/pick texture.
    body=np.sin(t*(2*math.pi*rand(158,172)))*.064+np.sin(t*TAU*rand(411,456))*.014
    texture=colored(t[:min(len(t),int(SR*.2))],2800 if harpy else 1700)
    wave0[:len(texture)]+=(texture*.043+body[:len(texture)])*decay(t[:len(texture)],.022)
    wave0*=rise(t,pick)*fall(t,hold,release)*np.exp(-np.maximum(0,t-hold)/(release*.32))
    put(wave0,start,level*amp,pan,.25 if piano else .32 if harpy else .10)

def bowed(m,start,hold,level,pan):
    """A small ensemble of soft, independently bowed viola and cello lines."""
    f=hz(m)
    for j in range(3):
        t=sec(hold+.88)
        w=rand(3.6,4.85)*TAU
        v=rand(.0010,.002)*np.sin(t*w+rand(0,TAU))/w
        phase=TAU*f*(t*(1+(j-1)*.00165+rand(-.00032,.00032))+v)+rand(0,TAU)
        y=np.zeros_like(t)
        for k,a in enumerate([.91,.47,.23,.099,.05,.021,.018,.014,.006],1):
            y+=(a*rand(.93,1.04))*np.sin(k*phase+rand(0,TAU))
        y*=rise(t,rand(.48,.79))*fall(t,hold-.18,1.04)*(1+.042*colored(t,3.1)+.054*np.cos(t*2.5+j))
        put(y,start+rand(-.039,.043),level*.5,pan+(j-1)*.24,.38)

def pizz(m,start,hold,level,pan):
    """Finger-plucked viola, with low woody body modes under a fast, gentle attack."""
    f=hz(m)
    t=sec(hold+.75)
    pick_at=rand(.18,.29)
    phi=TAU*f*(t+.00026*(1-decay(t,.027)))
    y=np.zeros_like(t)
    for k,weight in enumerate([1,.49,.22,.17,.09,.082,.064,.045,.028,.016],1):
        a=weight*math.sin(math.pi*pick_at*k)/math.sin(math.pi*pick_at)
        tau=(.49*(221/f)**.34)/(1+.37*(k-1))
        y+=a*np.sin(k*phi*math.sqrt(1+.00007*k*k)+.09*k)*decay(t,tau)
    y+=.045*colored(t,1400)*decay(t,.035)
    y+=.11*np.sin(t*TAU*rand(233,250))*decay(t,.054)
    y*=rise(t,.008)*fall(t,hold,.73)*decay(np.maximum(0,t-hold),.19)
    put(y,start,level,pan,.315)

# A four-beat, slightly swung gym-floor groove. The short-short-long
# figure in bar 1 recurs at the close, like two steps into a landing.
def at(beat):
    swing=(1-math.cos(beat*2*math.pi))*.011
    return beat*BEAT+.031+swing+.012*math.sin(TAU*beat/16)+.005*math.sin(TAU*beat/4)

def mallet(m,start,hold,vol,pan=-.08):
    """Rounded mallet on a tuned wooden bar plus a resonating tube."""
    f=hz(m)
    x=sec(hold+1.37)
    a=.57*(278/f)**.36
    phi=TAU*f*(x+.000035*(1-decay(x,.014)))
    # The stronger high modes of the bar die quickly under a felt mallet.
    y=(.72*np.sin(phi)+.25*np.sin(phi*.9988+.24))*decay(x,a)
    y+=.18*np.sin(phi*1.0006-.19)*rise(x,.028)*decay(x,a*1.82)
    y+=.129*np.sin(phi*3.994+.11)*decay(x,.109)
    y+=.083*np.sin(phi*2.013)*decay(x,.23)
    y+=.021*np.sin(phi*9.52)*decay(x,.042)
    y+=.038*colored(x,2850)*decay(x,.016)
    y+=.084*np.sin(x*TAU*rand(233,259))*decay(x,.054)
    y*=rise(x,.006)*fall(x,hold,.85)*decay(np.maximum(0,x-hold),.38)
    put(y,start,vol*(250/f)**.14,pan,.283)

def bounce(start,vol):
    t=sec(.44)
    p=TAU*(74*t+54*.034*(1-decay(t,.034)))
    y=(np.sin(p)+.23*np.sin(2*p))*decay(t,.093)*rise(t,.004)*fall(t,.31,.13)
    put(y,start,vol,0,.12)

def clap(start,vol):
    # Palm-to-palm unison, with a narrow, mellow band of noise and a
    # hollow, chest-height resonance. Deliberately no cymbal top end.
    for k in [-1,1]:
        t=sec(.195);s=np.zeros_like(t)
        for delay,power in [(0,.53),(.008,.71),(.016,1.)]:
            u=np.maximum(0,t-delay)
            grain=colored(t,4600)-.72*colored(t,1600)
            s+=power*(grain*.5+.17*np.sin(TAU*rand(510,631)*t))*rise(u,.002)*decay(u,.018)
        s+=.2*colored(t,2550)*decay(t,.047)*rise(t,.016)
        put(s*fall(t,.115,.079),start+rand(0,.007),vol,k*.285,.40)

def brush(start,vol,pan):
    t=sec(.132)
    y=colored(t,6800)
    y[1:]-=y[:-1]*.76
    y*=rise(t,.015)*decay(t,.033)*fall(t,.072,.057)
    put(y,start,vol,pan,.24)

# Root, fifth or passing bass, and a compact mid-register chord.
changes={
 'D': ('D2','A2','F3 A3 D4 E4'),
 'Ds':('D2','F2','F3 A3 B3 E4'),
 'DF':('F2','A2','D3 F3 A3 D4'),
 'G': ('G2','D3','G3 B3 D4 F4'),
 'GB':('B2','G2','D3 G3 B3 D4'),
 'A': ('A2','E3','E3 A3 C4 E4'),
 'As':('A2','E3','E3 A3 D4 E4'),
 'A7':('A2','G2','G3 A3 C4 E4'),
 'E': ('E2','B2','G3 B3 D4 F4'),
 'B': ('B2','F3','F3 A3 B3 D4'),
 'F': ('F2','C3','F3 A3 C4 E4'),
}
# F and C are sharp. The last digit of each event specifies its length
# in eighth notes. m=marimba, p=pizzicato, k=felt piano.
bars=[
 # A. Two little steps into a jump.
 ('D','m','-1 D41 F41 A43 F41 E41'),
 ('G','m','D42 -1 B32 D41 G42'),
 ('DF','m','F42 A41 D52 -1 A41 F41'),
 ('A','m','E43 -1 C41 E41 A42'),
 ('B','m','-1 B41 A41 F43 D41 E41'),
 ('G','m','G42 -1 B42 A41 G41 F41'),
 ('E','m','E42 G41 B42 -1 G41 E41'),
 ('A7','m','C41 E41 A43 -3'),
 # B. Plucked strings on the balance beam.
 ('Ds','p','F42 -1 E41 D42 A32'),
 ('G','p','B31 D41 G42 -1 F41 E41 D41'),
 ('E','p','-1 E41 G41 B42 G41 D42'),
 ('A','p','C43 E41 A42 -2'),
 ('DF','p','D41 F41 A43 D51 A42'),
 ('GB','p','B43 -1 G41 D41 B32'),
 ('As','m','A32 D41 E42 A41 G41 F41'),
 ('A','m','E43 C41 A32 -2'),
 # C. A breath before the final routine.
 ('B','k','D43 F41 B42 -2'),
 ('F','k','A43 F41 E42 C42'),
 ('G','k','D42 G43 A41 B42'),
 ('D','k','A43 -1 F42 E42'),
 ('E','k','G43 F41 E42 -2'),
 ('B','k','D42 F41 A43 F42'),
 ('G','m','-1 B31 D41 G42 A41 B42'),
 ('A7','m','C53 A41 E42 -2'),
 # A'. The team lands together and the path back to the opening.
 ('D','m','-1 D41 F41 A43 F41 E41'),
 ('G','m','D42 -1 B32 D41 G42'),
 ('DF','m','A42 D51 B42 -1 A41 F41'),
 ('A','m','E43 -1 A41 G41 F41 E41'),
 ('B','p','D42 F41 B42 A41 F41 D41'),
 ('E','p','E43 G41 B42 G42'),
 ('A7','m','C41 E41 A43 G41 E41 C41'),
 ('D','m','D44 -2 A31 B31'),
]
# Chords appear on and around beat two. More open accompaniment when
# the piano takes the melody; fewer percussive attacks in the middle.
comp=[
 [(0,(0,1),.7),(1.5,(1,2),1),(3,(0,1),.75)],
 [(.5,(0,1),.85),(2,(1,2),.78),(3.5,(1,2),.56)],
 [(1,(0,1,2),.79),(2.5,(1,2),.8)],
 [(.5,(0,1),.81),(1.5,(1,2),.74),(3,(0,1,2),.68)],
 [(0,(0,1,2),.59),(2.5,(1,2),.67)],
 [(.5,(0,1),.69),(2.5,(1,2),.72)],
 [(1.5,(0,1),.84),(3,(0,2),.65)],
]
pats=[0,1,2,3, 2,0,3,4, 5,2,3,1, 0,3,2,6, 4,5,6,4, 5,4,0,2, 0,1,3,6, 5,2,1,4]
def score():
    assert len(bars)==len(pats)==32
    for i,(ch,lead,notes) in enumerate(bars):
        base=i*4
        root,second,chord=changes[ch]
        tones=list(map(key,chord.split()))
        level=[.98,1.,.90,1.025][i//8]*(.982+.031*math.cos(TAU*i/8))
        struck(key(root),at(base),.68,.150*level,'bass',-.05)
        if i not in (3,15,19,23,31):
            tick=2.5 if i%4 in (0,2) and lead!='k' else 2
            struck(key(second),at(base+tick),.39,.089*level,'bass',-.04)
        for pulse,idx,vel in comp[pats[i]]:
            for j,k in enumerate(idx):
                onset=at(base+pulse)+.018*j+rand(-.009,.006)
                if lead=='k':
                    pizz(tones[k],onset,.36,.057*vel*level,-.33+.14*j)
                else:
                    struck(tones[k],onset,.44,.074*vel*level,'felt',-.39+.09*j)
        if lead!='k':
            for beat in ([0,2] if i%4!=3 else [0]):
                bounce(at(base+beat)-.005,.074*level)
            if i%8!=7:
                for beat in ([1,3] if i%4 in (1,2) else [3]):
                    clap(at(base+beat)+.013,.041*level)
            if i%4 in (0,1,2):
                for j in [.5,1.5,2.5,3.5]:
                    brush(at(base+j)+rand(-.014,.017),.020*level*rand(.81,1.19),.50)
        else:
            bounce(at(base),.050*level)
            brush(at(base+1.5),.015*level,.29)
        if i%4 in (0,2):
            pizz(tones[1],at(base+1),.34,.071*level,.29)
            pizz(tones[2],at(base+3.5),.23,.059*level,.30)
        else:
            pizz(tones[0],at(base+1.5),.30,.065*level,.23)
        step=0
        for evt in notes.split():
            count=int(evt[-1])
            if evt[0]!='-':
                onset=at(base+step/2)+rand(-.010,.009)
                m=key(evt[:-1]);d=BEAT*count*.5
                v=level*(1.02 if count>1 else .935)*rand(.95,1.04)
                if lead=='m':
                    mallet(m,onset,.88*d,.247*v,.09+(m-64)*.01)
                elif lead=='p':
                    pizz(m,onset,.77*d,.205*v,.02)
                else:
                    struck(m,onset,d+.033,.173*v,'felt',.06)
            step+=count
        assert step==8,(i,step,notes)
    # Short echoed phrases finish several musical questions.
    for bar,beat,notes,inst in [
      (1,0,'B3 D4','p'),(3,1.5,'C4 E4','p'),(7,2.5,'E4 C4 A3','k'),
      (8,1,'A4 F4','m'),(10,2.5,'B4 G4','m'),(11,3,'E4 C4','m'),
      (13,2,'D5 B4 G4','m'),(15,3,'E4 F4','k'),(16,3,'F4 D4','m'),
      (18,0,'B4 G4','m'),(20,3,'B3 D4','m'),(23,3,'A3 C4','p'),
      (26,2.5,'F4 D4','p'),(29,2,'B4 G4','m'),(31,2,'A4 F4','k')]:
        for j,pt in enumerate(notes.split()):
            t=at(bar*4+beat+j*.5)+.014
            if inst=='p':pizz(key(pt),t,.28,.095,-.31)
            elif inst=='m':mallet(key(pt),t,.42,.115,.35)
            else:struck(key(pt),t,.42,.085,'felt',-.22)
    # Breathing sostenuto lines sit far behind the attacks.
    for bar,span,pt in [
        (0,3,'D3'),(3,1,'E3'),(4,1,'F3'),(5,2,'G3'),(7,1,'E3'),
        (8,2,'D3'),(10,2,'E3'),(12,2,'D3'),(14,2,'A3'),
        (16,2,'F3'),(18,2,'D3'),(20,1,'G3'),(21,1,'B3'),
        (22,2,'G3'),(24,3,'D3'),(27,1,'E3'),(28,1,'F3'),(29,2,'G3'),(31,1,'D3')]:
        bowed(key(pt),at(bar*4)-.14,span*BAR-.13,.039 if bar<16 or bar>=24 else .048,.20)

def room():
    # Circular convolution with an original stereo room impulse. A wraparound
    # is intentional so the start hears the same decay as any later passage.
    blocks=131072; fft_size=262144
    for ear in range(2):
        t=sec(2.04)
        l=colored(t,12000)*.11+colored(t,4700)*.18+colored(t,2300)*.055
        ir=l*rise(np.maximum(0,t-.024),.086)*decay(t,.24)*fall(t,1.6,.4)
        ir*=.53/np.sqrt(ir@ir)
        for delay,amp in zip([.018,.027,.041,.056,.062,.088,.094,.129,.133,.155],[.29,.27,-.21,.17,-.12,.13,.11,-.097,.091,-.086]):
            ir[int(SR*(delay+rand(-.003,.003)))]+=amp
        h=np.fft.rfft(ir,fft_size)
        for i in range(0,N,blocks):
            frame=send[i:i+blocks]
            z=np.fft.irfft(np.fft.rfft(frame,fft_size)*h,fft_size)[:len(frame)+len(ir)-1]
            k=min(N-i,len(z))
            dry[i:i+k,ear]+=z[:k]
            if k<len(z):dry[:len(z)-k,ear]+=z[k:]
    # Smooth equal-loudness compensation, tame subsonics and tame bright attacks.
    f=np.fft.rfftfreq(N,1/SR)
    eq=(f**2/(f**2+36**2))*(1-.105*np.exp(-((f-290)/125)**2))*(.76+.24/(1+(f/2400)**2))
    for ear in range(2):dry[:,ear]=np.fft.irfft(np.fft.rfft(dry[:,ear])*eq,N)
    return dry

def finish():
    y=dry
    y*=.107/np.sqrt(np.mean(y*y))
    y[:]=.89*np.tanh(y/.94)
    # Align the encode boundary with a gentle low-energy crossing in both
    # channels. This rotates the loop by <= 24 ms; no beat or tail is cut.
    inds=np.arange(-round(.024*SR),round(.024*SR))
    score=np.sum(y[inds]**2+20*(y[inds]-y[inds-1])**2+
                 .03*(y[inds-36]**2+y[inds+36]**2),axis=1)
    y=np.roll(y,-int(inds[np.argmin(score)]),axis=0)
    def pipe(params,arg=None):
        return subprocess.run(params,check=True,input=arg,stdout=subprocess.PIPE,stderr=subprocess.PIPE)
    raw=(np.clip(y,-1,1)*32766).astype('<i2').tobytes()
    out=OUT/'gym.mp3'
    pipe(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','s16le','-ar',str(SR),'-ac','2','-i','pipe:0','-codec:a','libmp3lame','-b:a','128k','-write_xing','1','-metadata','title=Star Steps','-metadata','album=The Case of the Vanishing Gymnastics Star',str(out)],raw)
    decoded=pipe(['ffmpeg','-v','error','-i',str(out),'-f','f32le','-ar',str(SR),'-ac','2','pipe:1'])
    d=np.frombuffer(decoded.stdout,dtype='<f4').reshape(-1,2)
    loud=pipe(['ffmpeg','-hide_banner','-i',str(out),'-af','ebur128=peak=true','-f','null','-']).stderr.decode(errors='ignore').split('Summary:')[-1].strip()
    levels=20*np.log10(np.sqrt(np.mean(d.reshape((32,-1,2))**2,axis=(1,2))))
    db=lambda x:round(20*math.log10(max(1.e-12,float(x))),3)
    seam=d[0]-d[-1]
    diffs=np.abs(np.diff(d,axis=0))
    diag={'title':'Star Steps','bytes':out.stat().st_size,'sample_rate':SR,'channels':2,'mp3_decoded_samples':len(d),'duration_seconds':len(d)/SR,
          'sample_peak_dBFS':db(np.max(np.abs(d))),'RMS_dBFS':db(np.sqrt(np.mean(d*d))),'level_range_per_bar_dbfs':[float(min(levels)),float(max(levels))],
          'loop_transition_step_peak_dbfs':db(np.max(np.abs(seam))),'normal_adjacent_sample_peak_dbfs':db(np.max(diffs)),
          'loop_transition_step_percentile':round(np.mean(diffs<=np.max(np.abs(seam)))*100,2),
          'stereo_correlation':round(np.corrcoef(d.T)[0,1],3),'ebur128':loud.split('[out#')[0].strip()}
    print(json.dumps(diag,indent=2))
    (OUT/'levels.json').write_text(json.dumps(diag,indent=2),encoding='utf8')
    assert len(d)==N and np.max(np.abs(d))<.97
    assert np.max(np.abs(seam)) < .025 and out.stat().st_size<2_000_000
if __name__=='__main__':
    score()
    room()
    finish()
