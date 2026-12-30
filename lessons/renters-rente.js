import { t, n, pil, boks, glider, utfall, kr, tall } from '../js/tegn.js';

const vekst = [100, 110, 121, 133, 146];
// Kurve for 1000 kr over 40 år. Skala: 40 år = 270 px, taket følger høyeste verdi.
function kurver(rente, ar, tak) {
  const x = (a) => 40 + a * 6.75, y = (v) => 222 - (v / tak) * 190;
  let med = '', uten = '';
  for (let a = 0; a <= ar; a++) {
    med += `${a ? 'L' : 'M'}${x(a).toFixed(1)} ${y(1000 * (1 + rente / 100) ** a).toFixed(1)}`;
    uten += `${a ? 'L' : 'M'}${x(a).toFixed(1)} ${y(1000 * (1 + rente / 100 * a)).toFixed(1)}`;
  }
  return { med, uten, x: x(ar), y: y(1000 * (1 + rente / 100) ** ar), yu: y(1000 * (1 + rente / 100 * ar)) };
}
const k30 = kurver(10, 30, 18000);
const akser = `<path class="s-blekk" stroke-width="2.5" d="M40 24v198h280"/>`;

export default {
  taMed: 'Finn renten på én konto eller ett lån du har. Del 72 på rentetallet. Da ser du omtrent hvor mange år det tar før beløpet dobles.',
  sikkerhet: { niva: 'solid', tekst: 'Dette er ren matematikk. Eksemplene bruker fast rente uten skatt, gebyrer og prisvekst. Slik er det sjelden i virkeligheten. 72-regelen er en tilnærming som passer best for renter rundt 6 til 10 prosent.' },
  kilder: [
    { navn: 'Matematikk.org: Rentesrente', url: 'https://www.matematikk.org/oss.html?tid=88997', kontroll: 'sok' },
    { navn: 'Store norske leksikon: Rente', url: 'https://snl.no/rente', kontroll: 'sok' },
  ],
  merknad: 'Ikke verifisert fullt ut: 72-regelen er kontrollregnet og funnet i nettsøk, men står ikke nødvendigvis i kildene over.',
  kort: [
    {
      tittel: 'Rente av renten',
      tekst: 'Du setter 1000 kroner på en tenkt konto med 10 prosent rente. Første år får du 100 kroner. Neste år regnes renten av 1100, og du får 110.',
      alt: 'Tre søyler. Start 1000, etter ett år 1100 og etter to år 1210. Den siste biten er rente av renten.',
      bilde: `${[0, 1, 2].map((i) => boks(38 + i * 98, 118, 68, 100, 'f-tema', 0)).join('')}
        <g class="voks" ${n(1)}>${boks(136, 88, 68, 30, 'f-mellom', 0)}</g><g class="voks" ${n(2)}>${boks(234, 88, 68, 30, 'f-mellom', 0)}</g>
        <g class="voks" ${n(3)}>${boks(234, 58, 68, 30, 'f-mellom', 0)}</g><g class="voks" ${n(4)}>${boks(234, 46, 68, 12, 'f-glimt', 0)}</g>
        ${t(72, 174, '1000', 'midt paa-tema')}${t(170, 174, '1000', 'midt paa-tema')}${t(268, 174, '1000', 'midt paa-tema')}
        ${t(170, 108, '+100', 'midt')}${t(268, 108, '+100', 'midt')}${t(268, 78, '+100', 'midt')}
        <g class="inn" ${n(5)}>${t(222, 40, 'rente av renten: +10', 'midt')}</g>
        ${t(72, 242, 'start', 'midt')}${t(170, 242, '1 år', 'midt')}${t(268, 242, '2 år', 'midt')}`,
    },
    {
      tittel: 'Samme rente, større tillegg',
      tekst: 'Renten står stille på 10 prosent. Likevel blir tillegget større hvert år, fordi den regnes av et stadig større beløp.',
      alt: 'Fem søyler viser årets rente i kroner: 100, 110, 121, 133 og 146.',
      bilde: `<path class="s-blekk" stroke-width="2.5" d="M24 214h292"/>
        ${vekst.map((v, i) => `<g class="voks" ${n(i)}>${boks(34 + i * 56, 214 - v * 1.1, 44, 110, 'f-tema', 0)}${v > 100 ? boks(34 + i * 56, 214 - v * 1.1, 44, (v - 100) * 1.1, 'f-glimt', 0) : ''}${v > 100 ? boks(34 + i * 56, 104, 44, 110, 'f-tema', 0) : ''}</g><g class="inn" ${n(i + 0.6)}>${t(56 + i * 56, 206 - v * 1.1, `+${v}`, 'midt')}</g>${t(56 + i * 56, 236, `år ${i + 1}`, 'midt liten')}`).join('')}
        ${t(24, 26, 'Årets rente i kroner', 'dempet')}`,
    },
    {
      tittel: 'Rett linje eller kurve',
      tekst: 'Tar du ut renten hvert år, sitter du med 4000 kroner etter 30 år. Lar du den stå, blir det 17 449 kroner.',
      alt: 'To linjer over 30 år. Uten rente av renten blir det en rett linje til 4000. Med rente av renten bøyer kurven opp til 17 449.',
      bilde: `${akser}<path class="s-dempet tegnes" pathLength="1" stroke-width="5" d="${k30.uten}"/><path class="s-tema tegnes" pathLength="1" stroke-width="7" d="${k30.med}"/>
        <g class="inn" ${n(5)}><circle cx="${k30.x}" cy="${k30.y}" r="9" class="f-glimt"/>${t(k30.x - 16, k30.y + 6, '17 449', 'middels slutten')}${t(k30.x + 10, k30.yu + 5, '4000', 'middels')}</g>
        ${t(150, 146, 'renten står', 'slutten tema')}${t(150, 246, '30 år', 'midt liten')}${t(252, 214, 'renten tas ut', 'slutten liten dempet')}`,
    },
    {
      tittel: 'Tiden gjør mest',
      tekst: 'Prøv selv med 1000 kroner. Kurven er nesten rett de første årene. Effekten viser seg først når renten får stå lenge.',
      alt: 'En graf som endrer seg med glidebryterne for år og rente. Den viser vekst med og uten rente av renten.',
      bilde: `${akser}<path data-uten class="s-dempet" stroke-width="4"/><path data-med class="s-tema" stroke-width="7"/><circle data-p r="9" class="f-glimt"/><text data-v class="t middels"></text>
        ${t(180, 246, 'antall år', 'midt liten')}<path class="s-tema" stroke-width="6" d="M52 34h18"/>${t(78, 39, 'renten står', 'liten')}<path class="s-dempet" stroke-width="4" d="M52 56h18"/>${t(78, 61, 'renten tas ut', 'liten')}`,
      interaktiv({ flate, styring }) {
        const q = (s) => flate.querySelector(s);
        let ar = 10, r = 5, si;
        const tegn = () => {
          const slutt = 1000 * (1 + r / 100) ** ar;
          const k = kurver(r, ar, Math.max(3000, slutt * 1.05));
          q('[data-uten]').setAttribute('d', k.uten); q('[data-med]').setAttribute('d', k.med);
          q('[data-p]').setAttribute('cx', k.x); q('[data-p]').setAttribute('cy', k.y);
          const v = q('[data-v]'), hoyre = k.x < 200;
          v.textContent = kr(slutt); v.setAttribute('x', k.x + (hoyre ? 14 : -16)); v.setAttribute('y', Math.max(92, k.y + (hoyre ? -8 : 6)));
          v.style.textAnchor = hoyre ? 'start' : 'end';
          si?.(`${kr(slutt - 1000 * (1 + r / 100 * ar))} av dette er rente av renten.`);
        };
        glider(styring, { etikett: 'Tid', min: 1, max: 40, verdi: ar, vis: (v) => `${v} år`, ved: (v) => { ar = v; tegn(); } });
        glider(styring, { etikett: 'Rente', min: 1, max: 10, verdi: r, vis: (v) => `${v} %`, ved: (v) => { r = v; tegn(); } });
        si = utfall(styring); tegn();
      },
    },
    {
      tittel: 'Del 72 på renten',
      tekst: 'Da får du omtrent antall år før beløpet dobles. Ved 6 prosent tar det rundt 12 år. Hver ny dobling starter fra et større beløp.',
      alt: 'Fire bunker som dobles hvert tolvte år: 1000, 2000, 4000 og 8000 kroner.',
      bilde: `<g class="inn">${t(170, 30, '72 : 6 % = 12 år', 'middels midt')}</g>
        ${[1, 2, 4, 8].map((v, i) => `<g class="voks" ${n(i * 1.5)}>${boks(28 + i * 78, 214 - v * 18, 50, v * 18, i === 3 ? 'f-glimt' : 'f-tema', 0)}</g>${t(53 + i * 78, 206 - v * 18, String(v * 1000), 'midt')}${t(53 + i * 78, 238, i ? `${i * 12} år` : 'start', 'midt liten')}`).join('')}
        <path class="s-blekk" stroke-width="2.5" d="M18 214h304"/>`,
    },
    {
      tittel: 'Gjeld vokser på samme måte',
      tekst: 'Mekanismen bryr seg ikke om hvem som eier pengene. Ubetalt gjeld med 20 prosent rente er doblet etter knapt fire år.',
      alt: 'Fem søyler under en strek viser gjeld som vokser fra 10 000 til 20 736 kroner på fire år.',
      bilde: `<path class="s-blekk" stroke-width="3" d="M18 40h304"/>${t(18, 28, 'Gjeld, ingen nedbetaling', 'dempet')}
        ${[0, 1, 2, 3, 4].map((i) => { const v = 10000 * 1.2 ** i, h = v / 125; return `<g class="inn" ${n(i)}>${boks(26 + i * 60, 40, 48, 80, 'f-dempet', 0)}${i ? boks(26 + i * 60, 120, 48, h - 80, 'f-glimt', 0) : ''}${t(50 + i * 60, 40 + h + 20, tall(v), 'midt liten')}</g>`; }).join('')}
        ${[0, 1, 2, 3, 4].map((i) => t(50 + i * 60, 62, i ? `år ${i}` : 'start', 'midt liten paa-tema')).join('')}`,
    },
    {
      tittel: 'Virkeligheten tar noen biter',
      tekst: 'Eksemplene er forenklet. Renten endrer seg, skatt og gebyrer trekker fra, og prisvekst gjør hver krone mindre verdt. Prinsippet gjelder fortsatt.',
      alt: 'En søyle for renten på papiret mister biter til gebyrer, skatt og prisvekst. En mindre del blir igjen.',
      bilde: `${boks(20, 40, 300, 44, 'f-tema', 8)}${t(170, 68, 'rente på papiret', 'midt paa-tema')}
        ${boks(20, 140, 96, 44, 'f-glimt', 8)}${t(68, 167, 'igjen', 'midt paa-glimt')}
        ${[['prisvekst', 124, 78], ['skatt', 210, 52], ['gebyr', 270, 50]].map(([s, x, w], i) => `<g class="inn" ${n(3 - i)}>${boks(x, 140 + i * 12, w, 44, 'f-mellom', 8)}${t(x + w / 2, 167 + i * 12, s, 'midt liten')}</g>`).join('')}
        ${pil(68, 92, 68, 132, 'c-blekk', 1)}${t(170, 238, 'Størrelsene er bare en skisse', 'midt liten dempet')}`,
    },
    {
      merke: 'Prøv i dag',
      tittel: 'Finn din egen doblingstid',
      tekst: 'Finn renten på én konto eller ett lån du har. Del 72 på tallet. Da ser du omtrent hvor mange år en dobling tar.',
      alt: 'Tre regnestykker: 72 delt på 2 er 36 år, 72 delt på 4 er 18 år og 72 delt på 12 er 6 år.',
      bilde: [[2, 36], [4, 18], [12, 6]].map(([r, a], i) => `<g class="inn" ${n(i)}>${t(20, 62 + i * 74, `72 : ${r} %`, 'middels')}<g class="voks-x" ${n(i + 1)}>${boks(116, 38 + i * 74, a * 3.7, 36, 'f-tema', 6)}</g>${t(116 + a * 3.7 + 10, 62 + i * 74, `${a} år`, 'middels')}</g>`).join('') + `${t(20, 250, 'Lav rente gir lang doblingstid', 'dempet liten')}`,
    },
  ],
  quiz: [
    { sporsmal: 'Hvorfor øker tillegget når rentesatsen er den samme?', svar: [
      { tekst: 'Renten regnes av et større beløp hvert år', riktig: true, hvorfor: 'Tidligere rente er lagt til, og gir selv ny rente.' },
      { tekst: 'Banken øker satsen litt hvert år', hvorfor: 'I eksemplet er satsen fast. Det er beløpet som vokser.' },
      { tekst: 'Prisene i samfunnet stiger', hvorfor: 'Prisvekst endrer hva pengene er verdt, ikke hvordan renten regnes ut.' },
    ] },
    { sporsmal: 'Omtrent hvor lang tid tar en dobling ved 8 prosent rente?', svar: [
      { tekst: '9 år', riktig: true, hvorfor: '72 delt på 8 er 9. Nøyaktig svar er også svært nær 9 år.' },
      { tekst: '12,5 år', hvorfor: 'Det er 100 delt på 8, altså uten rente av renten.' },
      { tekst: '50 år', hvorfor: 'Så lang tid ville det tatt med under 1,5 prosent rente.' },
    ] },
    { sporsmal: 'Når merkes rente av renten mest?', svar: [
      { tekst: 'Etter mange år', riktig: true, hvorfor: 'Kurven er nesten rett i starten og blir brattere med tiden.' },
      { tekst: 'Det første året', hvorfor: 'Da finnes det ingen gammel rente å regne ny rente av.' },
      { tekst: 'Bare når du sparer', hvorfor: 'Gjeld som ikke betales ned, vokser på nøyaktig samme måte.' },
    ] },
  ],
};
