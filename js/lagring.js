// Fremgang i localStorage. Feiler lagringen, brukes minnet til siden lukkes.
import { datoNokkel } from './dag.js';

const NOKKEL = 'glimt.fremgang.v1';
const tom = () => ({ fullfort: {}, aktiveDager: [], svar: {}, oppvarmet: null, underveis: null });

export let tilstand = tom();
export let lagringVirker = true;

const erObjekt = (o) => o !== null && typeof o === 'object' && !Array.isArray(o);
const erDato = (s) => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s);

// Tar bare vare på det som har riktig form, så ødelagte data ikke stopper siden.
function vask(r) {
  const t = tom();
  if (!erObjekt(r)) return t;
  if (erObjekt(r.fullfort)) for (const [id, d] of Object.entries(r.fullfort)) if (erDato(d)) t.fullfort[id] = d;
  if (Array.isArray(r.aktiveDager)) t.aktiveDager = [...new Set(r.aktiveDager.filter(erDato))];
  if (erObjekt(r.svar)) for (const [k, s] of Object.entries(r.svar)) if (erObjekt(s) && erDato(s.dato)) t.svar[k] = { dato: s.dato, riktig: s.riktig === true };
  if (erDato(r.oppvarmet)) t.oppvarmet = r.oppvarmet;
  if (erObjekt(r.underveis) && typeof r.underveis.id === 'string' && Number.isInteger(r.underveis.steg)) t.underveis = { id: r.underveis.id, steg: r.underveis.steg };
  return t;
}

export function les() {
  if (!lagringVirker) return;
  let tekst;
  try { tekst = localStorage.getItem(NOKKEL); } catch { lagringVirker = false; return; }
  try { tilstand = vask(JSON.parse(tekst)); } catch { tilstand = tom(); }
}

function skriv() {
  if (!lagringVirker) return;
  try { localStorage.setItem(NOKKEL, JSON.stringify(tilstand)); } catch { lagringVirker = false; }
}

export function husk(id, steg) {
  tilstand.underveis = { id, steg };
  skriv();
}

function markerAktiv() {
  const d = datoNokkel();
  if (!tilstand.aktiveDager.includes(d)) tilstand.aktiveDager.push(d);
}

export function fullforLeksjon(id) {
  if (!tilstand.fullfort[id]) {
    tilstand.fullfort[id] = datoNokkel();
    markerAktiv();
  }
  if (tilstand.underveis?.id === id) tilstand.underveis = null;
  skriv();
}

export function fullforRepetisjon() { markerAktiv(); skriv(); }

export function lagreSvar(leksjonId, nr, riktig) {
  tilstand.svar[`${leksjonId}:${nr}`] = { dato: datoNokkel(), riktig };
  skriv();
}

export function markerOppvarmet() { tilstand.oppvarmet = datoNokkel(); skriv(); }

les();
