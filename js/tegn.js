// Felles tegnehjelp og betjening for leksjonene. Lerretet er alltid 340 × 260.
// Fargespråk: tema = det vi snakker om, glimt (gult) = det du skal se på, blekk = struktur.

export const n = (i) => `style="--n:${i}"`; // rekkefølge i oppbyggingen

export const t = (x, y, tekst, kl = '', ekstra = '') => `<text x="${x}" y="${y}" class="t ${kl}" ${ekstra}>${tekst}</text>`;

export function pil(x1, y1, x2, y2, kl = '', i = 0) {
  const v = Math.atan2(y2 - y1, x2 - x1), s = 9;
  const p = (a) => `${(x2 - s * Math.cos(v + a)).toFixed(1)} ${(y2 - s * Math.sin(v + a)).toFixed(1)}`;
  return `<g class="inn ${kl}" ${n(i)}><path class="s-arv" stroke-width="3" d="M${x1} ${y1}L${x2} ${y2}M${p(0.6)}L${x2} ${y2}L${p(-0.6)}"/></g>`;
}

export const person = (x, y, kl = 'f-tema', s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})" class="${kl}"><circle cx="0" cy="-34" r="11"/><path d="M-17 0v-4a17 17 0 0 1 34 0v4z"/></g>`;

export const boks = (x, y, w, h, kl = 'f-flate', r = 10, ekstra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${kl}" ${ekstra}/>`;

export const kr = (v) => `${Math.round(v).toLocaleString('nb-NO').replace(/\s/g, '\u00A0')}\u00A0kr`;
export const tall = (v, des = 0) => v.toLocaleString('nb-NO', { minimumFractionDigits: des, maximumFractionDigits: des });

// ---- Betjening ----
let teller = 0;

export function glider(rot, { etikett, min, max, steg = 1, verdi, vis = String, ved }) {
  const id = `glider-${++teller}`;
  const el = document.createElement('div');
  el.className = 'glider';
  el.innerHTML = `<label for="${id}">${etikett}</label><output for="${id}"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${steg}" value="${verdi}">`;
  rot.append(el);
  const inp = el.querySelector('input'), ut = el.querySelector('output');
  const oppdater = () => {
    const v = Number(inp.value);
    ut.textContent = vis(v);
    inp.setAttribute('aria-valuetext', vis(v));
    inp.style.setProperty('--andel', `${((v - min) / (max - min)) * 100}%`);
    ved(v);
  };
  inp.addEventListener('input', oppdater);
  oppdater();
}

export function valg(rot, { etikett, valg: liste, ved, start = null, par = false }) {
  const el = document.createElement('div');
  el.className = par ? 'valg par' : 'valg';
  el.setAttribute('role', 'group');
  el.setAttribute('aria-label', etikett);
  for (const v of liste) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = v.tekst;
    if (v.navn) b.setAttribute('aria-label', v.navn);
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => {
      el.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      ved(v.verdi);
    });
    el.append(b);
    if (v.verdi === start) { b.setAttribute('aria-pressed', 'true'); }
  }
  rot.append(el);
  if (start !== null) ved(start);
}

export function utfall(rot, tekst = '') {
  const p = document.createElement('p');
  p.className = 'utfall';
  p.setAttribute('aria-live', 'polite');
  p.textContent = tekst;
  rot.append(p);
  return (ny) => { p.textContent = ny; };
}
