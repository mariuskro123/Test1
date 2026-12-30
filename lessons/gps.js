import { t, n, pil, boks, valg, glider, utfall, tall } from '../js/tegn.js';

const satellitt = (x, y, i = 0, s = 1) => `<g class="inn" ${n(i)}><g transform="translate(${x} ${y}) scale(${s})"><rect x="-34" y="-8" width="22" height="16" rx="2" class="f-tema"/><rect x="12" y="-8" width="22" height="16" rx="2" class="f-tema"/><rect x="-10" y="-12" width="20" height="24" rx="4" class="f-blekk"/></g></g>`;
const mobil = (x, y) => `<rect x="${x - 15}" y="${y - 27}" width="30" height="54" rx="6" class="f-blekk"/><rect x="${x - 11}" y="${y - 21}" width="22" height="40" rx="2" class="f-flate"/>`;
// Tre satellitter i planet. Avstandene er regnet ut til samme punkt (170, 140).
const P = [170, 140], S = [[100, 100], [235, 95], [185, 187]];
const R = S.map(([x, y]) => Math.hypot(x - P[0], y - P[1]));
// Andre skjæringspunkt mellom sirkel 1 og 2: P speilet om linjen mellom sentrene.
const speil = (() => { const [a, b] = S, dx = b[0] - a[0], dy = b[1] - a[1], k = ((P[0] - a[0]) * dx + (P[1] - a[1]) * dy) / (dx * dx + dy * dy); return [2 * (a[0] + k * dx) - P[0], 2 * (a[1] + k * dy) - P[1]]; })();

export default {
  taMed: 'Åpne et kart ute i åpent terreng, og så tett ved et høyt hus. Den lyse sirkelen rundt punktet ditt viser usikkerheten. Se om den blir større.',
  sikkerhet: { niva: 'solid', tekst: 'Prinsippet er godt dokumentert. Tegningene er flate og forenklet. I virkeligheten er sirklene kuler, og mobilen bruker ofte flere satellittsystemer, wifi og mobilmaster i tillegg.' },
  kilder: [
    { navn: 'GPS.gov: Space Segment (arkiv)', url: 'https://archive.gps.gov/systems/gps/space/', kontroll: 'sok' },
    { navn: 'NOAA: Global Positioning Tutorial', url: 'https://oceanservice.noaa.gov/education/tutorial_geodesy/geo09_gps.html', kontroll: 'sok' },
  ],
  merknad: 'Ikke verifisert fullt ut: At mobilen også bruker wifi og mobilmaster, og at sirkelen i kartet viser usikkerhet, står på Apples hjelpesider ifølge nettsøk. Sidene er ikke åpnet.',
  kort: [
    {
      tittel: 'Mobilen din lytter bare',
      tekst: 'GPS-satellittene vet ikke hvor du er. De sender ut signaler hele tiden. Mobilen tar imot signalene og regner ut posisjonen selv.',
      alt: 'Tre satellitter sender signaler ned til en mobil. Ingen signaler går tilbake.',
      bilde: `${satellitt(52, 50)}${satellitt(170, 30, 1)}${satellitt(288, 50, 2)}
        ${pil(66, 74, 146, 178, 'c-tema', 2)}${pil(170, 54, 170, 166, 'c-tema', 2.5)}${pil(274, 74, 194, 178, 'c-tema', 3)}
        ${mobil(170, 208)}<path class="s-glimt" stroke-width="5" d="M206 190a26 26 0 0 1 0 36M134 190a26 26 0 0 0 0 36"/>${t(226, 214, 'tar imot')}`,
    },
    {
      tittel: 'Tid blir til avstand',
      tekst: 'Signalet forteller når det ble sendt, og går med lysets fart. Bruker det 0,07 sekunder, er satellitten rundt 21 000 kilometer unna.',
      alt: 'Et signal går fra satellitt til mobil. Reisetid ganger fart gir avstand.',
      bilde: `${satellitt(48, 62)}${mobil(296, 66)}<path class="s-tema tegnes" pathLength="1" stroke-width="5" d="M90 62H262"/><path class="s-tema" stroke-width="5" d="M252 52l12 10-12 10"/>${t(176, 44, '0,07 s', 'middels midt')}
        <g class="inn" ${n(2)}>${boks(14, 140, 88, 60, 'f-flate')}${t(58, 166, 'tid', 'midt liten dempet')}${t(58, 187, '0,07 s', 'midt')}${t(113, 177, '×', 'middels midt')}</g>
        <g class="inn" ${n(3)}>${boks(124, 140, 100, 60, 'f-flate')}${t(174, 166, 'fart', 'midt liten dempet')}${t(174, 187, '300 000 km/s', 'midt', 'textLength="90" lengthAdjust="spacingAndGlyphs"')}${t(234, 177, '=', 'middels midt')}</g>
        <g class="inn" ${n(4)}>${boks(244, 140, 86, 60, 'f-glimt')}${t(287, 166, 'avstand', 'midt liten paa-glimt')}${t(287, 187, '21 000 km', 'midt paa-glimt', 'textLength="76" lengthAdjust="spacingAndGlyphs"')}</g>`,
    },
    {
      tittel: 'Én avstand gir en sirkel',
      tekst: 'Vet du bare at du er 21 000 kilometer fra én satellitt, kan du være hvor som helst på sirkelen rundt den. Du trenger flere.',
      alt: 'En satellitt i midten av en sirkel. Mange punkter på sirkelen er like langt unna.',
      bilde: `<circle cx="170" cy="130" r="104" class="s-tema tegnes" pathLength="1" stroke-width="5"/>${satellitt(170, 130)}
        <path class="s-blekk striplet" stroke-width="3" d="M189 111L243 56"/>
        ${[45, 100, 160, 215, 270, 325].map((g, i) => `<g class="inn" ${n(3 + i * 0.4)}><circle cx="${170 + 104 * Math.cos(-g * Math.PI / 180)}" cy="${130 + 104 * Math.sin(-g * Math.PI / 180)}" r="10" class="f-glimt"/></g>`).join('')}
        ${t(170, 178, 'Hvilken er deg?', 'midt')}`,
    },
    {
      tittel: 'La sirklene krysse',
      tekst: 'Slå på satellittene én etter én. Du må være der alle sirklene møtes. Følg med på hvor mange gule punkter som er mulige.',
      alt: 'Opptil tre sirkler rundt tre satellitter. Med to sirkler er to punkter mulige, med tre er det ett.',
      bilde: `<g>${S.map(([x, y], i) => `<g data-s="${i}" class="glir"><circle cx="${x}" cy="${y}" r="${R[i]}" class="s-tema" stroke-width="4"/>${satellitt(x, y, 0, 0.7)}</g>`).join('')}</g>
        ${[0, 1, 2, 3, 4].map((i) => { const v = (i * 72 + 29.74) * Math.PI / 180; return `<circle data-m cx="${S[0][0] + R[0] * Math.cos(v)}" cy="${S[0][1] + R[0] * Math.sin(v)}" r="8" class="f-glimt"/>`; }).join('')}
        <circle data-to cx="${speil[0]}" cy="${speil[1]}" r="10" class="f-glimt"/><circle data-p cx="${P[0]}" cy="${P[1]}" r="12" class="f-glimt s-blekk" style="fill:var(--glimt)" stroke-width="4"/>`,
      interaktiv({ flate, styring }) {
        const ut = {}, alle = (s) => flate.querySelectorAll(s);
        const svar = { 1: 'Du kan være hvor som helst på sirkelen.', 2: 'To sirkler krysser i to punkter. Fortsatt usikkert.', 3: 'Bare ett punkt ligger på alle tre. Der er du!' };
        const sett = (a) => {
          alle('[data-s]').forEach((g, i) => { g.style.opacity = i < a ? 1 : 0; });
          alle('[data-m]').forEach((c) => { c.style.display = a === 1 ? '' : 'none'; });
          alle('[data-to]').forEach((c) => { c.style.display = a === 2 ? '' : 'none'; });
          alle('[data-p]').forEach((c) => { c.style.display = a > 1 ? '' : 'none'; });
          ut.si?.(svar[a]);
        };
        valg(styring, { etikett: 'Antall satellitter', start: 1, valg: [1, 2, 3].map((v) => ({ tekst: ['Én', 'To', 'Tre'][v - 1], navn: `${v} satellitt${v > 1 ? 'er' : ''}`, verdi: v })), ved: sett });
        ut.si = utfall(styring, svar[1]);
      },
    },
    {
      tittel: 'Klokken din går litt feil',
      tekst: 'Satellittene har atomklokker. Mobilen har en enklere klokke. Selv en milliondels sekund feil flytter avstanden 300 meter. En fjerde satellitt brukes til å rette klokken.',
      alt: 'En bygate med riktig sted og beregnet avstand. Når klokkefeilen øker, flytter det beregnede punktet seg bort.',
      bilde: `${boks(20, 150, 300, 34, 'f-mellom', 6)}<path class="s-blekk" stroke-width="2.5" stroke-dasharray="12 12" d="M32 167h278"/>
        ${[0, 300, 600, 900].map((m) => `${t(44 + m * 0.28, 210, m, 'midt liten')}`).join('')}${t(170, 236, 'meter feil', 'midt liten dempet')}
        <path class="f-tema" d="M44 146c-22-30-24-36-24-48a24 24 0 0 1 48 0c0 12-2 18-24 48z"/><circle cx="44" cy="97" r="9" class="f-flate"/>${t(20, 66, 'her er du')}
        <g data-g><path class="f-glimt" stroke="var(--blekk)" stroke-width="2.5" d="M44 146c-22-30-24-36-24-48a24 24 0 0 1 48 0c0 12-2 18-24 48z"/><circle cx="44" cy="97" r="8" class="f-blekk"/></g><text data-t y="28" class="t midt"></text>`,
      interaktiv({ flate, styring }) {
        const g = flate.querySelector('[data-g]'), tx = flate.querySelector('[data-t]');
        glider(styring, { etikett: 'Klokkefeil', min: 0, max: 3, steg: 0.1, verdi: 1, vis: (v) => `${tall(v, 1)} milliondels s`, ved: (v) => {
          g.setAttribute('transform', `translate(${v * 84} 0)`);
          tx.setAttribute('x', Math.min(262, Math.max(98, 44 + v * 84))); tx.textContent = `avstanden bommer med ${tall(v * 300)} m`;
        } });
      },
    },
    {
      tittel: 'Alltid noen over deg',
      tekst: 'Minst 24 satellitter går i bane rundt 20 000 kilometer over bakken. Banene er lagt slik at du ser minst fire fra nesten overalt.',
      alt: 'Jorden med baner rundt seg. Fire av satellittene er over horisonten til en person på overflaten.',
      bilde: `<path class="f-mellom" opacity=".5" d="M0 0H340V114H0z"/><circle cx="170" cy="150" r="99" class="s-tema" stroke-width="2.5" stroke-dasharray="5 7"/><circle cx="170" cy="150" r="36" class="f-tema"/>
        <path class="s-blekk" stroke-width="2" d="M4 114h332"/><circle cx="170" cy="113" r="6" class="f-blekk"/>
        ${[30, 62, 105, 146, 195, 232, 270, 310, 345].map((g, i) => { const v = -g * Math.PI / 180, x = 170 + 99 * Math.cos(v), y = 150 + 99 * Math.sin(v); return `<g class="inn" ${n(i * 0.3)}><circle cx="${x}" cy="${y}" r="10" class="${y < 114 ? 'f-glimt' : 'f-dempet'}"/>${y < 114 ? `<path class="s-blekk" stroke-width="2" d="M${x} ${y + 10}L170 112"/>` : ''}</g>`; }).join('')}
        ${t(12, 24, 'over horisonten')}${t(12, 248, 'bak jorden', 'liten dempet')}`,
    },
    {
      merke: 'Prøv i dag',
      tittel: 'Se usikkerheten i kartet',
      tekst: 'Åpne et kart ute i åpent terreng, og så tett ved et høyt hus. Hus stenger for signaler. Se om den lyse sirkelen rundt deg vokser.',
      alt: 'I åpent terreng er sirkelen rundt punktet liten. Mellom høye hus blokkeres signaler og sirkelen er stor.',
      bilde: `${t(84, 26, 'åpent', 'midt')}${t(256, 26, 'mellom hus', 'midt')}<path class="s-mellom" stroke-width="2" d="M170 14v232"/>
        ${pil(40, 48, 72, 128, 'c-tema', 0)}${pil(84, 44, 84, 124, 'c-tema', 0.4)}${pil(128, 48, 96, 128, 'c-tema', 0.8)}
        <circle cx="84" cy="170" r="24" class="f-mellom"/><circle cx="84" cy="170" r="9" class="f-glimt"/>
        <g class="inn" ${n(2)}><circle cx="256" cy="162" r="50" class="f-mellom"/></g><path class="f-blekk" d="M182 84h36v130h-36zM294 70h36v144h-36z"/><circle cx="256" cy="162" r="9" class="f-glimt"/>
        ${pil(256, 44, 256, 124, 'c-tema', 1)}<path class="s-tema" stroke-width="3" d="M184 42l14 36"/><path class="s-tema" stroke-width="3" d="M328 38l-13 28"/>
        ${t(84, 240, 'sikrere', 'midt liten')}${t(256, 240, 'mer usikkert', 'midt liten')}`,
    },
  ],
  quiz: [
    { sporsmal: 'Hvordan finner mobilen avstanden til en satellitt?', svar: [
      { tekst: 'Den måler hvor lang tid signalet brukte', riktig: true, hvorfor: 'Reisetid ganget med lysets fart gir avstanden.' },
      { tekst: 'Den sender signal opp og venter på svar', hvorfor: 'Mobilen bare lytter. Satellittene svarer ikke enkeltpersoner.' },
      { tekst: 'Satellitten tar bilde av mobilen', hvorfor: 'GPS-satellitter sender radiosignaler. De ser ikke etter deg.' },
    ] },
    { sporsmal: 'Hva brukes den fjerde satellitten til?', svar: [
      { tekst: 'Å rette feilen i mobilens klokke', riktig: true, hvorfor: 'Tre avstander gir stedet, den fjerde avslører klokkefeilen.' },
      { tekst: 'Å ha en i reserve', hvorfor: 'Den trengs i selve utregningen, fordi klokken i mobilen ikke er god nok.' },
      { tekst: 'Å sende kartet til deg', hvorfor: 'Kartet ligger på mobilen eller hentes fra nettet, ikke fra GPS.' },
    ] },
    { sporsmal: 'Klokken bommer med to milliondels sekunder. Hvor stor blir feilen?', svar: [
      { tekst: 'Omtrent 600 meter', riktig: true, hvorfor: 'Lyset rekker 300 meter på en milliondels sekund, altså 600 på to.' },
      { tekst: 'Omtrent 2 meter', hvorfor: 'Lyset er mye raskere. Det bruker bare noen milliarddels sekunder på to meter.' },
      { tekst: 'Omtrent 600 kilometer', hvorfor: 'Det ville krevd en feil på to tusendels sekunder.' },
    ] },
  ],
};
