/* Subtle UI sounds synthesised with the Web Audio API — no audio files. */
export function createSfx() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  const ctx = new Ctx();
  const master = ctx.createGain();
  master.gain.value = 0.08;
  master.connect(ctx.destination);

  const tone = (freq, dur, type = "sine", endFreq) => {
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(1, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(master);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  };

  let last = 0;
  return (type) => {
    if (ctx.state === "suspended") ctx.resume();
    const now = performance.now();
    if (type === "hover") {
      if (now - last < 60) return; // avoid machine-gun hovers
      last = now;
      tone(1400, 0.05, "sine", 1800);
    } else if (type === "click") {
      tone(520, 0.09, "triangle", 260);
    } else if (type === "open") {
      tone(440, 0.12, "sine", 880);
    } else if (type === "close") {
      tone(700, 0.1, "sine", 350);
    } else if (type === "on") {
      tone(660, 0.08, "sine");
      setTimeout(() => tone(990, 0.12, "sine"), 70);
    }
  };
}
