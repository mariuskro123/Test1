// Leksjonsspilleren: kort i fullskjerm, quiz og avslutning.
import { visSporsmal } from './quiz.js';

const PIL_V = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
const LUKK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

// Hindrer linjebrudd inne i tall som 20 000.
const hele = (s) => s.replace(/(\d) (?=\d{3})/g, '$1\u00A0');

export const bildeSvg = (kort) => `<svg viewBox="0 0 340 260" role="img" aria-label="${kort.alt.replace(/"/g, '&quot;')}">${kort.bilde}</svg>`;

// steg: liste av { type: 'kort' | 'quiz' | 'slutt', ... }. Returnerer en funksjon som rydder opp.
export function spill(rot, { tittel, tema, steg, start = 0, vedSteg = () => {}, vedLukk }) {
  let nr = Math.min(Math.max(start, 0), steg.length - 1);
  const minner = steg.map(() => ({}));
  const streker = steg.filter((s) => s.type !== 'slutt').length;

  rot.innerHTML = `
    <div class="spiller" data-tema="${tema ?? ''}">
      <header class="spiller-topp">
        <div class="fremdrift" role="progressbar" aria-label="Fremdrift" aria-valuemin="1" aria-valuemax="${streker}">${'<i></i>'.repeat(streker)}</div>
        <button type="button" class="lukk" aria-label="Lukk ${tittel}">${LUKK}</button>
      </header>
      <main></main>
      <footer class="spiller-bunn">
        <button type="button" class="forrige" aria-label="Forrige">${PIL_V}</button>
        <button type="button" class="neste hovedknapp">Neste</button>
      </footer>
    </div>`;
  const spiller = rot.firstElementChild;
  const main = spiller.querySelector('main');
  const forrige = spiller.querySelector('.forrige'), neste = spiller.querySelector('.neste');
  const fremdrift = spiller.querySelector('.fremdrift');

  const kanNeste = () => nr < steg.length - 1 && !(steg[nr].type === 'quiz' && minner[nr].valgt === undefined);

  function knapper() {
    const slutt = steg[nr].type === 'slutt';
    spiller.querySelector('.spiller-bunn').hidden = slutt;
    forrige.disabled = nr === 0;
    neste.disabled = !kanNeste();
    neste.textContent = steg[nr].type === 'quiz' && neste.disabled ? 'Velg et svar' : steg[nr + 1]?.type === 'slutt' ? 'Fullfør' : steg[nr].type === 'kort' && steg[nr + 1]?.type === 'quiz' ? 'Til quizen' : 'Neste';
  }

  function vis(fokus = true) {
    const s = steg[nr];
    const side = document.createElement('div');
    if (s.type === 'kort') {
      const k = s.kort;
      side.className = 'kort';
      side.innerHTML = `<div class="lerret">${bildeSvg(k)}</div>
        <div class="kort-tekst">${k.merke ? `<p class="merke">${k.merke}</p>` : ''}<h1 tabindex="-1">${k.tittel}</h1><p>${hele(k.tekst)}</p><div class="styring"></div></div>`;
      const styring = side.querySelector('.styring');
      if (k.interaktiv) k.interaktiv({ flate: side.querySelector('.lerret'), styring });
      else styring.remove();
    } else if (s.type === 'quiz') {
      visSporsmal(side, { sporsmal: s.sporsmal, merke: s.merke, minne: minner[nr], vedSvar: (r) => { s.vedSvar(r); knapper(); } });
    } else {
      side.className = 'slutt';
      s.vis(side, minner);
    }
    main.replaceChildren(side);
    main.scrollTop = 0;
    fremdrift.querySelectorAll('i').forEach((i, j) => i.classList.toggle('fylt', j <= nr));
    fremdrift.setAttribute('aria-valuenow', Math.min(nr + 1, streker));
    knapper();
    if (fokus) side.querySelector('h1')?.focus({ preventScroll: true });
  }

  function flytt(d) {
    if (d > 0 ? !kanNeste() : nr === 0) return;
    if (steg[nr].type === 'slutt') return;
    nr += d;
    vedSteg(nr);
    vis();
  }

  neste.addEventListener('click', () => flytt(1));
  forrige.addEventListener('click', () => flytt(-1));
  spiller.querySelector('.lukk').addEventListener('click', vedLukk);

  // Trykk: venstre tredel går tilbake, resten går fram. Betjening på kortet er unntatt.
  const betjening = 'button, a, input, label, .styring, .quiz, .slutt';
  let sistSveip = 0;
  main.addEventListener('click', (e) => {
    // composedPath, ikke closest: quizknappen bytter innhold ved trykk, så e.target kan være borte.
    if (e.composedPath().some((el) => el.matches?.(betjening)) || Date.now() - sistSveip < 400) return;
    flytt(e.clientX < innerWidth / 3 ? -1 : 1);
  });

  let fra = null;
  main.addEventListener('touchstart', (e) => {
    const p = e.touches[0];
    // Skjermkanten er forbeholdt Safaris egen tilbakesveip.
    fra = e.touches.length > 1 || e.target.closest('input, .glider') || p.clientX < 24 || p.clientX > innerWidth - 24 ? null : { x: p.clientX, y: p.clientY };
  }, { passive: true });
  main.addEventListener('touchend', (e) => {
    if (!fra) return;
    const dx = e.changedTouches[0].clientX - fra.x, dy = e.changedTouches[0].clientY - fra.y;
    fra = null;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    sistSveip = Date.now();
    flytt(dx < 0 ? 1 : -1);
  }, { passive: true });
  main.addEventListener('touchcancel', () => { fra = null; });

  const tast = (e) => {
    if (e.target.matches?.('input')) return;
    if (e.key === 'ArrowRight') flytt(1);
    if (e.key === 'ArrowLeft') flytt(-1);
    if (e.key === 'Escape') vedLukk();
  };
  document.addEventListener('keydown', tast);
  vis(false);
  return () => document.removeEventListener('keydown', tast);
}
