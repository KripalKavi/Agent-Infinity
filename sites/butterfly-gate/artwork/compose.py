"""The Moonstone Waltz — an original 40-bar loop for Tia and the Butterfly Gate.

Run with Python 3.10+, NumPy, ffmpeg and ffprobe.  No external samples, MIDI,
audio plug-ins, or soundfonts. This file is the score and the synthesizer.
"""
from pathlib import Path
import json
import math
import random
import subprocess
import wave
import numpy as np

OUT = Path(__file__).resolve().parent
SR = 44100
BPM = 72
BEAT = 60 / BPM
BAR = 3 * BEAT
DURATION = 40 * BAR
N = round(DURATION * SR)
TAU = 2 * math.pi
rng = np.random.default_rng(323800)
pr = random.Random(9882)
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
    f=hz(m);t=sec(hold+.30)
    v=rise(t,.47)*(.0011+.00015*colored(t,4))
    w=TAU*rand(4.62,4.95)
    phi=TAU*f*(t-.00038*(1-decay(t,.042))+v*np.sin(w*t)/w)
    body=np.sin(phi)+np.sin(2*phi+.31)*.116+np.sin(3*phi+.4)*.086+np.sin(4*phi)*.018
    air=.013*colored(t,2190)+.009*colored(t,3700)
    flutter=1+.021*colored(t,4)+.019*np.sin(w*t+.48)
    y=(body*flutter+air)*rise(t,.088)*fall(t,max(.14,hold-.065),.365)
    put(y,start,level,.16,.41)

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

# Bass, harp chord (lowest to highest), melody written in eighths. Each
# phrase breathes before the next one; the occasional half-bar of silence
# leaves room for the detective to read.
bars=[
# I. Tia opens the little notebook.
('D2','A2 D3 F3 B3 E4','-1 F4:2 A4:1 B4:2'),
('G2','D3 G3 B3 D4 F4','A4:3 F4:1 E4:1 D4:1'),
('F2','A2 D3 F3 A3 D4','-1 D4:1 F4:2 A4:2'),
('A2','E3 A3 C4 E4 B4','E4:4 -2'),
('B2','F3 A3 B3 D4 F4','-1 D4:2 F4:1 A4:1 B4:1'),
('F2','C3 F3 A3 C4 E4','C5:2 A4:2 F4:2'),
('G2','D3 G3 B3 D4 A4','G4:2 B4:1 A4:2 F4:1'),
('A2','E3 A3 C4 E4 B4','E4:3 -2 C4:1'),
# II. The path unfurls.
('D2','A2 D3 F3 A3 E4','D4:2 F4:1 A4:3'),
('F2','A2 D3 F3 A3 B3','-2 B4:2 A4:2'),
('G2','D3 G3 B3 D4 A4','D5:3 B4:1 A4:2'),
('E2','B2 E3 G3 B3 D4','G4:4 -2'),
('B2','F3 A3 B3 D4 F4','F4:2 D4:1 F4:1 A4:2'),
('A2','E3 A3 C4 E4 B4','B4:3 A4:1 E4:2'),
('G2','D3 G3 B3 D4 F4','G4:2 F4:1 E4:2 D4:1'),
('D2','A2 D3 F3 A3 E4','D4:4 -2'),
# III. Floating above the leaves. Woodwind takes the middle eight.
('G2','D3 G3 B3 D4 F4','-2 B4:3 A4:1'),
('A2','E3 A3 C4 E4 B4','E4:3 -1 E4:1 F4:1'),
('B2','F3 A3 B3 D4 F4','D4:3 F4:1 A4:2'),
('D3','F3 A3 D4 E4 F4','-3 A4:2 F4:1'),
('E2','B2 E3 G3 B3 D4','G4:3 E4:1 D4:2'),
('G2','D3 G3 B3 D4 A4','B3:2 D4:2 G4:2'),
('A2','E3 A3 D4 E4 B4','A4:4 -1 B4:1'),
('A2','E3 A3 C4 E4 B4','C5:2 B4:1 A4:2 -1'),
# IV. The dance returns in a different light.
('D2','A2 D3 F3 B3 E4','-1 F4:2 A4:1 B4:2'),
('G2','D3 G3 B3 D4 F4','A4:2 G4:1 F4:1 E4:1 D4:1'),
('F2','A2 D3 F3 A3 D4','-1 F4:1 A4:2 D5:2'),
('A2','E3 A3 C4 E4 B4','C5:2 B4:1 A4:3'),
('B2','F3 A3 B3 D4 F4','F4:2 E4:1 D4:3'),
('E2','B2 E3 G3 B3 F4','-1 B3:1 E4:2 G4:2'),
('G2','D3 G3 B3 D4 A4','B4:2 A4:1 F4:2 G4:1'),
('A2','E3 A3 C4 E4 B4','E4:3 -3'),
# V. The gate and the picnic.
('G2','D3 G3 B3 D4 F4','D4:2 B3:1 D4:1 G4:2'),
('F2','A2 D3 F3 A3 D4','F4:3 -1 E4:1 D4:1'),
('E2','B2 E3 G3 B3 D4','B3:3 D4:1 E4:2'),
('B2','F3 A3 B3 D4 F4','F4:3 -3'),
('G2','D3 G3 B3 D4 A4','-1 B4:1 A4:2 G4:2'),
('A2','E3 A3 C4 E4 B4','E4:2 F4:1 E4:1 C4:2'),
('D2','A2 D3 F3 A3 E4','D4:5 -1'),
('A2','E3 A3 D4 E4 B4','-3 E4:2 -1')
]
# Vary accompaniment densities and inversions. Each pair is (eighth, string).
patterns=[
 [(1,0),(2,2),(3,3),(4.5,2)],
 [(0,1),(1,2),(2,3),(4,2)],
 [(1,1),(1.99,2),(3,4),(4,3),(5,2)],
 [(1,0),(2,1),(3.5,3)],
 [(0,0),(2,2),(2.5,3),(4,1),(5,2)],
 [(1,0),(2,3),(4,2)],
 [(1,1),(2,2),(3,3),(4.5,1)],
 [(0,1),(1,2),(2,4),(3,3),(4,2)],
 [(1,1),(2,2),(4,3),(5,4)],
 [(2,1),(3.5,2),(4,3)],
]
pattern_numbers=[0,1,2,3,4,5,6,7,1,4,3,2,6,0,5,9,8,2,4,7,6,8,0,9,4,5,0,1,2,6,4,3,8,5,0,1,6,4,3,9]
# Legato middle voices, some sustained across the harmony. First and last
# sounds are joined by the tails of bar 40, not by a fade to silence.
strings=[
 (0,2,'D3 A3',.054),(2,1,'D3 F3',.060),(3,1,'E3 A3',.055),
 (4,1,'B3 D4',.048),(5,1,'A3 C4',.054),(6,1,'G3 B3',.050),(7,1,'E3 A3',.049),
 (8,2,'D3 F3',.054),(10,1,'G3 B3',.060),(11,1,'E3 G3',.057),
 (12,1,'F3 D4',.051),(13,1,'E3 C4',.056),(14,1,'G3 B3',.045),(15,1,'F3 A3',.051),
 (16,1,'D3 G3',.039),(17,1,'E3 C4',.042),(18,2,'F3 A3',.039),
 (20,1,'G3 B3',.042),(21,1,'G3 D4',.036),(22,1,'E3 D4',.048),(23,1,'E3 C4',.049),
 (24,2,'F3 D4',.049),(26,1,'D3 A3',.060),(27,1,'E3 A3',.053),
 (28,1,'F3 B3',.062),(29,1,'G3 B3',.061),(30,1,'G3 D4',.054),(31,1,'E3 C4',.060),
 (32,1,'D3 B3',.048),(33,1,'F3 A3',.048),(34,1,'E3 G3',.045),(35,1,'F3 D4',.039),
 (36,1,'G3 B3',.048),(37,1,'E3 A3',.042),(38,1.93,'D3 A3',.048),
]

def at(beat):
    # Deliberate rubato: an almost imperceptible lift before the next measure.
    return beat*BEAT+.047+.024*math.sin(beat*TAU/12)+.0095*math.sin(beat*TAU/3)+.032*math.sin(beat*TAU/30)
def score():
    for bar,(bass,voicing,melody) in enumerate(bars):
        t0=bar*3; section=bar//8
        strength=[.93,1.01,.88,1.01,.89][section]*(.96+.064*math.sin((bar%8)*.54))
        chord=[key(s) for s in voicing.split()]
        struck(key(bass),at(t0),1.65 if bar%4!=3 else 1.15,strength*.155,'bass',-.055)
        # Quiet arpeggiated harp, moving between left and center.
        for pulse,note in patterns[pattern_numbers[bar]]:
            t=at(t0+pulse/2)+rand(-.014,.016)
            m=chord[note];gain=(.104 if pulse==2 else .084)*(1.10 if section==2 else 1.)
            struck(m,t,rand(.82,1.42),gain*strength*rand(.88,1.08),'harp',-.37+.073*note+rand(-.055,.055))
        step=0
        for token in melody.split():
            if token[0]=='-':
                step+=int(token[1:]);continue
            pitch,duration=token.split(':');dur=int(duration)
            m=key(pitch);t=at(t0+step/2)+rand(-.013,.012)
            hold=at(t0+(step+dur)/2)-t
            vel=(1.065 if step==0 else 1.)*(.90 if dur==1 else 1.)*strength*rand(.95,1.04)
            if section==2:
                wind(m,t,hold-.064,vel*.136)
            else:
                struck(m,t,hold+.045,vel*.215,'felt',.055+(m-64)*.014)
            step+=dur
        assert step==6,(bar,step)
        if bar%8==7:print('Phrases:',bar+1,'bars',flush=True)
    for bar,span,notes,level in strings:
        for side,pitch in enumerate(notes.split()):
            bowed(key(pitch),at(bar*3)-.20,span*BAR-.06,level,[-.36,.35][side])
    # Hand-set answers, harmonics, and echoes in spaces left by the lead.
    for bar,entries in [
      (3,[(3,'A3'),(4,'C4'),(5,'E4')]),(7,[(3,'A3'),(4,'E4')]),
      (9,[(0,'F5'),(1,'D5')]),(11,[(3.5,'B3'),(4,'E4'),(5,'G4')]),
      (15,[(2,'F4'),(3,'A4'),(4,'E5')]),(16,[(0,'D5'),(1,'A4')]),
      (17,[(3,'C4'),(4,'E4')]),(19,[(0,'A3'),(1,'D4'),(2,'F4')]),
      (21,[(0,'G4'),(2,'B4')]),(23,[(4,'E4'),(5,'C4')]),
      (25,[(0,'D5'),(2,'B4')]),(27,[(3,'E4'),(4,'A4')]),
      (31,[(3,'A4'),(4,'E4'),(5,'C4')]),(35,[(3.5,'A3'),(4,'D4'),(5,'F4')]),
      (38,[(1,'A3'),(2,'F4'),(3,'A4'),(4,'E5')]),(39,[(1,'D4'),(2,'A3')])
    ]:
        for step,pitch in entries:
            struck(key(pitch),at(3*bar+step/2)+.022,.88,.073 if key(pitch)<72 else .052,'felt',.36)

def room():
    # Circular convolution with an original stereo room impulse. A wraparound
    # is intentional so the start hears the same decay as any later passage.
    blocks=131072; fft_size=262144
    for ear in range(2):
        t=sec(2.36)
        l=colored(t,12000)*.11+colored(t,4700)*.18+colored(t,2300)*.055
        ir=l*rise(np.maximum(0,t-.024),.086)*decay(t,.31)*fall(t,1.88,.47)
        ir*=.62/np.sqrt(ir@ir)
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
    import re
    y=dry
    y*=.107/np.sqrt(np.mean(y*y))
    y[:]=.89*np.tanh(y/.94)
    def pipe(params,arg=None):
        return subprocess.run(params,check=True,input=arg,stdout=subprocess.PIPE,stderr=subprocess.PIPE)
    raw=(np.clip(y,-1,1)*32766).astype('<i2').tobytes()
    out=OUT/'garden.mp3'
    pipe(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','s16le','-ar',str(SR),'-ac','2','-i','pipe:0','-codec:a','libmp3lame','-b:a','128k','-write_xing','1','-metadata','title=The Moonstone Waltz','-metadata','album=Tia and the Butterfly Gate',str(out)],raw)
    decoded=pipe(['ffmpeg','-v','error','-i',str(out),'-f','f32le','-ar',str(SR),'-ac','2','pipe:1'])
    d=np.frombuffer(decoded.stdout,dtype='<f4').reshape(-1,2)
    loud=pipe(['ffmpeg','-hide_banner','-i',str(out),'-af','ebur128=peak=true','-f','null','-']).stderr.decode(errors='ignore').split('Summary:')[-1].strip()
    levels=20*np.log10(np.sqrt(np.mean(d.reshape((40,-1,2))**2,axis=(1,2))))
    db=lambda x:round(20*math.log10(max(1.e-12,float(x))),3)
    seam=d[0]-d[-1]
    diffs=np.abs(np.diff(d,axis=0))
    diag={'title':'The Moonstone Waltz','bytes':out.stat().st_size,'sample_rate':SR,'channels':2,'mp3_decoded_samples':len(d),'duration_seconds':len(d)/SR,
          'sample_peak_dBFS':db(np.max(np.abs(d))),'RMS_dBFS':db(np.sqrt(np.mean(d*d))),'level_range_per_bar_dbfs':[float(min(levels)),float(max(levels))],
          'loop_transition_step_peak_dbfs':db(np.max(np.abs(seam))),'normal_adjacent_sample_peak_dbfs':db(np.max(diffs)),
          'loop_transition_step_percentile':round(np.mean(diffs<=np.max(np.abs(seam)))*100,2),
          'stereo_correlation':round(np.corrcoef(d.T)[0,1],3),'ebur128':loud}
    print(json.dumps(diag,indent=2))
    (OUT/'levels.json').write_text(json.dumps(diag,indent=2),encoding='utf8')
    assert len(d)==N and np.max(np.abs(d))<.97
    assert np.max(np.abs(seam)) < .025 and out.stat().st_size<2_000_000
if __name__=='__main__':
    score()
    room()
    finish()
