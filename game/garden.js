// garden.js — everything Wordsprout draws: the letter tiles, the growing
// vine, and the feedback flourishes. Pure DOM/SVG, no canvas, so every
// letter stays crisp and readable in screenshots.

// Build one letter tile. `kind` is 'seed' (the current word), 'typed' (the
// player's input row) or 'new' (the inserted letter, shown as a leaf).
export function tile(letter, kind) {
  const el = document.createElement('div');
  el.className = `tile tile-${kind}`;
  el.textContent = letter.toUpperCase();
  return el;
}

// Fill a container with tiles for a word, popping them in one by one.
export function renderWord(container, word, highlightIndex = -1) {
  container.innerHTML = '';
  [...word].forEach((ch, i) => {
    const kind = i === highlightIndex ? 'new' : 'seed';
    const el = tile(ch, kind);
    el.style.animationDelay = `${i * 45}ms`;
    container.appendChild(el);
  });
}

// Fill the input row: the letters typed so far, then ghost slots showing
// how many more letters the word needs (exactly one more than the seed).
export function renderInput(container, typed, targetLength) {
  container.innerHTML = '';
  [...typed].forEach((ch, i) => {
    const el = tile(ch, 'typed');
    el.style.animationDelay = `${i * 30}ms`;
    container.appendChild(el);
  });
  for (let i = typed.length; i < targetLength; i++) {
    const ghost = document.createElement('div');
    ghost.className = 'tile tile-ghost';
    ghost.textContent = i === targetLength - 1 && typed.length === targetLength - 1 ? '+' : '';
    container.appendChild(ghost);
  }
}

// The vine: an SVG stem that climbs the side of the garden, sprouting one
// leaf per grown word. Leaves alternate sides and are labelled with the
// word that grew them, so a screenshot tells the whole story of the round.
export function renderVine(svg, chain) {
  const width = 190;
  const topPad = 26;
  const step = 34;
  const height = Math.max(120, topPad * 2 + chain.length * step);
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.innerHTML = '';

  const NS = 'http://www.w3.org/2000/svg';
  const stemX = width / 2;
  let d = `M ${stemX} ${height - 6}`;
  const points = [];
  for (let i = 0; i < chain.length; i++) {
    const y = height - topPad - i * step;
    const bend = i % 2 === 0 ? -16 : 16;
    d += ` C ${stemX + bend} ${y + step * 0.7}, ${stemX - bend} ${y + step * 0.3}, ${stemX} ${y}`;
    points.push({ x: stemX, y });
  }
  const stem = document.createElementNS(NS, 'path');
  stem.setAttribute('d', d);
  stem.setAttribute('class', 'vine-stem');
  svg.appendChild(stem);

  points.forEach((p, i) => {
    const side = i % 2 === 0 ? -1 : 1;
    const leaf = document.createElementNS(NS, 'path');
    const lx = p.x + side * 34;
    const ly = p.y - 12;
    leaf.setAttribute(
      'd',
      `M ${p.x} ${p.y} Q ${p.x + side * 22} ${p.y - 20} ${lx} ${ly} Q ${p.x + side * 20} ${p.y + 2} ${p.x} ${p.y} Z`,
    );
    leaf.setAttribute('class', 'vine-leaf');
    leaf.style.animationDelay = `${i * 60}ms`;
    svg.appendChild(leaf);

    const label = document.createElementNS(NS, 'text');
    label.setAttribute('x', String(lx + side * 6));
    label.setAttribute('y', String(ly + 4));
    label.setAttribute('text-anchor', side < 0 ? 'end' : 'start');
    label.setAttribute('class', 'vine-word');
    label.textContent = chain[i];
    svg.appendChild(label);
  });

  if (chain.length > 0) {
    const bud = document.createElementNS(NS, 'circle');
    const tip = points[points.length - 1];
    bud.setAttribute('cx', String(tip.x));
    bud.setAttribute('cy', String(tip.y - 4));
    bud.setAttribute('r', '6');
    bud.setAttribute('class', 'vine-bud');
    svg.appendChild(bud);
  }
}

// Shake an element (a rejected word) and clear the class afterwards.
export function shake(el) {
  el.classList.remove('shake');
  void el.offsetWidth;
  el.classList.add('shake');
}

// Float a "+120" score popup from an element, then remove it.
export function floatScore(anchor, text) {
  const pop = document.createElement('div');
  pop.className = 'score-pop';
  pop.textContent = text;
  anchor.appendChild(pop);
  setTimeout(() => pop.remove(), 950);
}
