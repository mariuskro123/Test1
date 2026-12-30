import { t, n, pil, boks, valg, utfall } from '../js/tegn.js';

const RAD = {
  uke: 'Prøve om en uke: Beste pause var 20–40 prosent av tiden, altså rundt 1–3 dager.',
  ar: 'Prøve om et år: Beste pause var 5–10 prosent av tiden, altså rundt 3–5 uker.',
};

export default {
  taMed: 'Velg én ting du lærte i dag. Legg inn en påminnelse i morgen: Forklar den høyt uten å se etter. Sjekk svaret etterpå.',
  sikkerhet: { niva: 'solid', tekst: 'At spredt øving og selvtesting hjelper hukommelsen, er blant de best støttede funnene om læring. Den beste pausen varierer med stoffet og hvor lenge du skal huske det. Kurvene på kortene er skisser.' },
  kilder: [
    { navn: 'Cepeda m.fl. (2008): Spacing effects in learning. Psychological Science', url: 'https://pubmed.ncbi.nlm.nih.gov/19076480/', kontroll: 'sok' },
    { navn: 'Dunlosky (2013): Strengthening the Student Toolbox. American Educator', url: 'https://www.aft.org/ae/fall2013/dunlosky', kontroll: 'sok' },
  ],
  kort: [
    {
      tittel: 'Samme tid, bedre fordelt',
      tekst: 'Du har en time til å lære noe. Tar du alt i ett, husker du som regel mindre på lang sikt enn om du deler tiden på flere dager.',
      alt: 'To planer med like mye tid. Den ene har alt på én dag, den andre er delt på fire dager og gir mer huskbar kunnskap.',
      bilde: `${t(16, 28, 'Alt på én dag')}${boks(16, 42, 60, 76, 'f-dempet', 6)}${t(46, 86, '60 min', 'midt liten paa-tema')}${[1, 2, 3].map((i) => boks(16 + i * 66, 42, 60, 76, 'f-mellom', 6, 'opacity=".45"')).join('')}
        ${t(16, 158, 'Delt på fire dager')}${[0, 1, 2, 3].map((i) => `${boks(16 + i * 66, 172, 60, 76, 'f-mellom', 6, 'opacity=".45"')}<g class="inn" ${n(i)}>${boks(16 + i * 66, 229, 60, 19, 'f-tema', 5)}${t(46 + i * 66, 220, '15 min', 'midt liten')}</g>`).join('')}
        <g class="inn" ${n(4)}><path class="s-mellom" stroke-width="16" d="M308 50v60"/><path class="s-glimt" stroke-width="16" d="M308 98v12"/><path class="s-mellom" stroke-width="16" d="M308 180v60"/><path class="s-glimt" stroke-width="16" d="M308 196v44"/>${t(308, 28, 'husker', 'midt liten')}</g>`,
    },
    {
      tittel: 'Glemselen starter raskt',
      tekst: 'Det meste du lærer én gang, blekner. Fallet er oftest brattest i starten og flater ut etter hvert.',
      alt: 'En kurve som faller bratt først og deretter flater ut.',
      bilde: `<path class="s-blekk" stroke-width="2.5" d="M34 26v190h290"/><path class="s-tema tegnes" pathLength="1" stroke-width="7" d="M34 42C62 140 120 178 316 194"/>
        <g class="inn" ${n(4)}><circle cx="34" cy="42" r="9" class="f-glimt"/>${t(52, 46, 'lært')}${t(98, 122, 'bratt fall')}${t(316, 178, 'flater ut', 'slutten')}</g>
        ${t(324, 238, 'tid', 'slutten liten')}${t(34, 18, 'hva du husker', 'liten dempet', 'transform="translate(-20 0)"')}`,
    },
    {
      tittel: 'Hver repetisjon bremser fallet',
      tekst: 'Henter du fram stoffet før alt er borte, løftes kurven igjen. Etterpå faller den saktere. Da kan neste pause være lengre.',
      alt: 'En sagtannet kurve. Etter hver repetisjon faller den saktere, og pausene blir lengre.',
      bilde: `<path class="s-blekk" stroke-width="2.5" d="M26 26v190h300"/>
        <path class="s-dempet striplet" stroke-width="3" d="M26 42C46 130 90 190 320 204"/>
        <path class="s-tema tegnes" style="animation-duration:2.4s" pathLength="1" stroke-width="6" d="M26 42C34 82 48 112 66 124V42C84 76 106 98 134 106V42C170 66 210 82 234 86V42C262 54 292 62 322 66"/>
        ${[66, 134, 234].map((x, i) => `<g class="inn" ${n(2 + i * 2)}><circle cx="${x}" cy="42" r="8" class="f-glimt"/></g>`).join('')}
        ${pil(28, 238, 64, 238, 'c-blekk', 3)}${pil(70, 238, 132, 238, 'c-blekk', 5)}${pil(138, 238, 232, 238, 'c-blekk', 7)}${t(322, 190, 'uten repetisjon', 'slutten liten dempet')}${t(150, 24, 'repetisjon', 'midt liten')}`,
    },
    {
      tittel: 'Når skal du huske det?',
      tekst: 'I en studie med over 1350 personer hang den beste pausen sammen med hvor lenge kunnskapen skulle vare. Velg når du trenger den.',
      alt: 'En tidslinje med første øving, anbefalt repetisjon og prøve. Repetisjonen flytter seg etter hva du velger.',
      bilde: `<path class="s-mellom" stroke-width="12" d="M34 132H306"/><rect data-sone y="126" height="12" class="f-glimt"/>
        <circle cx="34" cy="132" r="14" class="f-tema"/>${t(20, 100, 'lær')}<circle cx="306" cy="132" r="14" class="f-blekk"/>${t(320, 100, 'prøve', 'slutten')}
        <path data-pil class="f-glimt" d="M0 116l-13-24h26z"/><text data-t y="80" class="t middels midt"></text>
        ${t(34, 170, 'dag 0', 'midt liten')}<text data-slutt x="320" y="170" class="t liten slutten"></text>`,
      interaktiv({ flate, styring }) {
        const q = (s) => flate.querySelector(s), ut = {};
        const V = { uke: [0.2, 0.4, '1–3 dager', 'om en uke'], ar: [0.05, 0.1, '3–5 uker', 'om et år'] };
        const sett = (v) => {
          const [fra, til, s, slutt] = V[v], x = 34 + 272 * (fra + til) / 2;
          q('[data-sone]').setAttribute('x', 34 + 272 * fra); q('[data-sone]').setAttribute('width', 272 * (til - fra));
          q('[data-pil]').setAttribute('transform', `translate(${x} 0)`);
          q('[data-t]').textContent = `repeter etter ${s}`;
          q('[data-t]').setAttribute('x', Math.max(130, x)); q('[data-slutt]').textContent = slutt;
          ut.si?.(RAD[v]);
        };
        valg(styring, { etikett: 'Når trenger du kunnskapen?', start: 'uke', valg: [{ tekst: 'Om en uke', verdi: 'uke' }, { tekst: 'Om et år', verdi: 'ar' }], ved: sett });
        ut.si = utfall(styring, RAD.uke);
      },
    },
    {
      tittel: 'Hent det fram, ikke bare les',
      tekst: 'Å lese om igjen gir ofte falsk trygghet, fordi teksten kjennes kjent. Lukk boken og prøv å svare først. Da øver du på å huske.',
      alt: 'Til venstre går kunnskap fra bok til hode. Til høyre er boken lukket, og svaret hentes ut av hodet.',
      bilde: `${[[84, 'f-mellom'], [256, 'f-tema']].map(([x, kl]) => `<path class="${kl}" d="M${x - 34} 110a35 36 0 1 1 68 8c-5 10-7 18-6 28h-40v-12h-10q-7 0-7-8v-7l-6-3z"/>`).join('')}
        <path class="s-dempet" stroke-width="2" d="M170 20v220"/>
        <path class="f-flate" d="M40 186l44 10 44-10v44l-44 10-44-10z"/><path class="s-blekk" stroke-width="3" d="M40 186l44 10 44-10v44l-44 10-44-10zM84 196v44"/>${boks(214, 192, 84, 42, 'f-blekk', 6)}<path stroke="var(--flate)" stroke-width="3" d="M226 192v42"/>${t(262, 218, 'lukket', 'midt liten', 'style="fill:var(--bunn)"')}
        <g style="color:var(--dempet)">${pil(84, 180, 84, 156, '', 1)}</g>
        <g class="inn" ${n(2)}>${boks(192, 14, 128, 34, 'f-glimt', 12)}${t(256, 36, 'mitt svar', 'midt paa-glimt')}</g>${pil(256, 96, 256, 56, 'c-blekk', 2)}
        ${t(84, 40, 'lese igjen', 'midt dempet')}`,
    },
    {
      merke: 'Hvor sikkert er det?',
      tittel: 'Sikkert at, usikkert når',
      tekst: 'En stor gjennomgang fra 2013 ga spredt øving og selvtesting toppkarakter blant ti læringsteknikker. Den perfekte timeplanen finnes derimot ikke.',
      alt: 'To kolonner. Spredt øving og selvtesting er høye søyler, å lese om igjen er en lav søyle.',
      bilde: `<path class="s-blekk" stroke-width="2.5" d="M20 200h300"/>
        ${[['spredt', 'øving', 128, 'f-tema'], ['teste', 'seg selv', 128, 'f-tema'], ['lese', 'om igjen', 40, 'f-dempet']].map(([a, b, h, kl], i) => `<g class="voks" ${n(i)}>${boks(38 + i * 98, 200 - h, 68, h, kl, 0)}</g>${t(72 + i * 98, 221, a, 'midt liten')}${t(72 + i * 98, 238, b, 'midt liten')}<g class="inn" ${n(i + 1)}>${t(72 + i * 98, 190 - h, h > 100 ? 'høy' : 'lav', 'middels midt')}</g>`).join('')}
        ${t(20, 24, 'Vurdert nytte', 'dempet liten')}`,
    },
    {
      merke: 'Prøv i dag',
      tittel: 'Forklar det i morgen',
      tekst: 'Velg én ting du lærte i dag. Legg inn en påminnelse i morgen: Forklar den høyt uten å se etter. Sjekk svaret etterpå.',
      alt: 'Tre trinn: lær i dag, forklar uten å se i morgen, og sjekk svaret til slutt.',
      bilde: `${[['I dag', 'lær én ting', 'f-tema', 'paa-tema'], ['I morgen', 'forklar uten å se', 'f-glimt', 'paa-glimt'], ['Etterpå', 'sjekk svaret', 'f-tema', 'paa-tema']].map(([a, b, kl, tk], i) => `<g class="inn" ${n(i * 1.5)}>${boks(24 + i * 26, 18 + i * 82, 240, 58, kl, 14)}${t(42 + i * 26, 42 + i * 82, a, `liten ${tk}`)}${t(42 + i * 26, 63 + i * 82, b, `middels ${tk}`)}</g>`).join('')}
        ${pil(38, 82, 38, 120, 'c-blekk', 1)}${pil(64, 164, 64, 202, 'c-blekk', 2.5)}`,
    },
  ],
  quiz: [
    { sporsmal: 'Du har fire kvarter til å øve på noe du skal huske lenge. Hva fungerer som regel best?', svar: [
      { tekst: 'Et kvarter på fire ulike dager', riktig: true, hvorfor: 'Pausene gjør at du må hente stoffet fram igjen, og da sitter det bedre.' },
      { tekst: 'Alle fire kvarterene i kveld', hvorfor: 'Det kan holde til i morgen, men gir som regel dårligere hukommelse på sikt.' },
      { tekst: 'Det spiller ingen rolle', hvorfor: 'Tiden er lik, men fordelingen gir målbar forskjell.' },
    ] },
    { sporsmal: 'Du skal huske noe i et helt år. Når er første repetisjon omtrent best, ifølge studien?', svar: [
      { tekst: 'Etter noen uker', riktig: true, hvorfor: 'Beste pause var 5–10 prosent av tiden, altså rundt 3–5 uker.' },
      { tekst: 'Etter ti minutter', hvorfor: 'For kort pause ga mindre utbytte når målet lå langt fram.' },
      { tekst: 'Dagen før året er omme', hvorfor: 'Da har du sannsynligvis glemt så mye at du må lære det på nytt.' },
    ] },
    { sporsmal: 'Hvorfor er det lurt å teste seg selv?', svar: [
      { tekst: 'Du øver på å hente kunnskapen fram', riktig: true, hvorfor: 'Det er nettopp det du trenger å kunne senere.' },
      { tekst: 'Du slipper å lese stoffet første gang', hvorfor: 'Du må lære noe før du kan hente det fram.' },
      { tekst: 'Det kjennes lettere enn å lese', hvorfor: 'Det kjennes ofte tyngre. Lett lesing kan gi falsk trygghet.' },
    ] },
  ],
};
