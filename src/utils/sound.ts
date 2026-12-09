let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(type: 'correct' | 'wrong' | 'win' | 'click' | 'bell', enabled = true): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const playNote = (freq: number, start: number, duration: number, wave: OscillatorType = 'sine', vol = 0.08) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(vol, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  };

  if (type === 'click') {
    playNote(520, now, 0.06, 'sine', 0.04);
  } else if (type === 'correct') {
    playNote(523.25, now, 0.14, 'triangle', 0.08);
    playNote(659.25, now + 0.09, 0.22, 'triangle', 0.09);
  } else if (type === 'wrong') {
    playNote(240, now, 0.16, 'sine', 0.07);
    playNote(195, now + 0.11, 0.2, 'sine', 0.06);
  } else if (type === 'win') {
    playNote(523.25, now, 0.15, 'triangle', 0.08);
    playNote(659.25, now + 0.11, 0.15, 'triangle', 0.08);
    playNote(783.99, now + 0.22, 0.2, 'triangle', 0.09);
    playNote(1046.5, now + 0.34, 0.36, 'triangle', 0.1);
  } else if (type === 'bell') {
    playNote(880, now, 0.45, 'sine', 0.1);
    playNote(1318.5, now + 0.05, 0.4, 'sine', 0.06);
  }
}
