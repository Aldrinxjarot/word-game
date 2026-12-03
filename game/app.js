// app.js — wires Wordsprout's screens, keyboard and clock together.
//
// Three screens (start / play / end) live in index.html; this file owns the
// flow between them. It also answers the screenshot states the maker uses:
//   ?shot=start  the title and how-to-play panel
//   ?shot=play   a round mid-grow, dealt deterministically from &seed=
//   ?shot=end    the results screen of a finished, seeded round
// In a shot state the clock never runs, so the picture is stable.

import { SproutGame, makeRng, ROUND_SECONDS } from './game.js';
import { growthsOf, insertedIndex } from './words.js';
import { renderWord, renderInput, renderVine, shake, floatScore } from './garden.js';
import { sfx } from './audio.js';

const $ = (id) => document.getElementById(id);
const screens = { start: $('screen-start'), play: $('screen-play'), end: $('screen-end') };
const els = {
  score: $('hud-score'), streak: $('hud-streak'), time: $('hud-time'), timeFill: $('time-fill'),
  current: $('current-word'), input: $('input-word'), inputPanel: $('input-panel'),
  message: $('message'), hint: $('grow-hint'), vine: $('vine'), keyboard: $('keyboard'),
};

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const seed = Number(params.get('seed') ?? 1);

let game = null;
let timerId = null;
let lastWholeSecond = -1;

function show(name) {
  for (const [key, el] of Object.entries(screens)) el.hidden = key !== name;
}

function bestScore() {
  try { return Number(localStorage.getItem('wordsprout-best') ?? 0); } catch { return 0; }
}
function saveBest(value) {
  try { localStorage.setItem('wordsprout-best', String(value)); } catch { /* private mode */ }
}

// ---------- rendering ----------

function renderAll(highlight = -1) {
  els.score.textContent = String(game.score);
  els.streak.textContent = `${game.streak >= 3 ? '🔥' : '🌱'} ×${game.streak}`;
  renderWord(els.current, game.current, highlight);
  renderInput(els.input, game.typed, game.current.length + 1);
  renderVine(els.vine, game.chain.filter((w) => w !== '✿'));
  const ways = growthsOf(game.current).length;
  els.hint.textContent = ways === 1
    ? 'Only one way to grow this word — think hard!'
    : `${ways} ways to grow this word. Which will you pick?`;
  paintInputShape();
  paintTime();
}

function paintInputShape() {
  const shape = game.typedShape();
  els.inputPanel.classList.toggle('shaped', shape === 'shaped');
  els.inputPanel.classList.toggle('wrongshape', shape === 'wrongshape');
}

function paintTime() {
  const t = Math.ceil(game.timeLeft);
  els.time.textContent = String(t);
  els.time.classList.toggle('low', t <= 10);
  els.timeFill.style.width = `${(game.timeLeft / ROUND_SECONDS) * 100}%`;
}

function setMessage(text, kind = '') {
  els.message.textContent = text;
  els.message.className = `message ${kind}`;
}

// ---------- moves ----------

function doType(letter) {
  if (!game || game.over) return;
  const before = game.typed.length;
  game.type(letter);
  if (game.typed.length > before) sfx.tap();
  renderInput(els.input, game.typed, game.current.length + 1);
  paintInputShape();
}

function doBackspace() {
  if (!game || game.over) return;
  game.backspace();
  renderInput(els.input, game.typed, game.current.length + 1);
  paintInputShape();
}

function doGrow() {
  if (!game || game.over) return;
  const previous = game.current;
  const result = game.submit();
  if (result.ok) {
    sfx.grow(game.streak);
    setMessage(
      result.bloomed
        ? `🌸 ${result.word.toUpperCase()} bloomed — no longer word grows from it! +50 bonus, fresh seed planted.`
        : `Grew ${result.word.toUpperCase()}! +${result.gained} points, +${result.bonus}s of daylight.`,
      'good',
    );
    renderAll(insertedIndex(previous, result.word));
    floatScore(els.inputPanel, `+${result.gained}`);
  } else {
    if (result.reason === 'notaword') sfx.wilt();
    if (result.message) setMessage(result.message, 'bad');
    shake(els.inputPanel);
    renderAll();
  }
  if (game.over) finishRound();
}

function doReplant() {
  if (!game || game.over) return;
  game.replant();
  sfx.replant();
  setMessage('Fresh seed planted. The streak resets, the clock lost 2s.', '');
  renderAll();
}

// ---------- round flow ----------

function startRound(rng) {
  game = new SproutGame(rng);
  show('play');
  setMessage('Type a longer word: every letter of the seed, in order, plus one new letter.', '');
  renderAll();
  lastWholeSecond = -1;
  clearInterval(timerId);
  if (!shot) {
    timerId = setInterval(() => {
      game.tick(0.25);
      paintTime();
      const whole = Math.ceil(game.timeLeft);
      if (whole !== lastWholeSecond) {
        lastWholeSecond = whole;
        if (whole <= 10 && whole > 0) sfx.tick();
      }
      if (game.over) finishRound();
    }, 250);
  }
}

function finishRound() {
  clearInterval(timerId);
  if (!screens.end.hidden) return;
  const best = bestScore();
  const isBest = game.score > best;
  if (isBest) saveBest(game.score);
  $('final-score').textContent = String(game.score);
  $('new-best').hidden = !isBest;
  $('stat-grows').textContent = String(game.grows);
  $('stat-longest').textContent = game.longestWord.toUpperCase() || '—';
  $('stat-streak').textContent = String(game.bestStreak);
  const chainText = game.chain.join(' → ');
  $('final-chain').textContent = chainText;
  $('share-text').value =
    `🌱 Wordsprout — I scored ${game.score} and grew ${game.grows} words!\n${chainText}\nLongest: ${game.longestWord.toUpperCase()} · Best streak ×${game.bestStreak}`;
  show('end');
  sfx.fanfare();
}

// ---------- keyboard ----------

const KEY_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
function buildKeyboard() {
  KEY_ROWS.forEach((row, rowIndex) => {
    const rowEl = document.createElement('div');
    rowEl.className = 'kb-row';
    if (rowIndex === 2) rowEl.appendChild(keyButton('⌫', 'Backspace', 'wide'));
    for (const ch of row) rowEl.appendChild(keyButton(ch, ch));
    if (rowIndex === 2) rowEl.appendChild(keyButton('Grow ⏎', 'Enter', 'wide'));
    els.keyboard.appendChild(rowEl);
  });
}
function keyButton(label, action, cls = '') {
  const b = document.createElement('button');
  b.className = `key ${cls}`;
  b.textContent = label;
  b.addEventListener('click', () => {
    if (action === 'Enter') doGrow();
    else if (action === 'Backspace') doBackspace();
    else doType(action);
  });
  return b;
}

document.addEventListener('keydown', (ev) => {
  if (screens.play.hidden) return;
  if (ev.key === 'Enter') { ev.preventDefault(); doGrow(); }
  else if (ev.key === 'Backspace') { ev.preventDefault(); doBackspace(); }
  else if (ev.key === 'Tab') { ev.preventDefault(); doReplant(); }
  else if (/^[a-zA-Z]$/.test(ev.key)) doType(ev.key);
});

$('btn-play').addEventListener('click', () => startRound(Math.random));
$('btn-again').addEventListener('click', () => startRound(Math.random));
$('btn-grow').addEventListener('click', doGrow);
$('btn-replant').addEventListener('click', doReplant);

// ---------- screenshot states & boot ----------

// Play a deterministic scripted round: grow `count` words by always taking
// a seeded pick from the real growths, so every word shown is genuine.
function scriptedGrows(count) {
  for (let i = 0; i < count; i++) {
    const options = growthsOf(game.current);
    if (options.length === 0) break;
    const pick = options[Math.floor(game.rng() * options.length)];
    game.typed = pick;
    const result = game.submit();
    if (!result.ok) break;
  }
}

buildKeyboard();
const best = bestScore();
$('best-line').textContent = best > 0 ? `Your best garden so far: ${best} points.` : '';

if (shot === 'play' || shot === 'end') {
  const rng = makeRng(seed * 7919 + 13);
  game = new SproutGame(rng);
  show('play');
  if (shot === 'play') {
    scriptedGrows(4);
    // Leave a half-typed, correctly shaped next word in the input row.
    const options = growthsOf(game.current);
    const pick = options[Math.floor(game.rng() * options.length)];
    game.typed = pick.slice(0, pick.length - 1);
    game.timeLeft = 47;
    setMessage('One more letter and it grows — press Enter!', '');
    renderAll();
    renderInput(els.input, game.typed, game.current.length + 1);
    paintInputShape();
    paintTime();
  } else {
    scriptedGrows(11);
    game.timeLeft = 0;
    game.over = true;
    finishRound();
  }
} else {
  show('start');
}
