export function createAudio(audio) {
  let ctx;
  function tone(freq, d = .12, m = false) {
    try {
      const v = m ? audio.current.music : audio.current.volume;
      if (!v)
        return;
      ctx ??= new AudioContext();
      if (ctx.state === 'suspended')
        return;
      const o = ctx.createOscillator(),
        g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.value = freq;
      g.gain.setValueAtTime(v * .08, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + d);
      o.connect(g);
      g.connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + d);
    }
    catch { }
  }
  function unlock() {
    try {
      ctx ??= new AudioContext();
      ctx.resume();
    }
    catch { }
  }
  window.addEventListener('pointerdown', unlock);
  window.addEventListener('keydown', unlock);
  return {
    tone, dispose() {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
      ctx?.close();
    }
  };
}
