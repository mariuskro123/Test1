import { t, n, pil, boks, person, glider, utfall } from '../js/tegn.js';

const FARGER = ['#E5484D', '#F08A24', '#F2C230', '#3DA35D', '#2F7FE0', '#7B4FD0'];
const BLA = '#2F7FE0', ROD = '#E5484D', FIOLETT = '#7B4FD0';
const bolge = (x0, x1, y, lengde, h) => { let d = `M${x0} ${y}`; for (let x = x0, s = 1; x < x1; x += lengde / 2, s = -s) d += `q${lengde / 4} ${-h * s} ${lengde / 2} 0`; return d; };
const strek = (d, farge, b, i = null) => `<path d="${d}" fill="none" stroke="${farge}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round" ${i === null ? '' : `class="tegnes" pathLength="1" ${n(i)}`}/>`;
const sol = (x, y, r = 24) => `<circle cx="${x}" cy="${y}" r="${r}" class="f-glimt"/>`;
const molekyler = [[120, 50], [160, 110], [215, 60], [250, 140], [130, 175], [195, 195], [285, 90], [235, 215], [90, 120]];

export default {
  taMed: 'På neste klare dag: Se rett opp, og så mot horisonten. Himmelen er oftest blekest nederst. Der har lyset gått gjennom mye mer luft. Se aldri rett på solen.',
  sikkerhet: { niva: 'solid', tekst: 'Forklaringen er godt etablert fysikk og kalles Rayleigh-spredning. Tegningene er forenklet: Lys er ikke små baller, og lengdene er ikke i riktig skala.' },
  kilder: [
    { navn: 'NASA Space Place: Why Is the Sky Blue?', url: 'https://spaceplace.nasa.gov/blue-sky/en/', kontroll: 'sok' },
    { navn: 'NOAA: Why Is the Sky Blue?', url: 'https://www.nesdis.noaa.gov/about/k-12-education/atmosphere/why-the-sky-blue', kontroll: 'sok' },
  ],
  kort: [
    {
      tittel: 'Hvitt lys er mange farger',
      tekst: 'Sollys ser hvitt ut, men er en blanding av alle regnbuens farger. Et glassprisme bøyer fargene ulikt og skiller dem fra hverandre.',
      alt: 'En hvit lysstråle går inn i et prisme og kommer ut som seks fargede stråler.',
      bilde: `${sol(34, 172, 22)}<path class="s-blekk" stroke-width="10" d="M64 164L142 138"/><path stroke="#fff" fill="none" stroke-width="6" stroke-linecap="round" d="M64 164L142 138"/>
        ${FARGER.map((f, i) => strek(`M186 ${122 + i * 4}L322 ${76 + i * 27}`, f, 11, 1 + i * 0.3)).join('')}
        <path class="f-flate s-blekk" style="fill:var(--flate)" stroke-width="4" d="M166 60l58 118H108z" opacity=".93"/>${t(166, 206, 'prisme', 'midt')}`,
    },
    {
      tittel: 'Blått svinger tettere enn rødt',
      tekst: 'Lys brer seg som bølger. Avstanden mellom bølgetoppene avgjør fargen. Blått lys har korte bølger, rødt lys har lange.',
      alt: 'To bølger over hverandre. Den røde har lang avstand mellom toppene, den blå har kort avstand.',
      bilde: `${t(20, 34, 'Rødt', 'middels')}${strek(bolge(20, 270, 78, 74, 50), ROD, 6, 0)}
        ${t(20, 148, 'Blått', 'middels')}${strek(bolge(20, 318, 192, 46, 50), BLA, 6, 2)}
        <g class="inn" ${n(5)}><path class="s-blekk" stroke-width="3" d="M38.5 112v10h74v-10M31.5 226v10h46v-10"/>${t(122, 124, 'lang bølge')}${t(88, 240, 'kort bølge')}</g>`,
    },
    {
      tittel: 'Luften kaster blått til siden',
      tekst: 'Luftmolekylene er mye mindre enn lysbølgene. Da sprer de korte bølger langt mer enn lange. Rødt går stort sett rett fram, blått sendes i alle retninger.',
      alt: 'Rødt lys går rett gjennom luften. Blått lys treffer et molekyl og spres i alle retninger.',
      bilde: `${strek('M16 62H322', ROD, 7, 0)}<circle cx="172" cy="62" r="11" class="f-blekk"/>
        ${strek('M16 172H150', BLA, 7, 1)}${[0, 45, 90, 135, 180, 225, 270, 315].map((g) => { const v = (g + 22) * Math.PI / 180, c = Math.cos(v), s = Math.sin(v); return strek(`M${172 + 20 * c} ${172 + 20 * s}L${172 + 66 * c} ${172 + 66 * s}`, BLA, 6, 4); }).join('')}
        <circle cx="172" cy="172" r="11" class="f-blekk"/>${t(196, 98, 'molekyl', 'liten')}${t(16, 40, 'rødt', 'liten')}${t(16, 150, 'blått', 'liten')}`,
    },
    {
      tittel: 'Blått fra alle kanter',
      tekst: 'Det spredte blå lyset kastes videre fra molekyl til molekyl. Noe treffer øyet ditt fra alle deler av himmelen. Derfor ser hele himmelen blå ut.',
      alt: 'En person ser opp. Blått lys kommer mot øyet fra molekyler over hele himmelen, ikke bare fra solen.',
      bilde: `${sol(38, 38, 22)}<path class="s-blekk" stroke-width="3" d="M14 244h312"/>${person(170, 244, 'f-tema', 1.1)}
        ${[[52, 128], [96, 66], [170, 36], [244, 66], [290, 128]].map(([x, y], i) => `${strek(`M58 ${44 + i * 2}L${x} ${y}`, '#F2C230', 2.5)}<circle cx="${x}" cy="${y}" r="8" class="f-blekk"/>${strek(`M${x + (170 - x) * 0.13} ${y + (204 - y) * 0.13}L${x + (170 - x) * 0.8} ${y + (204 - y) * 0.8}`, BLA, 6, 1 + i * 0.7)}`).join('')}`,
    },
    {
      tittel: 'Lang vei gir rød sol',
      tekst: 'Dra solen ned. Når den står lavt, må lyset gjennom mye mer luft. Det blå spres bort underveis, og det røde når fram.',
      alt: 'Solen flyttes med glidebryteren. Når den går ned, blir lysets vei gjennom luften lengre og himmelen rødere.',
      bilde: `<path data-himmel d="M-44 240A214 200 0 0 1 384 240z"/><path class="s-dempet striplet" stroke-width="2.5" d="M-44 240A214 200 0 0 1 384 240"/>${t(334, 26, 'luftlaget', 'slutten liten')}
        <path data-vei fill="none" stroke-width="8" stroke-linecap="round"/><circle data-sol r="21"/>
        <rect x="0" y="240" width="340" height="20" class="f-blekk"/>${person(240, 240, 'f-blekk', 0.8)}`,
      interaktiv({ flate, styring }) {
        const q = (s) => flate.querySelector(s);
        const bland = (a, b, p) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * p)).join(',')})`;
        const ut = {};
        const si = (h) => ut.si?.(h > 60 ? 'Kort vei. Solen ser nesten hvit ut, og himmelen er blå.' : h > 20 ? 'Lengre vei. Mer av det blå er borte, og solen blir gulere.' : 'Svært lang vei. Mest rødt og oransje når fram til deg.');
        glider(styring, { etikett: 'Solens høyde', min: 0, max: 90, steg: 1, verdi: 80, vis: (v) => `${v}°`, ved: (h) => {
          const v = (h * Math.PI) / 180, p = Math.min(1, Math.max(0, (60 - h) / 55)) ** 1.3;
          const ox = 240, oy = 206, x = ox - 216 * Math.cos(v), y = oy - 178 * Math.sin(v);
          const farge = p < 0.5 ? bland([255, 236, 170], [250, 180, 50], p * 2) : bland([250, 180, 50], [214, 62, 40], p * 2 - 1);
          q('[data-sol]').setAttribute('cx', x); q('[data-sol]').setAttribute('cy', y); q('[data-sol]').setAttribute('fill', farge);
          // Den delen av strålen som ligger inne i luftlaget (ellipsen).
          let i0 = 0;
          for (let i = 100; i >= 0; i--) { const px = ox + (x - ox) * i / 100, py = oy + (y - oy) * i / 100; if (((px - 170) / 214) ** 2 + ((py - 240) / 200) ** 2 < 1) { i0 = i / 100; break; } }
          q('[data-vei]').setAttribute('d', `M${ox + (x - ox) * i0} ${oy + (y - oy) * i0}L${ox} ${oy}`); q('[data-vei]').setAttribute('stroke', farge);
          q('[data-himmel]').setAttribute('fill', bland([116, 176, 240], [244, 170, 132], p));
          si(h);
        } });
        ut.si = utfall(styring, 'Kort vei. Solen ser nesten hvit ut, og himmelen er blå.');
      },
    },
    {
      tittel: 'Hvorfor ikke fiolett?',
      tekst: 'Fiolett har enda kortere bølger og spres mer enn blått. Men noe stoppes høyt i atmosfæren, og øynene våre er mindre følsomme for fiolett.',
      alt: 'To striper viser hvor mye som blir igjen av fiolett og blått. Fiolett starter størst, men ender minst.',
      bilde: `${t(20, 28, 'Spres i luften', 'liten')}${t(20, 118, 'Når ned hit', 'liten')}${t(20, 208, 'Øyet oppfatter', 'liten')}
        ${[[36, 270, 210], [126, 205, 195], [216, 60, 172]].map(([y, f, b], i) => `<g class="voks-x" ${n(i * 1.6)}><rect x="20" y="${y}" width="${f}" height="17" rx="4" fill="${FIOLETT}"/><rect x="20" y="${y + 20}" width="${b}" height="17" rx="4" fill="${BLA}"/></g>`).join('')}
        ${t(320, 28, 'skisse, ikke målte tall', 'liten slutten dempet')}`,
    },
    {
      merke: 'Prøv på neste klare dag',
      tittel: 'Se opp, så mot horisonten',
      tekst: 'Himmelen er oftest blekest nederst. Der har lyset gått gjennom mye mer luft, og fargene er blandet på nytt. Se aldri rett på solen.',
      alt: 'En himmel som er dypblå øverst og blek ved horisonten. En kort pil peker opp og en lang pil peker ut.',
      bilde: `${['#3F83DD', '#639BE4', '#88B5EB', '#AFCEF1', '#D3E4F5'].map((f, i) => `<rect x="0" y="${8 + i * 44}" width="340" height="44.5" fill="${f}"/>`).join('')}<rect y="228" width="340" height="28" class="f-blekk"/>
        <g transform="translate(60 228)" fill="#1A2030"><circle cx="0" cy="-34" r="11"/><path d="M-17 0v-4a17 17 0 0 1 34 0v4z"/></g>
        <g style="color:#1A2030">${pil(60, 172, 60, 60, '', 1)}${pil(84, 194, 312, 194, '', 2)}</g>
        <g class="inn" ${n(2)}><text x="76" y="78" class="t" style="fill:#1A2030">lite luft, dyp blå</text></g><g class="inn" ${n(3)}><text x="312" y="180" class="t slutten" style="fill:#1A2030">mye luft, blek farge</text></g>`,
    },
  ],
  quiz: [
    { sporsmal: 'Hvorfor er himmelen blå om dagen?', svar: [
      { tekst: 'Luften sprer blått lys mer enn rødt', riktig: true, hvorfor: 'Korte bølger spres mest, så blått når øyet fra hele himmelen.' },
      { tekst: 'Himmelen speiler havet', hvorfor: 'Himmelen er like blå langt fra havet. Fargen oppstår i luften.' },
      { tekst: 'Luft er et blått stoff', hvorfor: 'Luften i et rom er gjennomsiktig. Det er spredning av sollys som gir fargen.' },
    ] },
    { sporsmal: 'Hvorfor blir solen rødere når den går ned?', svar: [
      { tekst: 'Lyset går gjennom mer luft, og det blå spres bort', riktig: true, hvorfor: 'Jo lengre vei, desto mindre blått er igjen når lyset når deg.' },
      { tekst: 'Solen blir kaldere om kvelden', hvorfor: 'Solen endrer seg ikke. Et annet sted på jorden står den høyt på samme tid.' },
      { tekst: 'Rødt lys spres mest', hvorfor: 'Omvendt. Rødt spres minst, og derfor kommer det gjennom.' },
    ] },
    { sporsmal: 'Fiolett spres mer enn blått. Hvorfor ser vi likevel blått?', svar: [
      { tekst: 'Øynene er mindre følsomme for fiolett', riktig: true, hvorfor: 'I tillegg når mindre fiolett ned til oss.' },
      { tekst: 'Sollys inneholder ikke fiolett', hvorfor: 'Det gjør det. Du kan se fiolett i en regnbue.' },
      { tekst: 'Fiolett har lengre bølger enn blått', hvorfor: 'Fiolett har kortere bølger. Derfor spres det mest.' },
    ] },
  ],
};
