// Web Audio API sound effects and background music

let audioCtx: AudioContext | null = null;
let bgmGain: GainNode | null = null;
let bgmOsc: OscillatorNode | null = null;
let bgmRunning = false;
let homeBgmRunning = false;

function getCtx() {
  if (!audioCtx) audioCtx = new AudioContext();
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, duration: number, type: OscillatorType = "sine", volume = 0.15) {
  const ctx = getCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}

export function playWordFound() {
  playTone(523, 0.1, "sine", 0.12);
  setTimeout(() => playTone(659, 0.1, "sine", 0.12), 80);
  setTimeout(() => playTone(784, 0.15, "sine", 0.12), 160);
}

export function playInvalidWord() {
  playTone(200, 0.15, "square", 0.08);
  setTimeout(() => playTone(160, 0.2, "square", 0.08), 120);
}

export function playLetterSelect() {
  playTone(440 + Math.random() * 200, 0.06, "sine", 0.06);
}

export function playHintUsed() {
  playTone(880, 0.1, "triangle", 0.1);
  setTimeout(() => playTone(660, 0.1, "triangle", 0.1), 100);
  setTimeout(() => playTone(880, 0.15, "triangle", 0.1), 200);
}

export function playLevelComplete() {
  const notes = [523, 587, 659, 784, 880, 1047];
  notes.forEach((n, i) => {
    setTimeout(() => playTone(n, 0.2, "sine", 0.1), i * 100);
  });
}

export function playTimesUp() {
  playTone(300, 0.3, "sawtooth", 0.08);
  setTimeout(() => playTone(250, 0.3, "sawtooth", 0.08), 250);
  setTimeout(() => playTone(200, 0.5, "sawtooth", 0.08), 500);
}

export function playButtonClick() {
  playTone(600, 0.05, "sine", 0.05);
}

// Simple background music loop using oscillators
export function startBgm() {
  if (bgmRunning) return;
  const ctx = getCtx();
  bgmGain = ctx.createGain();
  bgmGain.gain.setValueAtTime(0.03, ctx.currentTime);
  bgmGain.connect(ctx.destination);

  const playNote = (freq: number, start: number, dur: number) => {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.03, ctx.currentTime + start);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(ctx.currentTime + start);
    osc.stop(ctx.currentTime + start + dur);
  };

  // Ambient loop
  const melody = [392, 440, 494, 523, 494, 440, 392, 349];
  const loopDur = melody.length * 0.8;

  const loop = () => {
    if (!bgmRunning) return;
    melody.forEach((note, i) => playNote(note, i * 0.8, 0.7));
    setTimeout(loop, loopDur * 1000);
  };

  bgmRunning = true;
  loop();
}

export function stopBgm() {
  bgmRunning = false;
  if (bgmGain) {
    bgmGain.disconnect();
    bgmGain = null;
  }
}

export function isBgmRunning() {
  return bgmRunning;
}

// Home menu music — playful arpeggio, distinct from in-game ambient
export function startHomeBgm() {
  if (homeBgmRunning) return;
  const ctx = getCtx();

  const playNote = (freq: number, start: number, dur: number, type: OscillatorType = "triangle") => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.045, ctx.currentTime + start);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(ctx.currentTime + start);
    osc.stop(ctx.currentTime + start + dur);
  };

  // Bright, bouncy melody (C major pentatonic)
  const melody = [523, 659, 784, 1047, 880, 784, 659, 523, 587, 698, 880, 1175];
  const noteDur = 0.28;
  const loopDur = melody.length * noteDur;

  const loop = () => {
    if (!homeBgmRunning) return;
    melody.forEach((n, i) => playNote(n, i * noteDur, noteDur * 0.9));
    setTimeout(loop, loopDur * 1000);
  };

  homeBgmRunning = true;
  loop();
}

export function stopHomeBgm() {
  homeBgmRunning = false;
}
