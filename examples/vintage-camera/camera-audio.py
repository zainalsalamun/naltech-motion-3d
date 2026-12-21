import numpy as np,wave
sr=48000
rng=np.random.default_rng(22)
y=np.zeros((sr*10,2))
def sound(start,dur,hz,vol,pan=0,mode='tone'):
 t=np.arange(round(sr*dur))/sr
 i=round(start*sr)
 if mode=='tone':x=np.sin(6.2831853*hz*t)*np.exp(-6*t/dur)*(1-np.exp(-1100*t))
 elif mode=='click':x=(rng.normal(size=len(t))*.43+np.sin(6.2831853*t*hz)*.65)*np.exp(-115*t)
 else:
  x=np.convolve(rng.normal(size=len(t)),np.hanning(40)/5,'same')*np.sin(np.pi*t/dur)**2
 y[i:i+len(t)]+=x[:,None]*np.array([1-pan,1+pan])*vol
for j,f in enumerate([392,494,587,740,880,988,1175]):
 for a in [True,False]:
  start=(.39 if a else 6.44)+j*(.121 if a else .137)
  sound(start,.1,980,.128,mode='click')
  sound(start,.51,f if a else (1175,988,880,740,587,494,392)[j],.087,(j-3)*.12)
for tm,d in [(0.13,1.9),(2.97,2.5),(6.28,2.03)]:sound(tm,d,0,.064,mode='air')
for t in [8.39,8.59,8.635,8.77]:
 sound(t,.13,610,.37,mode='click');sound(t,.19,123,.19)
for i in range(7):sound(7.48+i*.137,.08,325,.17,mode='click')
with wave.open('camera.wav','wb') as f:
 f.setparams((2,2,sr,0,'NONE','NONE'));f.writeframes((y/np.abs(y).max()*28800).astype('<i2').tobytes())
