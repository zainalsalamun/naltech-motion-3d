"""Optional. Run from repo root with Python 3 and NumPy to rebuild the two WAVs."""
from pathlib import Path
import numpy as np
import wave
rate=48000
rng=np.random.default_rng(65)
def note(start,freq,length,volume,noise=0):
    t=np.arange(int(rate*length))/rate
    amp=np.exp(-t*5/length)*(1-np.exp(-t*2000))
    x=amp*(np.sin(2*np.pi*t*freq)+noise*rng.standard_normal(len(t)))
    i=round(start*rate)
    mix[i:i+len(x)]+=x*volume
for model in ['Keyboard','Headphones']:
    mix=np.zeros(rate*6)
    if model=='Keyboard':
        for i in range(23):
            t=3.45+i*.086
            note(t,520+i%6*38,.064,.42,.42)
            note(t+.043,1240,.036,.14,.35)
        for i in range(6):
            note(.78+i*.21,[330,392,494,587,660,784][i],.72,.25)
            note(1.44+i*.21,315,.12,.17,.29)
    else:
        for i in range(8):
            t=i*.75
            note(t,73.42,.43,.58)
            note(t+.375,1800,.081,.06,1.5)
            for f in ([293.66,369.99,440],[329.63,392,493.88],[246.94,293.66,369.99],[220,277.18,329.63])[i//2]:
                note(t+.09,f,.53,.136)
    with wave.open(str(Path('public')/(model+'.wav')),'wb') as out:
        out.setparams((1,2,rate,0,'NONE','NONE'))
        out.writeframes((mix/abs(mix).max()*24000).astype('<i2').tobytes())
