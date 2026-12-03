// game.js — the rules of Wordsprout.
//
// One move exists: take the word in the soil and grow it into a longer real
// word by inserting exactly one letter anywhere — beginning, middle or end.
// No letter may be removed, changed or reordered. Grow as many words as you
// can before the sun sets (90 seconds). Longer words and unbroken streaks
// score more; a word that is not in the garden dictionary wilts and costs
// three seconds.

import { WORD_SET, growthsOf, isOneInsertion, wordsOfLength } from './words.js';

export const ROUND_SECONDS = 90;
const WILT_PENALTY_SECONDS = 3;
const REPLANT_COST_SECONDS = 2;

// A small deterministic random generator (mulberry32), so screenshot
// states dealt with ?seed= are the same on every visit.
export function makeRng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Seed words worth dealing: ones with at least three ways to grow, so a
// fresh seed never strands the player. Computed once per length.
const seedPools = new Map();
function seedPool(length) {
  if (!seedPools.has(length)) {
    seedPools.set(
      length,
      wordsOfLength(length).filter((w) => growthsOf(w).length >= 3),
    );
  }
  return seedPools.get(length);
}

export class SproutGame {
  constructor(rng = Math.random) {
    this.rng = rng;
    this.reset();
  }

  reset() {
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.grows = 0;
    this.chain = [];
    this.typed = '';
    this.timeLeft = ROUND_SECONDS;
    this.over = false;
    this.message = '';
    this.rootLength = 3;
    this.dealSeed();
  }

  // The level curve: every six grows, fresh seeds come one letter longer.
  levelLength() {
    return Math.min(6, 3 + Math.floor(this.grows / 6));
  }

  dealSeed() {
    const pool = seedPool(this.levelLength());
    const word = pool[Math.floor(this.rng() * pool.length)];
    this.current = word;
    this.chain = [word];
    this.typed = '';
    return word;
  }

  // Give up on this root and plant a new one. Costs a little daylight.
  replant() {
    if (this.over) return;
    this.timeLeft = Math.max(1, this.timeLeft - REPLANT_COST_SECONDS);
    this.streak = 0;
    this.dealSeed();
  }

  type(letter) {
    if (this.over) return;
    if (this.typed.length < this.current.length + 1) {
      this.typed += letter.toLowerCase();
    }
  }

  backspace() {
    this.typed = this.typed.slice(0, -1);
  }

  clearTyped() {
    this.typed = '';
  }

  // Live feedback for the input row, before the player commits:
  // 'short' (keep typing), 'shaped' (exactly one letter inserted — the
  // shape is right, the dictionary decides on Enter), 'wrongshape'.
  typedShape() {
    if (this.typed.length < this.current.length + 1) return 'short';
    return isOneInsertion(this.current, this.typed) ? 'shaped' : 'wrongshape';
  }

  // Commit the typed word. Returns a result object the screen renders.
  submit() {
    if (this.over) return { ok: false, reason: 'over' };
    const word = this.typed;
    if (word.length < this.current.length + 1) {
      return { ok: false, reason: 'short', message: `Add one more letter — ${this.current} needs ${this.current.length + 1} letters.` };
    }
    if (!isOneInsertion(this.current, word)) {
      return { ok: false, reason: 'wrongshape', message: 'Keep every letter of the seed, in order — just tuck one new letter in.' };
    }
    if (!WORD_SET.has(word)) {
      this.streak = 0;
      this.timeLeft = Math.max(0, this.timeLeft - WILT_PENALTY_SECONDS);
      this.typed = '';
      if (this.timeLeft <= 0) this.over = true;
      return { ok: false, reason: 'notaword', message: `“${word.toUpperCase()}” is not in the garden dictionary. −${WILT_PENALTY_SECONDS}s` };
    }
    this.streak += 1;
    this.bestStreak = Math.max(this.bestStreak, this.streak);
    this.grows += 1;
    const gained = word.length * 10 + this.streak * 5;
    this.score += gained;
    const bonus = this.grows <= 8 ? 2 : 1;
    this.timeLeft = Math.min(99, this.timeLeft + bonus);
    this.current = word;
    this.chain.push(word);
    this.typed = '';
    // A word with nowhere left to grow is a finished bloom: celebrate it
    // and plant a fresh seed at the current level.
    let bloomed = false;
    if (growthsOf(word).length === 0) {
      bloomed = true;
      this.score += 50;
      this.dealSeedKeepingChain();
    }
    return { ok: true, gained, bonus, bloomed, word };
  }

  // dealSeed replaces the chain; a bloom keeps the visible vine and starts
  // a new stem beside it, marked by a ✿ in the chain.
  dealSeedKeepingChain() {
    const pool = seedPool(this.levelLength());
    const word = pool[Math.floor(this.rng() * pool.length)];
    this.current = word;
    this.chain.push('✿', word);
    this.typed = '';
  }

  tick(seconds) {
    if (this.over) return;
    this.timeLeft = Math.max(0, this.timeLeft - seconds);
    if (this.timeLeft <= 0) this.over = true;
  }

  get longestWord() {
    return this.chain
      .filter((w) => w !== '✿')
      .reduce((a, b) => (b.length > a.length ? b : a), '');
  }
}
