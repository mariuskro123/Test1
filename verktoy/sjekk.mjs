// Kvalitetssjekk av leksjonene. Kjør: node verktoy/sjekk.mjs
// Dette er ikke et byggesteg. Siden virker uten å kjøre det.
import { readdirSync } from 'node:fs';
import { indeks, temaer } from '../lessons/index.js';
import { dagensStatus, dagerPaRad, datoNokkel, msTilMidnatt } from '../js/dag.js';

const feil = [];
const krev = (ok, tekst) => { if (!ok) feil.push(tekst); };
const ord = (s) => s.replace(/[–«»:]/g, ' ').split(/\s+/).filter(Boolean).length;

krev(new Set(indeks.map((l) => l.id)).size === indeks.length, 'Indeksen har samme id flere ganger');
const filer = readdirSync(new URL('../lessons/', import.meta.url)).filter((f) => f.endsWith('.js') && f !== 'index.js').map((f) => f.slice(0, -3));
filer.filter((f) => !indeks.some((l) => l.id === f)).forEach((f) => feil.push(`${f}.js mangler i indeksen`));

for (const [i, l] of indeks.entries()) {
  const si = (s) => `${l.id}: ${s}`;
  krev(temaer[l.tema], si('ukjent tema'));
  krev(i === 0 || indeks[i - 1].tema !== l.tema, si('samme tema som leksjonen før'));
  let d;
  try { d = (await import(`../lessons/${l.id}.js`)).default; } catch (e) { feil.push(si(`kan ikke lastes: ${e.message}`)); continue; }
  krev(d.kort.length >= 6 && d.kort.length <= 8, si(`har ${d.kort.length} kort, skal ha 6–8`));
  krev(d.kort.some((k) => k.interaktiv), si('mangler interaktivt kort'));
  krev(new Set(d.kort.map((k) => k.bilde)).size === d.kort.length, si('samme illustrasjon brukes flere ganger'));
  d.kort.forEach((k, j) => {
    const antall = ord(`${k.tittel} ${k.tekst}`);
    krev(antall <= 40, si(`kort ${j + 1} har ${antall} ord med tittel, maks 40`));
    krev(k.alt && k.bilde, si(`kort ${j + 1} mangler bilde eller alt-tekst`));
    krev(!/undefined|NaN/.test(k.bilde), si(`kort ${j + 1} har feil i illustrasjonen`));
    krev(!/\p{Extended_Pictographic}/u.test(`${k.tittel}${k.tekst}${k.bilde}`), si(`kort ${j + 1} har emoji`));
  });
  krev(d.quiz.length >= 2 && d.quiz.length <= 3, si('skal ha 2–3 quizspørsmål'));
  d.quiz.forEach((q, j) => {
    krev(q.svar.filter((s) => s.riktig).length === 1, si(`spørsmål ${j + 1} skal ha ett riktig svar`));
    krev(q.svar.every((s) => s.tekst && s.hvorfor), si(`spørsmål ${j + 1} mangler forklaring på et svar`));
  });
  krev(d.taMed, si('mangler taMed'));
  krev(['solid', 'blandet', 'omstridt'].includes(d.sikkerhet?.niva) && d.sikkerhet.tekst, si('mangler sikkerhet'));
  krev(d.kilder.length >= 1 && d.kilder.length <= 2, si('skal ha 1–2 kilder'));
  d.kilder.forEach((k) => krev(k.navn && k.url.startsWith('https://') && [undefined, 'sok', 'apnet'].includes(k.kontroll), si('ugyldig kilde')));
}

// Dagslogikk
const er = (a, b, s) => krev(JSON.stringify(a) === JSON.stringify(b), `dag: ${s} (fikk ${JSON.stringify(a)})`);
const status = (f, d) => { const s = dagensStatus(indeks, f, d); return [s.type, s.leksjon?.id ?? null]; };
const [a, b] = indeks.map((l) => l.id);
er(status({}, '2026-03-01'), ['klar', a], 'tom lagring gir første leksjon');
er(status({ [a]: '2026-03-01' }, '2026-03-01'), ['ferdig-i-dag', b], 'neste er låst samme dag');
er(status({ [a]: '2026-03-01' }, '2026-03-02'), ['klar', b], 'neste åpner dagen etter');
er(status({ [a]: '2026-03-01' }, '2026-03-20'), ['klar', b], 'pause hopper ikke over leksjoner');
er(status({ [a]: '2026-03-02' }, '2026-03-01'), ['ferdig-i-dag', b], 'reise vestover låser ikke opp for tidlig');
er(status({ [a]: '2036-03-02' }, '2026-03-01'), ['klar', b], 'feil klokke låser ikke siden');
er(status(Object.fromEntries(indeks.map((l) => [l.id, '2026-03-01'])), '2026-03-01'), ['alle-ferdig', null], 'alle fullført');
er(dagerPaRad(['2026-03-28', '2026-03-29', '2026-03-30'], '2026-03-31'), 3, 'rekke over sommertid');
er(dagerPaRad(['2026-02-28', '2026-03-01'], '2026-03-01'), 2, 'rekke over månedsskifte');
er(dagerPaRad(['2026-03-01'], '2026-03-03'), 0, 'rekken brytes');
er(datoNokkel(new Date(2026, 0, 5, 0, 1)), '2026-01-05', 'lokal dato');
er(msTilMidnatt(new Date(2026, 0, 5, 23, 59)), 60000, 'tid til midnatt');

if (feil.length) { console.error(feil.map((f) => `✗ ${f}`).join('\n')); process.exit(1); }
console.log(`Alt i orden: ${indeks.length} leksjoner og dagslogikken er sjekket.`);
