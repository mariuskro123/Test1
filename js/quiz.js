// Ett quizspørsmål. Etter svaret vises en forklaring på hvert alternativ.
export function stokk(liste) {
  const a = [...liste];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export function visSporsmal(rot, { sporsmal, merke, minne, vedSvar }) {
  minne.rekkefolge ??= stokk(sporsmal.svar.map((_, i) => i));
  rot.className = 'quiz';
  rot.innerHTML = `<p class="merke">${merke}</p><h1 tabindex="-1">${sporsmal.sporsmal}</h1><div class="svarliste"></div><p class="dom" role="status"></p>`;
  const liste = rot.querySelector('.svarliste'), dom = rot.querySelector('.dom');

  const vis = () => {
    liste.querySelectorAll('button').forEach((b) => {
      const s = sporsmal.svar[b.dataset.nr], valgt = Number(b.dataset.nr) === minne.valgt;
      b.setAttribute('aria-disabled', 'true');
      b.classList.toggle('riktig', !!s.riktig);
      b.classList.toggle('feil', valgt && !s.riktig);
      b.classList.toggle('uvalgt', !valgt && !s.riktig);
      const status = s.riktig ? 'Riktig svar' : valgt ? 'Ditt svar, ikke riktig' : 'Ikke riktig';
      b.innerHTML = `<span class="svar-tekst">${s.tekst}</span><span class="svar-status">${status}</span><span class="svar-hvorfor">${s.hvorfor}</span>`;
    });
    dom.textContent = sporsmal.svar[minne.valgt].riktig ? 'Det stemmer.' : 'Ikke helt. Se hvorfor over.';
  };

  for (const nr of minne.rekkefolge) {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.nr = nr;
    b.innerHTML = `<span class="svar-tekst">${sporsmal.svar[nr].tekst}</span>`;
    b.addEventListener('click', () => {
      if (minne.valgt !== undefined) return;
      minne.valgt = nr;
      vis();
      vedSvar(!!sporsmal.svar[nr].riktig);
    });
    liste.append(b);
  }
  if (minne.valgt !== undefined) vis();
}
