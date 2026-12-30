import { t, n, pil, boks, valg, utfall, kr } from '../js/tegn.js';

const LORDAG = { tur: ['Tur med venner', 8], jobb: ['Ekstravakt', 6], serie: ['Serie på sofaen', 4] };

export default {
  taMed: 'Før neste kjøp eller avtale: Fullfør setningen «Jeg velger dette i stedet for …». Da blir den skjulte prisen synlig.',
  sikkerhet: { niva: 'blandet', tekst: 'Selve begrepet er grunnleggende i økonomifaget. At folk glemmer alternativene, er vist i en samlet analyse av 39 eksperimenter, men effekten er liten i snitt og ble ikke funnet i alle studier.' },
  kilder: [
    { navn: 'Store norske leksikon: Alternativkostnad', url: 'https://snl.no/alternativkostnad', kontroll: 'sok' },
    { navn: 'Maguire, Persson og Tinghög (2023): Opportunity cost neglect: a meta-analysis', url: 'https://ideas.repec.org/a/spr/jesaex/v9y2023i2d10.1007_s40881-023-00134-6.html', kontroll: 'sok' },
  ],
  kort: [
    {
      tittel: 'Kvelden kan bare brukes én gang',
      tekst: 'Kinobilletten koster 150 kroner. Men du betaler også med kvelden. Sier du ja til filmen, sier du samtidig nei til alt annet.',
      alt: 'Fire veier går ut fra et punkt. Én vei er valgt og fører til kino, de tre andre er visket ut.',
      bilde: `${[['trening', 34], ['kino', 98], ['middag ute', 162], ['tidlig kveld', 226]].map(([s, y], i) => { const v = i === 1; return `<path class="${v ? 's-tema tegnes' : 's-mellom'}" ${v ? 'pathLength="1"' : ''} stroke-width="${v ? 9 : 5}" d="M58 130C120 130 120 ${y} 190 ${y}"/><g ${v ? '' : `class="inn" ${n(2)}`}>${boks(194, y - 21, 130, 42, v ? 'f-tema' : 'f-flate', 12)}${t(259, y + 5, s, `midt ${v ? 'paa-tema' : 'dempet'}`)}</g>`; }).join('')}
        <circle cx="44" cy="130" r="30" class="f-glimt"/>${t(44, 135, 'kveld', 'midt paa-glimt')}`,
    },
    {
      tittel: 'Det beste du sier nei til',
      tekst: 'Alternativkostnaden er verdien av det beste alternativet du velger bort. Ikke summen av alle, for du kunne uansett bare valgt ett av dem.',
      alt: 'Tre søyler for alternativer du sa nei til. Bare den høyeste er markert som alternativkostnad.',
      bilde: `<path class="s-blekk" stroke-width="2.5" d="M24 206h292"/>${t(24, 26, 'Valgt bort:', 'dempet')}
        ${[['trening', 88, 'f-mellom'], ['middag ute', 136, 'f-glimt'], ['tidlig kveld', 60, 'f-mellom']].map(([s, h, kl], i) => `<g class="voks" ${n(i)}>${boks(40 + i * 96, 206 - h, 68, h, kl, 0)}</g>${t(74 + i * 96, 230, s, 'midt liten')}`).join('')}
        <g class="inn" ${n(4)}>${t(170, 58, 'dette er kostnaden', 'midt')}</g>`,
    },
    {
      tittel: 'Gratis kan være dyrt',
      tekst: 'Du står to timer i kø for en gratis lunsj til 150 kroner. Kunne du jobbet for 200 i timen, ga du fra deg 400 kroner.',
      alt: 'En liten søyle viser lunsjens verdi på 150 kroner. En større viser 400 kroner i tapt lønn for to timer.',
      bilde: `<path class="s-blekk" stroke-width="2.5" d="M30 214h280"/>
        <g class="voks">${boks(56, 154, 88, 60, 'f-tema', 0)}</g>${t(100, 144, 'du får 150', 'midt')}${t(100, 238, 'gratis lunsj', 'midt liten')}
        <g class="voks" ${n(1)}>${boks(196, 134, 88, 80, 'f-dempet', 0)}</g><g class="voks" ${n(2)}>${boks(196, 54, 88, 78, 'f-dempet', 0)}</g>${t(240, 179, '200', 'midt paa-tema')}${t(240, 98, '200', 'midt paa-tema')}
        <g class="inn" ${n(3)}>${t(240, 42, 'du gir opp 400', 'midt')}</g>${t(240, 238, '2 timers lønn', 'midt liten')}`,
    },
    {
      tittel: 'Hva koster lørdagen?',
      tekst: 'Tenk deg at du gir tre planer poeng etter hvor gjerne du vil. Velg én, og se hva valget koster deg.',
      alt: 'Tre stolper med poeng for tur, ekstravakt og serie. Den valgte og det beste bortvalgte framheves.',
      bilde: `${Object.entries(LORDAG).map(([id, [navn, p]], i) => `<g data-rad="${id}">${t(20, 34 + i * 82, navn)}<rect x="20" y="${44 + i * 82}" width="${p * 30}" height="32" rx="6" data-stolpe class="f-mellom"/>${t(20 + p * 30 + 12, 66 + i * 82, p, 'middels')}<text data-m x="32" y="${65 + i * 82}" class="t liten"></text></g>`).join('')}`,
      interaktiv({ flate, styring }) {
        const ut = {};
        valg(styring, { etikett: 'Velg plan', valg: [{ tekst: 'Tur', verdi: 'tur' }, { tekst: 'Ekstravakt', verdi: 'jobb' }, { tekst: 'Serie', verdi: 'serie' }], ved: (v) => {
          const bort = Object.entries(LORDAG).filter(([id]) => id !== v).sort((a, b) => b[1][1] - a[1][1])[0];
          flate.querySelectorAll('[data-rad]').forEach((g) => {
            const id = g.dataset.rad, valgt = id === v, best = id === bort[0], m = g.querySelector('[data-m]');
            g.querySelector('[data-stolpe]').setAttribute('class', valgt ? 'f-tema' : best ? 'f-glimt' : 'f-mellom');
            m.textContent = valgt ? 'valgt' : best ? 'kostnaden' : ''; m.style.fill = valgt ? 'var(--paa-tema)' : 'var(--paa-glimt)';
          });
          const [, p] = LORDAG[v], k = bort[1][1];
          ut.si(p > k ? `Du får ${p} og gir opp ${k}. Valget er verdt mer enn det koster.` : `Du får ${p}, men gir opp ${k}. Noe annet var verdt mer for deg.`);
        } });
        ut.si = utfall(styring, 'Velg en plan over.');
      },
    },
    {
      tittel: 'Alt knapt har en skjult pris',
      tekst: 'Penger, tid og plass kan bare brukes én gang. Er hyllen full, koster en ny ting mer enn prislappen. Noe annet må ut.',
      alt: 'En full hylle. En ny gul gjenstand settes inn, og en annen skyves ut.',
      bilde: `<path class="s-blekk" stroke-width="6" d="M70 200h200M70 60v140M270 60v140"/>
        ${[[78, 92, 34], [116, 70, 28], [186, 84, 36], [226, 104, 38]].map(([x, y, w]) => boks(x, y, w, 197 - y, 'f-tema', 4)).join('')}
        <g class="inn" ${n(1)}>${boks(150, 78, 30, 119, 'f-glimt', 4)}${t(165, 26, 'ny inn', 'midt')}${pil(165, 34, 165, 68, 'c-blekk', 1)}</g>
        <g class="inn" ${n(3)}><rect x="288" y="118" width="32" height="112" rx="4" class="f-dempet" transform="rotate(14 304 174)"/>${t(308, 102, 'ut', 'midt')}</g>`,
    },
    {
      merke: 'Hvor sikkert er det?',
      tittel: 'Vi glemmer alternativene',
      tekst: 'I 39 eksperimenter ble folk litt mindre villige til å bruke penger når alternativet ble nevnt. Effekten er liten i snitt og varierer mellom studier.',
      alt: 'Samme valg formulert på to måter. Når alternativet er nevnt, velger litt færre å kjøpe.',
      bilde: `${[[18, 'Ikke kjøp', '', 0], [182, 'Ikke kjøp:', 'ha 150 til noe annet', 2]].map(([x, a, b, i]) => `<g class="inn" ${n(i)}>${boks(x, 20, 140, 42, 'f-tema', 12)}${t(x + 70, 46, 'Kjøp', 'midt paa-tema')}${boks(x, 72, 140, 56, b ? 'f-glimt' : 'f-flate', 12)}${t(x + 70, b ? 95 : 105, a, `midt ${b ? 'paa-glimt' : ''}`)}${b ? t(x + 70, 114, b, 'midt paa-glimt', 'style="font-size:12.5px"') : ''}</g>`).join('')}
        <path class="s-blekk" stroke-width="2.5" d="M18 226h304"/><g class="voks" ${n(1)}>${boks(58, 156, 60, 70, 'f-tema', 0)}</g><g class="voks" ${n(3)}>${boks(222, 167, 60, 59, 'f-tema', 0)}</g>
        ${t(170, 188, 'kjøper', 'midt liten')}${t(170, 246, 'Skisse, ikke målte tall', 'midt liten dempet')}`,
    },
    {
      merke: 'Prøv i dag',
      tittel: 'Legg til «i stedet for»',
      tekst: 'Før neste kjøp eller avtale: Fullfør setningen «Jeg velger dette i stedet for …». Da blir den skjulte prisen synlig.',
      alt: 'En prislapp på 600 kroner snus, og på baksiden står det to middager ute.',
      bilde: `<g><path class="f-tema" d="M20 84l30-34h100v112H50l-30-34z"/><circle cx="44" cy="106" r="8" class="f-myk"/>${t(100, 100, 'jakke', 'midt paa-tema')}${t(100, 126, '600 kr', 'middels midt paa-tema')}</g>
        ${pil(160, 106, 186, 106, 'c-blekk', 1)}
        <g class="inn" ${n(2)}><path class="f-glimt" d="M320 84l-30-34H194v112h96l30-34z"/><circle cx="298" cy="106" r="8" class="f-myk"/>${t(238, 88, 'i stedet for', 'midt liten paa-glimt')}${t(238, 110, 'to middager', 'midt liten paa-glimt')}${t(238, 130, 'ute', 'midt liten paa-glimt')}</g>
        ${t(85, 200, 'forsiden', 'midt dempet')}${t(250, 200, 'baksiden', 'midt dempet')}`,
    },
  ],
  quiz: [
    { sporsmal: 'Hva er alternativkostnaden ved et valg?', svar: [
      { tekst: 'Verdien av det beste du velger bort', riktig: true, hvorfor: 'Det er det du faktisk kunne hatt i stedet.' },
      { tekst: 'Summen av alt du velger bort', hvorfor: 'Du kunne bare valgt ett av alternativene, så de kan ikke legges sammen.' },
      { tekst: 'Prisen på lappen', hvorfor: 'Prisen er en del av regnestykket, men viser ikke hva du ellers kunne brukt tid eller penger på.' },
    ] },
    { sporsmal: 'Du bruker tre timer på å få noe gratis. Du kunne tjent 200 kroner i timen. Hva ga du fra deg?', svar: [
      { tekst: '600 kroner', riktig: true, hvorfor: 'Tre timer ganger 200 kroner er det du kunne tjent i stedet.' },
      { tekst: 'Ingenting, det var gratis', hvorfor: 'Prisen var null, men tiden kunne vært brukt til noe annet.' },
      { tekst: '200 kroner', hvorfor: 'Det er lønnen for én time. Du brukte tre.' },
    ] },
    { sporsmal: 'Hva sier forskningen om at vi glemmer alternativene?', svar: [
      { tekst: 'Effekten finnes, men er liten i snitt', riktig: true, hvorfor: 'En samlet analyse av 39 eksperimenter viste dette. Resultatene varierer.' },
      { tekst: 'Alle glemmer dem alltid', hvorfor: 'Så sterkt er funnet ikke. Noen studier fant ingen effekt.' },
      { tekst: 'Det er motbevist', hvorfor: 'Den samlede analysen fant fortsatt en effekt, men mindre enn først antatt.' },
    ] },
  ],
};
