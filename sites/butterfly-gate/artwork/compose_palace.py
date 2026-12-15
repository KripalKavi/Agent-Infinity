"""The Looking Glass Minuet — original score for The Princess in Three Places at Once.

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
BPM = 90
BEAT = 60 / BPM
BAR = 3 * BEAT
DURATION = 40 * BAR
N = round(DURATION * SR)
TAU = 2 * math.pi
rng = np.random.default_rng(481733)
pr = random.Random(817)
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

def wind(m,start,hold,level):
    """A low, breathy wooden flute; vibrato grows late in each note."""
    f=hz(m);t=sec(hold+.24)
    v=rise(t,.47)*(.0011+.00015*colored(t,4))
    w=TAU*rand(4.62,4.95)
    phi=TAU*f*(t-.00038*(1-decay(t,.042))+v*np.sin(w*t)/w)
    body=np.sin(phi)+np.sin(2*phi+.31)*.077+np.sin(3*phi+.4)*.129+np.sin(4*phi)*.018
    air=.013*colored(t,2190)+.009*colored(t,3700)
    flutter=1+.021*colored(t,4)+.019*np.sin(w*t+.48)
    y=(body*flutter+air)*rise(t,.063)*fall(t,max(.13,hold-.060),.294)
    put(y,start,level,.12,.35)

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

# The three-note bow is answered by three different instruments, like the
# three glimpses of the princess. Durations below are in eighth notes. The
# time map is periodic, so the last bar leads naturally into the first.
def at(beat):
    return BEAT*beat+.035+.021*math.sin(TAU*beat/12)+.014*math.sin(TAU*beat/3)+.021*math.sin(TAU*beat/24)

# Bass, accompanying voices, lead and the rhythm of each line.
changes={
 'D': ('D2','A2 D3 F3 A3 D4 F4'),
 'DF':('F2','A2 D3 F3 A3 D4 F4'),
 'DA':('A2','D3 F3 A3 D4 F4 A4'),
 'G': ('G2','D3 G3 B3 D4 G4 B4'),
 'GB':('B2','D3 G3 B3 D4 G4 B4'),
 'A': ('A2','E3 A3 C4 E4 A4 C5'),
 'AC':('C3','E3 A3 C4 E4 A4 C5'),
 'A7':('A2','E3 G3 A3 C4 E4 G4'),
 'E': ('E2','B2 E3 G3 B3 E4 G4'),
 'EG':('G2','B2 E3 G3 B3 E4 G4'),
 'B': ('B2','F3 A3 B3 D4 F4 B4'),
 'F': ('F2','C3 F3 A3 C4 F4 A4'),
 'As':('A2','E3 A3 D4 E4 A4 D5'),
}
bars=[
 # I. The first curtsy, on a maple recorder.
 ('D','w','A42 F42 D41 E41'),
 ('G','w','G43 B41 A41 G41'),
 ('DF','w','F42 A42 D52'),
 ('A','h','C53 B41 A42'),
 ('B','w','D42 F41 A41 B42'),
 ('EG','w','G42 E42 -2'),
 ('As','h','A41 G41 F42 E42'),
 ('A','w','C42 E42 -2'),
 # II. A harp answers in the rose garden.
 ('D','h','A42 F42 D41 E41'),
 ('GB','h','G43 F41 G41 A41'),
 ('E','h','B42 G42 E41 D41'),
 ('A','h','C43 E41 A42'),
 ('DF','w','F43 A41 D52'),
 ('G','w','B42 G41 F41 E42'),
 ('A7','h','E42 G41 F41 E41 C41'),
 ('D','h','D44 -2'),
 # III. A quieter room. Plucked strings answer in the lower octave.
 ('B','p','B32 D42 F42'),
 ('F','p','A43 F41 E41 C41'),
 ('G','p','D42 G41 A41 B42'),
 ('D','p','A43 F41 D42'),
 ('E','w','E42 G42 B42'),
 ('B','w','F43 D41 B32'),
 ('EG','h','G42 B41 A41 G41 E41'),
 ('A7','h','C42 E42 -2'),
 # IV. The second voice joins the first.
 ('G','w','B42 G42 D41 E41'),
 ('D','w','F43 E41 F41 A41'),
 ('E','w','G42 B42 E52'),
 ('DA','w','D53 A41 F42'),
 ('GB','h','G41 A41 B42 G42'),
 ('DF','h','F42 D42 A32'),
 ('EG','p','B31 E41 G42 E42'),
 ('A','p','C42 A32 -2'),
 # V. Three festival bows, and a soft turnaround.
 ('D','w','A42 F42 D41 E41'),
 ('G','w','G43 B41 A41 G41'),
 ('DF','h','F42 A41 B41 D52'),
 ('A','h','C53 B41 A41 E41'),
 ('B','w','D42 F41 A41 B42'),
 ('E','w','G42 E42 -1 G41'),
 ('A7','w','E43 D41 C42'),
 ('D','h','D44 -2'),
]
# Eighth-note offset, harp string, relative intensity. Some downbeats are
# voiced by the bass alone, and final phrases clear space for the next clue.
harp_patterns=[
 [(1,0,.82),(3,2,.72),(5,3,.76)],
 [(1,0,.74),(2,1,.65),(4,2,.80)],
 [(0,1,.75),(1,2,.8),(3,3,.8),(5,2,.63)],
 [(1,1,.88),(4,3,.67),(5,2,.7)],
 [(1,0,.8),(1.5,1,.72),(2,2,.66),(4,3,.82)],
 [(2,1,.84),(3,2,.76),(4,3,.74),(5,4,.65)],
 [(1,0,.72),(2,2,.60),(5,3,.68)],
 [(0,0,.81),(2,1,.6),(3,2,.59),(4,3,.74),(5,2,.62)],
 [(2,2,.72),(4,3,.7)],
 [(1,0,.71),(2,1,.77),(3,3,.71),(4,2,.75),(5,1,.68)],
]
models=[0,1,2,3,6,5,8,4, 6,1,3,0,7,2,1,8, 1,8,0,1,4,5,6,3, 2,9,6,3,4,8,0,5, 7,1,0,8,3,5,9,8]
def score():
    assert len(bars)==len(models)==40
    for i,(chord,lead,line) in enumerate(bars):
        bass,voicing=changes[chord]
        t0=3*i
        tones=[key(a) for a in voicing.split()]
        dyn=[.97,1.0,.94,1.045,.95][i//8]*(.97+.036*math.cos(TAU*i/8))
        struck(key(bass),at(t0),1.08 if i%4!=3 else 1.24,.124*dyn,'bass',-.06)
        # The softly separated steps distinguish the minuet from a waltz.
        for pulse,k in [(2,2),(4,1 if i%2 else 3)]:
            if (i%4==3 and pulse==4) or (lead=='p' and pulse==2): continue
            pizz(tones[k],at(t0+pulse/2)+rand(.002,.018),.26,.065*dyn*(1 if pulse==2 else .84),-.34)
        if i%8 in (2,4) or (i in (11,28,33)):
            pizz(tones[0],at(t0+2),.38,.079*dyn,.19)
        for pulse,k,vel in harp_patterns[models[i]]:
            struck(tones[k],at(t0+pulse/2)+rand(-.014,.020),rand(.71,1.08),.116*dyn*vel,'harp',.23+k*.041)
        tick=0
        for event in line.split():
            count=int(event[-1])
            if event[0]!='-':
                pitch=key(event[:-1])
                onset=at(t0+tick/2)+rand(-.010,.007)
                length=count*BEAT/2
                vol=dyn*(.92 if count<2 else 1.)*(1.03 if tick==0 else .96)*rand(.947,1.04)
                if lead=='w':
                    wind(pitch,onset,max(.13,length-.116),.153*vol)
                elif lead=='h':
                    struck(pitch,onset,length+.11,.218*vol,'harp',-.09)
                elif lead=='p':
                    pizz(pitch,onset,.81*length,.207*vol,-.13)
            tick+=count
        assert tick==6,(i,tick)
    # Offstage viola and cello parts sustain the common tones across changes.
    for i,span,notes,level in [
      (0,3,'D3',.045),(2,1,'A3',.029),(3,1,'E3',.053),
      (4,1,'F3 D4',.044),(5,1,'B3',.038),(6,2,'E3 A3',.047),
      (8,2,'D3',.051),(9,2,'G3 B3',.037),(11,1,'E3 A3',.041),
      (12,2,'D3',.047),(13,2,'G3',.036),(15,1,'F3 A3',.043),
      (16,2,'F3',.052),(18,2,'D3',.054),(20,1,'E3 B3',.041),
      (21,1,'D3 F3',.043),(22,2,'G3',.044),
      (24,2,'D3',.047),(25,1,'A3',.035),(26,1,'G3 B3',.044),
      (27,1,'F3 A3',.043),(28,2,'D3',.051),(30,1,'E3 B3',.039),(31,1,'E3 A3',.038),
      (32,3,'D3',.048),(34,1,'F3',.037),(35,1,'E3',.045),(36,1,'F3 B3',.044),
      (37,2,'E3 G3',.036),(39,1,'F3 A3',.038)]:
        for side,pitch in enumerate(notes.split()):
            bowed(key(pitch),at(i*3)-.21,span*BAR-.04,level,[-.29,.30][side])
    # Small mirrored fragments: replies to the recorder, then to the harp.
    for bar,pattern in [(5,'E4 G4 B4'),(7,'A3 C4 E4'),(15,'F4 D4 A3'),(23,'A3 C4 E4'),(31,'A3 E4 C4'),(39,'A3 D4 F4')]:
        for j,pitch in enumerate(pattern.split()):
            struck(key(pitch),at(bar*3+1.50+.5*j)+.015,.6,.084,'harp',.32)
    for bar,offset,note,length in [
        (8,0,'D4',3),(9,0,'B3',3),(10,0,'E4',3),(11,1,'E4',1.55),
        (16,0,'F4',2.4),(17,0,'C4',2.4),(18,0,'B3',2.4),(19,0,'D4',2.3),
        (28,0,'D4',2.45),(29,0,'A3',2.2),(30,0,'B3',2.5),(31,0,'E4',1.46)]:
        wind(key(note),at(3*bar+offset)+.017,length*BEAT-.21,.065)

def room():
    # Circular convolution with an original stereo room impulse. A wraparound
    # is intentional so the start hears the same decay as any later passage.
    blocks=131072; fft_size=262144
    for ear in range(2):
        t=sec(2.55)
        l=colored(t,12000)*.11+colored(t,4700)*.18+colored(t,2300)*.055
        ir=l*rise(np.maximum(0,t-.024),.086)*decay(t,.34)*fall(t,2.03,.50)
        ir*=.60/np.sqrt(ir@ir)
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
    def pipe(params,arg=None):
        return subprocess.run(params,check=True,input=arg,stdout=subprocess.PIPE,stderr=subprocess.PIPE)
    raw=(np.clip(y,-1,1)*32766).astype('<i2').tobytes()
    out=OUT/'palace.mp3'
    pipe(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','s16le','-ar',str(SR),'-ac','2','-i','pipe:0','-codec:a','libmp3lame','-b:a','128k','-write_xing','1','-metadata','title=The Looking Glass Minuet','-metadata','album=The Princess in Three Places at Once',str(out)],raw)
    decoded=pipe(['ffmpeg','-v','error','-i',str(out),'-f','f32le','-ar',str(SR),'-ac','2','pipe:1'])
    d=np.frombuffer(decoded.stdout,dtype='<f4').reshape(-1,2)
    loud=pipe(['ffmpeg','-hide_banner','-i',str(out),'-af','ebur128=peak=true','-f','null','-']).stderr.decode(errors='ignore').split('Summary:')[-1].strip()
    levels=20*np.log10(np.sqrt(np.mean(d.reshape((40,-1,2))**2,axis=(1,2))))
    db=lambda x:round(20*math.log10(max(1.e-12,float(x))),3)
    seam=d[0]-d[-1]
    diffs=np.abs(np.diff(d,axis=0))
    diag={'title':'The Looking Glass Minuet','bytes':out.stat().st_size,'sample_rate':SR,'channels':2,'mp3_decoded_samples':len(d),'duration_seconds':len(d)/SR,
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
