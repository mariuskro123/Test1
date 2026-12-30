import { t, n, pil, boks, person, valg, utfall } from '../js/tegn.js';

const rute = (x, y, a, b, kl, i, tekstKl = '') => `<g class="inn" ${n(i)}>${boks(x, y, 124, 72, kl, 12)}${t(x + 62, y + 31, a, `midt ${tekstKl}`)}${t(x + 62, y + 52, b, `midt ${tekstKl}`)}</g>`;
const TESTER = {
  a: ['8 – 10 – 12', true, 'Passer. Men den passer med både «øk med to» og mange andre regler.'],
  b: ['20 – 22 – 24', true, 'Passer igjen. Du er kanskje sikrere, men har ikke lært noe nytt.'],
  c: ['1 – 2 – 3', true, 'Passer! Da kan regelen verken være partall eller «øk med to».'],
  d: ['6 – 4 – 2', false, 'Passer ikke. Et nei forteller deg at rekkefølgen betyr noe.'],
};

export default {
  taMed: 'Velg én ting du er ganske sikker på. Spør: «Hva ville jeg sett hvis jeg tok feil?» Let etter akkurat det i dag.',
  sikkerhet: { niva: 'blandet', tekst: 'At mange starter med å teste det de allerede tror, er et veletablert funn. Forskere er mer uenige om hvorfor, og om når det bør kalles en feil. Kaffeeksemplet er en illustrasjon, ikke et forskningsresultat.' },
  kilder: [
    { navn: 'Wason (1960): On the failure to eliminate hypotheses in a conceptual task', url: 'https://bear.warrington.ufl.edu/brenner/mar7588/Papers/wason-qjep1960.pdf', kontroll: 'sok' },
    { navn: 'Klayman og Ha (1987): Confirmation, disconfirmation, and information in hypothesis testing', url: 'https://pages.ucsd.edu/~mckenzie/KlaymanHaPsychReview1987.pdf', kontroll: 'sok' },
  ],
  kort: [
    {
      tittel: 'Finn den skjulte regelen',
      tekst: 'Rekken 2, 4, 6 følger en regel. Test andre rekker. Hvilken lærer deg mest om regelen?',
      alt: 'Tallene 2, 4 og 6 på tre brikker. Under vises rekken du tester, og om den passer regelen.',
      bilde: `${[2, 4, 6].map((v, i) => `<g class="inn" ${n(i)}>${boks(62 + i * 76, 30, 64, 64, 'f-tema', 14)}${t(94 + i * 76, 71, v, 'stor midt paa-tema')}</g>`).join('')}
        ${t(170, 122, 'passer regelen', 'midt dempet')}
        <rect data-r x="50" y="146" width="240" height="84" rx="16" class="f-flate"/><text data-a x="170" y="183" class="t middels midt">Din test</text><text data-b x="170" y="211" class="t midt dempet">velg en rekke under</text>`,
      interaktiv({ flate, styring }) {
        const q = (s) => flate.querySelector(s);
        const ut = {};
        valg(styring, { etikett: 'Velg en rekke å teste', par: true, valg: Object.entries(TESTER).map(([verdi, [tekst]]) => ({ tekst, verdi })), ved: (v) => {
          const [tekst, passer, svar] = TESTER[v];
          q('[data-r]').setAttribute('class', passer ? 'f-glimt' : 'f-blekk');
          q('[data-a]').textContent = tekst; q('[data-b]').textContent = passer ? 'ja, passer regelen' : 'nei, passer ikke';
          q('[data-a]').style.fill = q('[data-b]').style.fill = passer ? 'var(--paa-glimt)' : 'var(--bunn)';
          ut.si(svar);
        } });
        ut.si = utfall(styring);
      },
    },
    {
      tittel: 'Regelen var enklere enn du tror',
      tekst: 'Regelen er: tre tall i stigende rekkefølge. Mange gjetter noe smalere, som «øk med to», og tester bare rekker som passer med gjetningen.',
      alt: 'En liten sirkel merket øk med to ligger inne i en mye større sirkel merket stigende tall.',
      bilde: `<g class="inn" ${n(2)}><ellipse cx="170" cy="130" rx="158" ry="118" class="f-mellom"/>${t(170, 46, 'Regelen: stigende tall', 'midt')}${t(66, 116, '1–2–3', 'midt')}${t(274, 116, '5–9–40', 'midt')}${t(170, 226, '3–70–71', 'midt')}</g>
        <g class="inn"><circle cx="170" cy="134" r="66" class="f-tema"/>${t(170, 116, 'Gjetningen:', 'midt paa-tema')}${t(170, 136, 'øk med to', 'midt paa-tema')}${t(170, 164, '2–4–6', 'midt paa-tema')}</g>`,
    },
    {
      tittel: 'Et ja kan være tomt',
      tekst: 'Et ja til 8, 10, 12 passer med begge reglene. Det skiller dem ikke. Rekken 1, 2, 3 passer bare med den ene, og avslører gjetningen.',
      alt: 'En tabell med to tester og to regler. Den første testen gir ja på begge. Den andre gir ulikt svar.',
      bilde: `${t(170, 32, 'øk med to', 'midt')}${t(278, 32, 'stigende', 'midt')}
        ${t(16, 90, '8–10–12', 'middels')}${t(16, 190, '1–2–3', 'middels')}
        ${[[122, 54, 'ja', 'f-mellom', 0, ''], [230, 54, 'ja', 'f-mellom', 0, ''], [122, 154, 'nei', 'f-blekk', 2, 'style="fill:var(--bunn)"'], [230, 154, 'ja', 'f-glimt', 2, 'style="fill:var(--paa-glimt)"']].map(([x, y, s, kl, i, st]) => `<g class="inn" ${n(i)}>${boks(x, y, 96, 58, kl, 12)}${t(x + 48, y + 36, s, 'middels midt', st)}</g>`).join('')}
        <g class="inn" ${n(1)}>${t(224, 134, 'likt svar: ingen ny kunnskap', 'midt liten')}</g><g class="inn" ${n(3)}>${t(224, 234, 'ulikt svar: her lærer du noe', 'midt liten')}</g>`,
    },
    {
      tittel: 'De fleste bommet først',
      tekst: 'Psykologen Peter Wason ga denne oppgaven til 29 personer i 1960. Bare 6 fant regelen uten å foreslå en feil regel først.',
      alt: '29 små figurer. Seks er framhevet i gult.',
      bilde: `${Array.from({ length: 29 }, (_, i) => { const r = Math.floor(i / 8), k = i % 8; return `<g class="inn" ${n(i < 6 ? 2 : r * 0.4)}>${person(37 + k * 38, 56 + r * 52, i < 6 ? 'f-glimt' : 'f-mellom', 0.9)}</g>`; }).join('')}
        <g class="inn" ${n(3)}>${t(170, 244, '6 av 29 på første forsøk', 'middels midt')}</g>`,
    },
    {
      tittel: 'Treff huskes, resten forsvinner',
      tekst: 'Tror du at kaffe gir deg hodepine? Da merker du lett dagene det stemte. For å vite det må du også telle de tre andre rutene.',
      alt: 'Fire ruter: kaffe med og uten hodepine, og uten kaffe med og uten hodepine. Bare den første er framhevet.',
      bilde: `${t(134, 26, 'vondt i hodet', 'midt liten')}${t(268, 26, 'ikke vondt', 'midt liten')}
        <text class="t liten midt" transform="translate(48 80) rotate(-90)">kaffe</text><text class="t liten midt" transform="translate(48 176) rotate(-90)">ikke kaffe</text>
        ${rute(72, 40, 'Dette', 'husker du', 'f-glimt', 0, 'paa-glimt')}${rute(206, 40, 'Glemmes', 'lett', 'f-mellom', 2)}${rute(72, 136, 'Glemmes', 'lett', 'f-mellom', 2)}${rute(206, 136, 'Glemmes', 'lett', 'f-mellom', 2)}
        <g class="inn" ${n(3)}>${t(201, 240, 'Alle fire trengs for å sammenligne', 'midt liten')}</g>`,
    },
    {
      merke: 'Hvor sikkert er det?',
      tittel: 'Ikke alltid dumt',
      tekst: 'Å lete etter det du venter å finne, er ofte en effektiv strategi, viste Klayman og Ha i 1987. Den svikter særlig når gjetningen din er for smal.',
      alt: 'To tegninger. Når gjetningen bare delvis overlapper regelen, kan testen gi et nei. Når gjetningen ligger helt inni regelen, får du bare ja.',
      bilde: `<circle cx="112" cy="112" r="48" class="f-mellom"/><circle cx="64" cy="112" r="42" class="f-tema" opacity=".85"/><circle cx="252" cy="112" r="68" class="f-mellom"/><circle cx="252" cy="118" r="34" class="f-tema"/>
        <g class="inn" ${n(1)}><circle cx="44" cy="112" r="9" class="f-glimt"/>${t(84, 208, 'Testen kan', 'midt')}${t(84, 227, 'gi et nei', 'midt')}</g>
        <g class="inn" ${n(2)}>${[[240, 106], [264, 110], [250, 132]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" class="f-glimt"/>`).join('')}${t(252, 208, 'Testen gir', 'midt')}${t(252, 227, 'bare ja', 'midt')}</g>
        <circle cx="24" cy="22" r="8" class="f-tema"/>${t(38, 27, 'gjetning', 'liten')}<circle cx="122" cy="22" r="8" class="f-mellom"/>${t(136, 27, 'regel', 'liten')}<circle cx="202" cy="22" r="8" class="f-glimt"/>${t(216, 27, 'test', 'liten')}`,
    },
    {
      merke: 'Prøv i dag',
      tittel: 'Let etter et nei',
      tekst: 'Velg én ting du er ganske sikker på. Spør: «Hva ville jeg sett hvis jeg tok feil?» Let etter akkurat det i dag.',
      alt: 'Mange like prikker. Et forstørrelsesglass er flyttet bort fra dem og over den ene prikken som er annerledes.',
      bilde: `${Array.from({ length: 24 }, (_, i) => { const k = i % 6, r = Math.floor(i / 6); return i === 16 ? '' : `<circle cx="${52 + k * 46}" cy="${44 + r * 54}" r="13" class="f-mellom"/>`; }).join('')}
        <rect x="224" y="140" width="24" height="24" rx="3" class="f-glimt"/>
        <g class="inn" ${n(2)}><circle cx="236" cy="152" r="35" class="s-blekk" stroke-width="7"/><path class="s-blekk" stroke-width="12" d="M263 179l34 38"/></g>`,
    },
  ],
  quiz: [
    { sporsmal: 'Du tror regelen er «partall». Hvilken test lærer deg mest?', svar: [
      { tekst: '3 – 5 – 7', riktig: true, hvorfor: 'Får du ja her, vet du at gjetningen var feil. Testen kan avsløre deg.' },
      { tekst: '10 – 12 – 14', hvorfor: 'Et ja passer med gjetningen, men også med mange andre regler.' },
      { tekst: '2 – 4 – 8', hvorfor: 'Den tester om du må øke med to, men ikke om tallene må være partall.' },
    ] },
    { sporsmal: 'Hva er bekreftelsesfellen?', svar: [
      { tekst: 'Vi leter mest etter det som støtter det vi tror', riktig: true, hvorfor: 'Da kan en feil oppfatning overleve lenge uten å bli prøvd.' },
      { tekst: 'Vi tror alltid på det andre sier', hvorfor: 'Fellen handler om egne antakelser, ikke om å stole på andre.' },
      { tekst: 'Vi ombestemmer oss for lett', hvorfor: 'Det er heller motsatt: Vi holder fast ved det vi allerede tror.' },
    ] },
    { sporsmal: 'Hva er omstridt i forskningen?', svar: [
      { tekst: 'Når strategien bør kalles en feil', riktig: true, hvorfor: 'Å teste det du venter, fungerer ofte bra. Det svikter i noen situasjoner.' },
      { tekst: 'Om noen i det hele tatt bommet på talloppgaven', hvorfor: 'Det er godt dokumentert. Bare 6 av 29 traff på første forsøk i 1960.' },
      { tekst: 'Om 2, 4, 6 er stigende tall', hvorfor: 'Det er ikke omstridt. Rekken stiger.' },
    ] },
  ],
};
