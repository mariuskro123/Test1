import { t, n, pil, boks, glider, valg, utfall, tall } from '../js/tegn.js';

const jord = (x, y, r = 14) => `<circle cx="${x}" cy="${y}" r="${r}" class="f-tema"/>`;
const ANS = { 2024: [true, 'Delelig med 4 og ikke et hundreår: skuddår.'], 1900: [false, 'Delelig med 100, men ikke med 400: ikke skuddår.'], 2000: [true, 'Delelig med 400: skuddår likevel.'], 2100: [false, 'Delelig med 100, men ikke med 400: ikke skuddår.'] };

export default {
  taMed: 'Test fødselsåret ditt. Går det opp i 4? Da er det skuddår, med mindre det er et hundreår som ikke går opp i 400. Neste unntak er 2100.',
  sikkerhet: { niva: 'solid', tekst: 'Årets lengde er målt svært nøyaktig, og kalenderregelen er fastsatt. Tallene her er rundet av. Tegningene av jordens bane er ikke i riktig skala.' },
  kilder: [
    { navn: 'U.S. Naval Observatory: Leap Years', url: 'https://aa.usno.navy.mil/faq/leap_years', kontroll: 'sok' },
    { navn: 'Store norske leksikon: Gregoriansk kalender', url: 'https://snl.no/gregoriansk_kalender', kontroll: 'sok' },
  ],
  kort: [
    {
      tittel: 'Etter 365 døgn er vi ikke framme',
      tekst: 'Fra én vår til den neste går det 365 døgn og nesten seks timer. Når kalenderåret er slutt, mangler jorden fortsatt et lite stykke.',
      alt: 'Jorden går i bane rundt solen. Etter 365 døgn er den nesten, men ikke helt, tilbake til start.',
      bilde: `<circle cx="150" cy="132" r="28" class="f-glimt"/><path class="s-tema tegnes" style="animation-duration:2.6s" pathLength="1" stroke-width="5" d="M270 132A120 104 0 1 1 262 94"/>
        <g class="inn" ${n(5)}><path class="s-glimt" stroke-width="9" d="M264 100A120 104 0 0 1 270 130"/></g>
        <circle cx="270" cy="134" r="15" class="s-blekk" stroke-width="3"/>${t(284, 162, 'start')}<g class="inn" ${n(4)}>${jord(261, 92)}${t(268, 58, 'etter')}${t(268, 76, '365 døgn')}</g>
        <g class="inn" ${n(5)}>${t(290, 118, '+ 6 t')}</g>`,
    },
    {
      tittel: 'Fire små biter blir et døgn',
      tekst: 'Hvert år blir det igjen 5 timer og 49 minutter. Etter fire år er det nesten et helt døgn. Det legger vi inn 29. februar.',
      alt: 'Fire biter på nesten seks timer legges etter hverandre og fyller nesten 24 timer.',
      bilde: `${t(24, 34, 'Rest per år')}${[0, 1, 2, 3].map((i) => `<g class="inn" ${n(i)}>${boks(24 + i * 74, 48, 70, 44, 'f-tema', 6)}${t(59 + i * 74, 76, '5 t 49', 'midt paa-tema')}</g>`).join('')}
        <g class="inn" ${n(4)}>${pil(170, 104, 170, 138, 'c-blekk', 4)}<rect x="24" y="150" width="292" height="50" rx="6" class="s-blekk" stroke-width="3"/>${boks(26, 152, 278, 46, 'f-glimt', 4)}${t(165, 181, '29. februar', 'middels midt paa-glimt')}</g>
        <g class="inn" ${n(5)}>${t(170, 230, '23 t 15 min av 24 timer', 'midt')}</g>`,
    },
    {
      tittel: 'Uten skuddår glir årstidene',
      tekst: 'Tenk deg at alle år hadde 365 døgn. Dra framover i tid og se når på året våren egentlig ville begynt.',
      alt: 'En kalenderstripe med tolv måneder. Et merke for vårens start flytter seg utover året når tiden går.',
      bilde: `${['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'].map((m, i) => `${boks(14 + i * 26, 128, 24, 44, 'f-mellom', 4)}${t(26 + i * 26, 156, m, 'midt')}`).join('')}
        <path class="s-blekk striplet" stroke-width="2.5" d="M80.6 176v26"/>${t(80, 222, 'riktig', 'midt liten')}
        <g data-g><path class="f-glimt" d="M0 124l-14-26h28z"/><path class="s-glimt" stroke-width="4" d="M0 124v50"/></g><text data-t y="86" class="t middels midt"></text>
        ${t(170, 250, 'Kalenderen uten skuddår', 'midt liten dempet')}`,
      interaktiv({ flate, styring }) {
        const g = flate.querySelector('[data-g]'), tx = flate.querySelector('[data-t]'), ut = {};
        const MND = ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'];
        const LEN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
        glider(styring, { etikett: 'Tid uten skuddår', min: 0, max: 700, steg: 10, verdi: 0, vis: (v) => `${v} år`, ved: (ar) => {
          const feil = ar * 0.2422; let d = 78 + feil, m = 0; // dag 78 (fra 0) er 20. mars
          while (d >= LEN[m]) { d -= LEN[m]; m += 1; }
          const x = 14 + (m + d / LEN[m]) * 26;
          g.setAttribute('transform', `translate(${x} 0)`); tx.setAttribute('x', Math.min(240, Math.max(100, x))); tx.textContent = `vår: ${Math.floor(d) + 1}. ${MND[m]}`;
          ut.si?.(ar === 0 ? 'Våren starter rundt 20. mars.' : `Kalenderen bommer med ${tall(feil)} døgn.`);
        } });
        ut.si = utfall(styring, 'Våren starter rundt 20. mars.');
      },
    },
    {
      tittel: 'Litt for mye rettet',
      tekst: 'Hvert fjerde år er nesten riktig. Men da blir året 11 minutter for langt. Det høres lite ut, men blir ett døgn på 128 år.',
      alt: 'Årets lengde sammenlignet: Et snitt på 365 døgn og 6 timer er 11 minutter lengre enn det ekte året.',
      bilde: `${t(20, 34, 'Ekte år: 365 døgn +')}${boks(20, 44, 262, 38, 'f-tema', 6)}${t(150, 69, '5 t 49 min', 'midt paa-tema')}
        ${t(20, 116, 'Skuddår hvert 4. år: 365 døgn +')}${boks(20, 126, 262, 38, 'f-mellom', 6)}<g class="voks-x" ${n(2)}>${boks(284, 126, 14, 38, 'f-glimt', 3)}</g>${t(150, 151, '6 t', 'midt')}
        <g class="inn" ${n(3)}>${pil(291, 194, 291, 170, 'c-blekk', 3)}${t(300, 214, '11 min for mye', 'slutten')}</g><g class="inn" ${n(4)}>${t(300, 238, '× 128 år = ett døgn', 'slutten')}</g>`,
    },
    {
      tittel: 'Tre skuddår strykes',
      tekst: 'På 400 år hopper vi derfor over tre skuddår. Hundreår er bare skuddår når de går opp i 400. Prøv noen årstall.',
      alt: 'Fire hundreår: 1700, 1800 og 1900 er strøket, 2000 er beholdt. Et felt viser svaret for året du velger.',
      bilde: `${[1700, 1800, 1900, 2000].map((a, i) => `<g class="inn" ${n(i * 0.6)}>${boks(16 + i * 79, 26, 71, 54, a === 2000 ? 'f-glimt' : 'f-mellom', 8)}${t(51.5 + i * 79, 59, a, `middels midt ${a === 2000 ? 'paa-glimt' : ''}`)}${a === 2000 ? '' : `<path class="s-tema" stroke-width="3.5" d="M${24 + i * 79} 70l55-34"/>`}</g>`).join('')}
        ${t(134, 104, 'ikke skuddår', 'midt liten')}${t(288, 104, 'skuddår', 'midt liten')}
        <rect data-r x="60" y="130" width="220" height="106" rx="16" class="f-flate"/><text data-a x="170" y="180" class="t stor midt">?</text><text data-b x="170" y="212" class="t midt">velg et år</text>`,
      interaktiv({ flate, styring }) {
        const q = (s) => flate.querySelector(s), ut = {};
        valg(styring, { etikett: 'Velg et år', valg: Object.keys(ANS).map((a) => ({ tekst: a, verdi: a })), ved: (a) => {
          const [ja, s] = ANS[a];
          q('[data-r]').setAttribute('class', ja ? 'f-glimt' : 'f-flate'); q('[data-a]').textContent = a; q('[data-b]').textContent = ja ? '366 dager' : '365 dager';
          for (const k of ['[data-a]', '[data-b]']) q(k).style.fill = ja ? 'var(--paa-glimt)' : '';
          ut.si(s);
        } });
        ut.si = utfall(styring);
      },
    },
    {
      tittel: 'Da Norge mistet elleve dager',
      tekst: 'Den gamle kalenderen brukte skuddår hvert fjerde år og hadde kommet i utakt. I 1700 ble 18. februar fulgt direkte av 1. mars i Danmark-Norge.',
      alt: 'Et kalenderblad for februar 1700. Dagene fra 19 til 29 er visket ut, og en pil hopper fra 18 til 1. mars.',
      bilde: `${boks(34, 12, 272, 38, 'f-tema', 10)}${t(170, 37, 'februar 1700', 'middels midt paa-tema')}
        ${Array.from({ length: 29 }, (_, i) => { const k = i % 7, r = Math.floor(i / 7), borte = i > 17; return `<g ${borte ? `class="inn" ${n(1)} opacity=".8"` : ''}>${boks(34 + k * 39.3, 58 + r * 38, 36, 34, borte ? 'f-ingen' : i === 17 ? 'f-glimt' : 'f-flate', 6, borte ? 'stroke="var(--mellom)" stroke-width="2" stroke-dasharray="4 4"' : '')}${t(52 + k * 39.3, 80 + r * 38, i + 1, `midt liten ${borte ? 'dempet' : i === 17 ? 'paa-glimt' : ''}`)}</g>`; }).join('')}
        <g class="inn" ${n(3)}>${boks(192, 212, 114, 34, 'f-glimt', 8)}${t(249, 234, '1. mars', 'midt paa-glimt')}</g>${pil(182, 171, 214, 207, 'c-blekk', 3)}`,
    },
    {
      merke: 'Prøv i dag',
      tittel: 'Test ditt eget år',
      tekst: 'Går fødselsåret ditt opp i 4? Da er det skuddår, med mindre det er et hundreår som ikke går opp i 400.',
      alt: 'Et beslutningstre med tre spørsmål: opp i 4, hundreår og opp i 400.',
      bilde: `${[['Går opp i 4?', 14], ['Er det et hundreår?', 98], ['Går opp i 400?', 182]].map(([s, y], i) => `<g class="inn" ${n(i * 1.5)}>${boks(14, y, 178, 46, 'f-tema', 12)}${t(103, y + 28, s, 'midt paa-tema')}</g>`).join('')}
        ${pil(70, 64, 70, 94, 'c-blekk', 1)}${pil(70, 148, 70, 178, 'c-blekk', 2.5)}${t(82, 84, 'ja', 'liten')}${t(82, 168, 'ja', 'liten')}
        ${[['nei', '365', 14, 'f-flate', ''], ['nei', '366', 98, 'f-glimt', 'paa-glimt'], ['ja', '366', 182, 'f-glimt', 'paa-glimt']].map(([s, d, y, kl, tk], i) => `${pil(196, y + 23, 250, y + 23, 'c-blekk', i * 1.5 + 1)}${t(222, y + 15, s, 'midt liten')}<g class="inn" ${n(i * 1.5 + 1)}>${boks(256, y, 70, 46, kl, 12)}${t(291, y + 30, d, `middels midt ${tk}`)}</g>`).join('')}
        ${t(103, 250, 'nei: 365 dager', 'midt liten')}`,
    },
  ],
  quiz: [
    { sporsmal: 'Hvorfor trenger vi skuddår?', svar: [
      { tekst: 'Året er litt lengre enn 365 døgn', riktig: true, hvorfor: 'Resten på nesten seks timer må hentes inn, ellers glir årstidene.' },
      { tekst: 'Februar er for kort', hvorfor: 'Dagen legges i februar, men årsaken er jordens gang rundt solen.' },
      { tekst: 'Jorden snurrer saktere hvert fjerde år', hvorfor: 'Det gjør den ikke. Resten bygger seg opp litt hvert år.' },
    ] },
    { sporsmal: 'Er 2100 et skuddår?', svar: [
      { tekst: 'Nei', riktig: true, hvorfor: '2100 er et hundreår som ikke går opp i 400.' },
      { tekst: 'Ja, det går opp i 4', hvorfor: 'Det går opp i 4, men hundreår har et eget krav: De må gå opp i 400.' },
      { tekst: 'Ja, alle hundreår er skuddår', hvorfor: 'Bare hvert fjerde hundreår er det, som 2000 og 2400.' },
    ] },
    { sporsmal: 'Hva ville skjedd uten skuddår?', svar: [
      { tekst: 'Årstidene ville glidd gjennom kalenderen', riktig: true, hvorfor: 'Kalenderen ville bommet med rundt 24 døgn på hundre år.' },
      { tekst: 'Dagene ville blitt lengre', hvorfor: 'Døgnets lengde kommer av jordens rotasjon, ikke av kalenderen.' },
      { tekst: 'Ingenting merkbart på tusen år', hvorfor: 'På tusen år ville feilen vært rundt 242 døgn, altså to tredeler av året.' },
    ] },
  ],
};
