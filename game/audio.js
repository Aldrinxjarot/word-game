// audio.js — tiny WebAudio sound effects for Wordsprout.
//
// Every sound is synthesized with oscillators, so the game needs no audio
// files and makes no network requests. Sounds are created lazily on the
// first user gesture (browsers refuse audio before one).

let ctx = null;
let gestured = false;
window.addEventListener('pointerdown', () => { gestured = true; }, { once: true });
window.addEventListener('keydown', () => { gestured = true; }, { once: true });

function audioContext() {
  if (!gestured) return null;
  if (ctx === null) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

// One soft sine blip; frequency glides from `from` to `to`.
function blip(from, to, seconds, type = 'sine', gainPeak = 0.12, when = 0) {
  const ac = audioContext();
  if (!ac) return;
  const t0 = ac.currentTime + when;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, t0);
  osc.frequency.exponentialRampToValueAtTime(Math.max(30, to), t0 + seconds);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(gainPeak, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + seconds);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + seconds + 0.05);
}

export const sfx = {
  // A letter tile lands in the input row.
  tap() {
    blip(660, 520, 0.06, 'triangle', 0.07);
  },
  // A word grows: a little rising arpeggio that climbs with the streak.
  grow(streak) {
    const base = 392 * Math.pow(1.059, Math.min(streak, 12));
    blip(base, base, 0.1, 'sine', 0.11, 0);
    blip(base * 1.25, base * 1.25, 0.1, 'sine', 0.11, 0.07);
    blip(base * 1.5, base * 1.5, 0.16, 'sine', 0.12, 0.14);
  },
  // A rejected word: a dull buzz.
  wilt() {
    blip(160, 90, 0.22, 'sawtooth', 0.06);
  },
  // A fresh seed is dealt.
  replant() {
    blip(300, 620, 0.14, 'triangle', 0.09);
  },
  // The clock is nearly out.
  tick() {
    blip(980, 980, 0.04, 'square', 0.04);
  },
  // The round ends: a small three-note fanfare.
  fanfare() {
    blip(523, 523, 0.14, 'triangle', 0.12, 0);
    blip(659, 659, 0.14, 'triangle', 0.12, 0.13);
    blip(784, 784, 0.3, 'triangle', 0.13, 0.26);
  },
};
