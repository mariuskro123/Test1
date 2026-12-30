import { indeks, temaer } from '../lessons/index.js';
import { datoNokkel, dagensStatus, dagerPaRad, msTilMidnatt } from './dag.js';
import * as lager from './lagring.js';
import { spill, bildeSvg } from './leksjon.js';
import { stokk } from './quiz.js';

const app = document.getElementById('app');
const hentLeksjon = (id) => import(`../lessons/${id}.js`).then((m) => ({ id, ...indeks.find((l) => l.id === id), ...m.default }));
const erFullfort = (l) => !!lager.tilstand.fullfort[l.id];
const dager = (a) => (a === 1 ? '1 dag' : `${a} dager`);
const ga = (rute) => { if (location.hash === rute) vis(); else location.hash = rute; };

let rydd = null;      // rydder opp etter forrige visning
let visning = 0;      // hindrer at en treg innlasting tegner over en nyere side
let vistDato = datoNokkel();

const LOGO = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="15" r="9" fill="#FFC531"/><path d="M0 20h40v7H0z" fill="#D6458A"/><path d="M0 27h40v6H0z" fill="#17936F"/><path d="M0 33h40v7H0z" fill="#3F6BE0"/></svg>';

function ramme(aktiv, innhold) {
  const lenke = (rute, navn, ikon) => `<a href="${rute}" ${aktiv === rute ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${ikon}</svg>${navn}</a>`;
  app.innerHTML = `<div class="side"><main>${innhold}</main></div>
    <nav class="meny" aria-label="Hovedmeny">
      ${lenke('#/', 'I dag', '<circle cx="12" cy="10" r="5"/><path d="M3 19h18"/>')}
      ${lenke('#/bibliotek', 'Bibliotek', '<path d="M5 4v16M10 4v16M14.5 5l4.5 15"/>')}
    </nav>`;
}

const varsel = () => (lager.lagringVirker ? '' : '<p class="varsel">Nettleseren lar ikke siden lagre. Du kan lese som vanlig, men fremgangen forsvinner når du lukker siden.</p>');

// ---- Hjem ----
async function visHjem(id) {
  const s = dagensStatus(indeks, lager.tilstand.fullfort);
  const rad = dagerPaRad(lager.tilstand.aktiveDager);
  const antallFerdig = indeks.filter(erFullfort).length;
  const idagFerdig = indeks.filter((l) => lager.tilstand.fullfort[l.id] === datoNokkel()).at(-1);
  const vist = s.type === 'klar' ? s.leksjon : idagFerdig ?? s.leksjon ?? indeks.at(-1);
  const dato = new Intl.DateTimeFormat('nb-NO', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());

  let dagens;
  if (s.type === 'klar') {
    const fortsett = lager.tilstand.underveis?.id === s.leksjon.id && lager.tilstand.underveis.steg > 0;
    dagens = `<p class="merke">${temaer[s.leksjon.tema]} · ${s.leksjon.minutter} minutter</p><h2>${s.leksjon.tittel}</h2>
      <a class="hovedknapp" href="#/leksjon/${s.leksjon.id}">${fortsett ? 'Fortsett leksjonen' : 'Start dagens leksjon'}</a>`;
  } else if (s.type === 'ferdig-i-dag') {
    const t = Math.ceil(msTilMidnatt() / 3600000);
    dagens = `<p class="merke">Ferdig for i dag</p><h2>${vist.tittel}</h2>
      <p>Neste leksjon åpner ved midnatt, om ${t <= 1 ? 'under en time' : `rundt ${t} timer`}: <strong>${s.leksjon.tittel}</strong></p>
      <a class="hovedknapp" href="#/repetisjon">Repeter litt</a>`;
  } else {
    dagens = `<p class="merke">Alle leksjoner fullført</p><h2>Du har fullført alle ${indeks.length} leksjonene</h2>
      <p>Det er ingen flere nye leksjoner akkurat nå. En kort repetisjon hjelper deg å huske det du har lært.</p>
      <a class="hovedknapp" href="#/repetisjon">Start repetisjon</a>`;
  }

  const fremgang = Object.entries(temaer).map(([tema, navn]) => {
    const alle = indeks.filter((l) => l.tema === tema), ferdig = alle.filter(erFullfort).length;
    return `<li data-tema="${tema}"><a href="#/bibliotek/${tema}"><span>${navn}</span><span class="antall">${ferdig} av ${alle.length}</span>
      <span class="spor" aria-hidden="true">${alle.map((l) => `<i class="${erFullfort(l) ? 'fylt' : ''}"></i>`).join('')}</span></a></li>`;
  }).join('');

  ramme('#/', `
    <header class="topp">${LOGO}<div><h1>Glimt</h1><p>${dato}</p></div>
      <p class="rekke ${rad ? '' : 'null'}"><strong>${rad}</strong><span>${rad === 1 ? 'dag' : 'dager'} på rad</span></p></header>
    ${varsel()}
    <section class="dagens" data-tema="${vist.tema}" aria-label="Dagens leksjon"><div class="lerret"></div><div class="dagens-tekst">${dagens}</div></section>
    <section class="fremgang"><h2>Fremgang</h2><ul>${fremgang}</ul></section>
    ${antallFerdig ? '' : '<p class="hint">Én kort leksjon om dagen. Den neste åpner ved midnatt, og ingen blir hoppet over om du tar en pause.</p>'}`);

  try {
    const l = await hentLeksjon(vist.id);
    if (id === visning) app.querySelector('.dagens .lerret').innerHTML = bildeSvg(l.kort[0]);
  } catch { /* Siden virker uten bildet. */ }
}

// ---- Bibliotek ----
async function visBibliotek(id, filter) {
  if (!temaer[filter]) filter = null;
  const ferdige = indeks.filter(erFullfort);
  const vises = ferdige.filter((l) => !filter || l.tema === filter);
  const knapp = (f, navn) => `<a href="#/bibliotek${f ? `/${f}` : ''}" ${f ? `data-tema="${f}"` : ''} ${f === filter ? 'aria-current="true"' : ''}>${navn}</a>`;
  const datoTekst = (d) => { const [a, m, dd] = d.split('-').map(Number); return new Intl.DateTimeFormat('nb-NO', { day: 'numeric', month: 'long' }).format(new Date(a, m - 1, dd)); };
  const liste = vises.length
    ? `<ul class="bibliotek">${vises.map((l) => `<li data-tema="${l.tema}"><a href="#/leksjon/${l.id}"><span class="lerret" data-bilde="${l.id}"></span><span><span class="merke">${temaer[l.tema]}</span><strong>${l.tittel}</strong><small>Fullført ${datoTekst(lager.tilstand.fullfort[l.id])}</small></span></a></li>`).join('')}</ul>`
    : `<div class="tomt"><h2>${ferdige.length ? 'Ingen her ennå' : 'Biblioteket er tomt'}</h2><p>${ferdige.length ? `Du har ikke fullført noen leksjoner om ${temaer[filter].toLowerCase()} ennå.` : 'Leksjoner du fullfører, havner her, så du kan lese dem på nytt.'}</p><a class="hovedknapp" href="#/">Til dagens leksjon</a></div>`;
  ramme('#/bibliotek', `<header class="topp enkel"><h1>Bibliotek</h1></header>${varsel()}
    <nav class="filter" aria-label="Filtrer på tema">${knapp(null, 'Alle')}${Object.entries(temaer).map(([f, navn]) => knapp(f, navn)).join('')}</nav>
    ${liste}${ferdige.length ? '<a class="biknapp" href="#/repetisjon">Repeter med quizspørsmål</a>' : ''}`);
  for (const l of vises) {
    hentLeksjon(l.id).then((x) => { if (id === visning) app.querySelector(`[data-bilde="${l.id}"]`).innerHTML = bildeSvg(x.kort[0]).replace('role="img"', 'aria-hidden="true"'); }).catch(() => {});
  }
}

// ---- Repetisjon ----
// Feil svar kommer først, deretter det som er lengst siden sist.
async function velgSporsmal(antall) {
  const alle = (await Promise.all(indeks.filter(erFullfort).map((l) => hentLeksjon(l.id))))
    .flatMap((leksjon) => leksjon.quiz.map((sporsmal, nr) => ({ leksjon, sporsmal, nr, sist: lager.tilstand.svar[`${leksjon.id}:${nr}`] })));
  const vekt = (x) => (x.sist?.riktig ? `1${x.sist.dato}` : `0${x.sist?.dato ?? ''}`);
  return stokk(alle).sort((a, b) => vekt(a).localeCompare(vekt(b))).slice(0, antall);
}

const quizSteg = (x, merke, vedSvar = () => {}) => ({ type: 'quiz', sporsmal: x.sporsmal, merke, vedSvar: (r) => { lager.lagreSvar(x.leksjon.id, x.nr, r); vedSvar(r); } });

async function visRepetisjon(id) {
  const sp = await velgSporsmal(5);
  if (id !== visning) return;
  if (!sp.length) { ga('#/'); return; }
  let riktige = 0;
  rydd = spill(app, {
    tittel: 'repetisjon',
    steg: [
      ...sp.map((x) => quizSteg(x, `Repetisjon · ${x.leksjon.tittel}`, (r) => { riktige += r; })),
      { type: 'slutt', vis(el) {
        lager.fullforRepetisjon();
        el.innerHTML = `<p class="merke">Repetisjon ferdig</p><h1 tabindex="-1">${riktige} av ${sp.length} riktige</h1>
          <p>Spørsmål du bommet på, kommer først neste gang.</p>
          <a class="hovedknapp" href="#/">Til forsiden</a>`;
      } },
    ],
    vedLukk: () => ga('#/'),
  });
}

// ---- Leksjon ----
const KONTROLL = {
  apnet: 'Kontrollert mot kilden',
  sok: 'Ikke verifisert fullt ut: sjekket via nettsøk, men siden er ikke åpnet',
};
const SIKKERHET = { solid: 'Solid kunnskap', blandet: 'Solid kjerne, omstridte deler', omstridt: 'Omstridt forskning' };

async function visLeksjon(id, leksjonId) {
  const oppslag = indeks.find((l) => l.id === leksjonId);
  const s = dagensStatus(indeks, lager.tilstand.fullfort);
  const repris = oppslag && erFullfort(oppslag);
  const erDagens = s.type === 'klar' && s.leksjon.id === leksjonId;
  if (!oppslag || !(repris || erDagens)) { ga('#/'); return; }

  const l = await hentLeksjon(leksjonId);
  let oppvarming = null;
  if (erDagens && lager.tilstand.oppvarmet !== datoNokkel()) [oppvarming] = await velgSporsmal(1).catch(() => []);
  if (id !== visning) return;

  const foran = oppvarming ? 1 : 0;
  const steg = [
    ...(oppvarming ? [quizSteg(oppvarming, `Husker du? Fra «${oppvarming.leksjon.tittel}»`, () => lager.markerOppvarmet())] : []),
    ...l.kort.map((kort) => ({ type: 'kort', kort })),
    ...l.quiz.map((sporsmal, nr) => quizSteg({ leksjon: l, sporsmal, nr }, `Quiz · ${nr + 1} av ${l.quiz.length}`)),
    { type: 'slutt', vis(el, minner) {
      if (!repris) lager.fullforLeksjon(l.id);
      const riktige = l.quiz.filter((q, i) => q.svar[minner[foran + l.kort.length + i].valgt]?.riktig).length;
      const besvart = l.quiz.every((q, i) => minner[foran + l.kort.length + i].valgt !== undefined);
      const rad = dagerPaRad(lager.tilstand.aktiveDager);
      el.innerHTML = `<p class="merke">${repris ? 'Lest på nytt' : `Fullført · ${dager(rad)} på rad`}</p>
        <h1 tabindex="-1">${besvart ? `${riktige} av ${l.quiz.length} riktige` : 'Leksjonen er ferdig'}</h1>
        <section class="ta-med"><h2>Ta med deg dette</h2><p>${l.taMed}</p></section>
        <section class="grunnlag"><h2>${SIKKERHET[l.sikkerhet.niva]}</h2><p>${l.sikkerhet.tekst}</p></section>
        <section class="kilder"><h2>Kilder</h2><ul>${l.kilder.map((k) => `<li><a href="${k.url}" target="_blank" rel="noopener">${k.navn}</a><span class="${k.kontroll === 'apnet' ? 'sjekket' : 'usjekket'}">${KONTROLL[k.kontroll] ?? 'Ikke verifisert'}</span></li>`).join('')}</ul>${l.merknad ? `<p class="usjekket">${l.merknad}</p>` : ''}</section>
        ${varsel()}
        <a class="hovedknapp" href="#/">Til forsiden</a>`;
    } },
  ];
  const lagret = lager.tilstand.underveis;
  const start = erDagens && lagret?.id === l.id ? foran + Math.min(lagret.steg, l.kort.length) : 0;
  rydd = spill(app, {
    tittel: 'leksjonen', tema: l.tema, steg, start: foran ? 0 : start,
    vedSteg: (nr) => { if (erDagens && nr >= foran && nr < steg.length - 1) lager.husk(l.id, nr - foran); },
    vedLukk: () => ga(repris ? '#/bibliotek' : '#/'),
  });
}

// ---- Ruting ----
async function vis() {
  rydd?.(); rydd = null;
  const id = ++visning;
  vistDato = datoNokkel();
  const [, side, valg] = location.hash.split('/');
  try {
    if (side === 'leksjon') await visLeksjon(id, valg);
    else if (side === 'repetisjon') await visRepetisjon(id);
    else if (side === 'bibliotek') await visBibliotek(id, valg);
    else await visHjem(id);
    if (id === visning) scrollTo(0, 0);
  } catch (feil) {
    console.error(feil);
    if (id !== visning) return;
    ramme('', '<div class="tomt"><h2>Fikk ikke lastet innholdet</h2><p>Sjekk nettforbindelsen og prøv igjen. Fremgangen din er ikke påvirket.</p><button type="button" class="hovedknapp">Prøv igjen</button></div>');
    app.querySelector('button').addEventListener('click', () => location.reload());
  }
}

// Ny dag mens siden ligger åpen eller i bakgrunnen: oppdater, men aldri midt i en leksjon.
function sjekkNyDag() {
  if (datoNokkel() !== vistDato && !rydd) vis();
}
function ventPaMidnatt() {
  setTimeout(() => { sjekkNyDag(); ventPaMidnatt(); }, msTilMidnatt() + 500);
}

addEventListener('hashchange', vis);
addEventListener('pageshow', (e) => { if (e.persisted) { lager.les(); if (!rydd) vis(); } });
addEventListener('storage', () => { lager.les(); if (!rydd) vis(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) sjekkNyDag(); });
ventPaMidnatt();
vis();
