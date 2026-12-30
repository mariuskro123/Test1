// Dagslogikk. Alt regnes i lokal tid, aldri UTC. Datoer lagres som "ÅÅÅÅ-MM-DD".

export function datoNokkel(d = new Date()) {
  const to = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${to(d.getMonth() + 1)}-${to(d.getDate())}`;
}

// Løpenummer for en kalenderdag. Date.UTC brukes bare til å telle dager,
// slik at overgang til sommertid ikke gir feil.
function dagNr(nokkel) {
  const [a, m, d] = nokkel.split('-').map(Number);
  return Math.round(Date.UTC(a, m - 1, d) / 86400000);
}

export const dagerMellom = (fra, til) => dagNr(til) - dagNr(fra);

export function msTilMidnatt(na = new Date()) {
  return new Date(na.getFullYear(), na.getMonth(), na.getDate() + 1) - na;
}

// Dager på rad. Rekken lever til midnatt dagen etter siste aktive dag.
export function dagerPaRad(aktiveDager, idag = datoNokkel()) {
  const dager = new Set(aktiveDager.map(dagNr));
  let d = dagNr(idag);
  if (!dager.has(d)) d -= 1;
  let antall = 0;
  while (dager.has(d)) { antall += 1; d -= 1; }
  return antall;
}

// Status for i dag: { type: 'klar' | 'ferdig-i-dag' | 'alle-ferdig', leksjon }
export function dagensStatus(indeks, fullfort, idag = datoNokkel()) {
  const neste = indeks.find((l) => !fullfort[l.id]);
  if (!neste) return { type: 'alle-ferdig', leksjon: null };
  // Én dag fram i tid regnes også som "i dag": det skjer når man reiser vestover.
  // Datoer lenger fram skyldes feil klokke, og skal ikke låse siden.
  const last = Object.values(fullfort).some((dato) => {
    const fram = dagerMellom(idag, dato);
    return fram === 0 || fram === 1;
  });
  return { type: last ? 'ferdig-i-dag' : 'klar', leksjon: neste };
}
