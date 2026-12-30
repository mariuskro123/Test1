import { t, n, pil, boks, glider, utfall, kr } from '../js/tegn.js';

const seddel = (x, y, tekst, i, kl = 'f-tema') => `<g class="inn" ${n(i)}>${boks(x, y, 112, 58, kl, 8)}<circle cx="${x + 56}" cy="${y + 29}" r="21" class="f-flate" opacity=".22"/>${t(x + 56, y + 36, tekst, 'middels midt paa-tema')}</g>`;
const prikker = Array.from({ length: 100 }, (_, i) => `<circle cx="${82 + (i % 10) * 19.5}" cy="${22 + Math.floor(i / 10) * 19.5}" r="7" class="${i < 94 ? 'f-tema' : 'f-mellom'}"/>`).join('');

export default {
  taMed: 'Nøler du med å kvitte deg med noe? Spør: «Ville jeg skaffet meg dette i dag?» Da vurderer du tingen, ikke bare tapet.',
  sikkerhet: { niva: 'blandet', tekst: 'Mønstrene fra den klassiske studien er gjentatt i mange land. Hvor sterk effekten er, og om den gjelder i alle situasjoner, er forskere fortsatt uenige om.' },
  kilder: [
    { navn: 'Ruggeri m.fl. (2020): Replicating patterns of prospect theory. Nature Human Behaviour', url: 'https://research.vu.nl/en/publications/replicating-patterns-of-prospect-theory-for-decision-under-risk/', kontroll: 'sok' },
    { navn: 'Gal og Rucker (2018): The Loss of Loss Aversion. Journal of Consumer Psychology', url: 'https://papers.ssrn.com/abstract=3049660', kontroll: 'sok' },
  ],
  kort: [
    {
      tittel: 'Like mye penger, to følelser',
      tekst: 'Du finner 500 kroner i en gammel jakke. Dagen etter mister du 500 kroner. Regnestykket går i null. Kjennes det også som null?',
      alt: 'En vekt står i balanse med pluss 500 kroner på den ene siden og minus 500 kroner på den andre.',
      bilde: `<path class="s-blekk" stroke-width="5" d="M170 92v122M126 218h88"/><path class="s-blekk" stroke-width="5" d="M74 92h192"/>
        <circle cx="170" cy="92" r="9" class="f-glimt"/>
        <path class="s-blekk" stroke-width="2.5" d="M74 92l-46 62M74 92l46 62M266 92l-46 62M266 92l46 62"/>
        <path class="f-blekk" d="M18 154h112a56 22 0 0 1-112 0zM210 154h112a56 22 0 0 1-112 0z"/>
        ${seddel(18, 94, '+500', 0)}${seddel(210, 94, '−500', 1, 'f-dempet')}
        <g class="inn" ${n(3)}>${t(170, 48, '= 0 kr', 'stor midt')}</g>`,
    },
    {
      tittel: 'Ville du veddet?',
      tekst: 'Vi kaster mynt. Den ene siden: Du taper 100 kroner. Den andre: Du vinner beløpet under. Dra til du ville sagt ja.',
      alt: 'To søyler fra en nullinje. Tapet på 100 kroner peker ned. Gevinsten peker opp og endres med glidebryteren.',
      bilde: `<path class="s-blekk" stroke-width="3" d="M40 178h260"/>
        ${boks(72, 178, 74, 38, 'f-dempet', 0)}${t(109, 238, '−100 kr', 'midt')}
        <rect data-vinn x="194" width="74" class="f-tema"/><text data-tekst x="231" class="t midt"></text>
        ${t(109, 166, 'Mynt', 'midt dempet')}${t(231, 200, 'Krone', 'midt dempet')}`,
      interaktiv({ flate, styring }) {
        const s = flate.querySelector('[data-vinn]'), tx = flate.querySelector('[data-tekst]');
        let si;
        const oppdater = (v) => {
          const h = v * 0.38;
          s.setAttribute('y', 178 - h); s.setAttribute('height', h);
          tx.setAttribute('y', 168 - h); tx.textContent = `+${kr(v)}`;
          const snitt = (v - 100) / 2;
          si?.(snitt === 0 ? 'Over mange kast går dette i null.' : `Over mange kast tjener du i snitt ${kr(snitt)} per kast. Ville du likevel nølt?`);
        };
        glider(styring, { etikett: 'Mulig gevinst', min: 100, max: 400, steg: 10, verdi: 100, vis: kr, ved: oppdater });
        si = utfall(styring);
        oppdater(100);
      },
    },
    {
      tittel: 'Tapet får ekstra vekt',
      tekst: 'Alt over 100 kroner lønner seg i snitt. Likevel takker mange nei til å vinne 120 mot å tape 100. Det mulige tapet veier tyngre enn tallet tilsier.',
      alt: 'En vekt der et tap på 100 kroner drar vektskålen ned, selv om gevinsten på den andre siden er 120 kroner.',
      bilde: `<path class="s-blekk" stroke-width="5" d="M170 80v136M126 220h88"/>
        <g class="inn" ${n(0)}><path class="s-blekk" stroke-width="5" d="M76 112L264 48"/><circle cx="170" cy="80" r="9" class="f-glimt"/>
        <path class="s-blekk" stroke-width="2.5" d="M76 112l-42 62M76 112l42 62M264 48l-42 62M264 48l42 62"/>
        <path class="f-blekk" d="M24 174h104a52 20 0 0 1-104 0zM212 110h104a52 20 0 0 1-104 0z"/></g>
        <g class="inn" ${n(1)}><circle cx="76" cy="141" r="33" class="f-tema"/>${t(76, 147, '−100', 'middels midt paa-tema')}</g>
        <g class="inn" ${n(1)}><circle cx="264" cy="85" r="25" class="f-mellom"/>${t(264, 90, '+120', 'midt')}</g>
        <g class="inn" ${n(2)}>${t(76, 226, 'kjennes', 'midt')}${t(76, 244, 'tyngst', 'midt')}</g>`,
    },
    {
      tittel: 'Like langt til siden, ulikt i høyden',
      tekst: 'Kahneman og Tversky beskrev mønsteret i 1979. Går du like langt mot tap som mot gevinst, faller kurven for opplevd verdi mer enn den stiger.',
      alt: 'En kurve for opplevd verdi. Et like stort skritt mot høyre løfter kurven litt, mens et skritt mot venstre senker den mye.',
      bilde: `<path class="s-dempet" stroke-width="2" d="M20 118h300M170 14v232"/>
        ${t(320, 138, 'gevinst', 'liten slutten dempet')}${t(20, 110, 'tap', 'liten dempet')}${t(178, 24, 'opplevd verdi', 'liten dempet')}
        <path class="s-tema tegnes" pathLength="1" stroke-width="6" d="M50 236C78 222 146 196 170 118C188 84 236 66 310 58"/>
        <g class="inn" ${n(4)}><path class="s-blekk" stroke-width="7" d="M250 118V71"/>${t(262, 101, '+ litt', 'middels')}</g>
        <g class="inn" ${n(5)}><path class="s-glimt" stroke-width="9" d="M90 118v98"/>${t(80, 170, '− mye', 'middels slutten')}</g>`,
    },
    {
      tittel: 'Forventningen flytter nullpunktet',
      tekst: 'To kolleger får 800 kroner i bonus. Den ene ventet ingenting og gleder seg. Den andre ventet 1000 og kjenner et tap. Beløpet er likt, utgangspunktet er ulikt.',
      alt: 'To like søyler på 800 kroner. Den ene ligger over forventningen på null, den andre under forventningen på 1000.',
      bilde: `<g class="voks" ${n(0)}>${boks(52, 78, 82, 140, 'f-tema', 0)}</g><g class="voks" ${n(0)}>${boks(206, 78, 82, 140, 'f-tema', 0)}</g>
        ${t(93, 156, '800', 'stor midt paa-tema')}${t(247, 156, '800', 'stor midt paa-tema')}
        <g class="inn" ${n(2)}><path class="s-glimt" stroke-width="6" d="M34 218h118"/>${t(93, 244, 'ventet 0', 'midt')}</g>
        <g class="inn" ${n(2)}><path class="s-glimt" stroke-width="6" d="M188 43h118"/>${t(247, 30, 'ventet 1000', 'midt')}</g>
        ${pil(24, 206, 24, 88, 'c-blekk', 3)}${pil(316, 50, 316, 76, 'c-blekk', 3)}
        <g class="inn" ${n(4)}>${t(93, 66, 'gevinst', 'midt tema')}${t(247, 66, 'tap', 'midt tema')}</g>`,
    },
    {
      merke: 'Hvor sikkert er det?',
      tittel: 'Mønsteret holdt, men svakere',
      tekst: 'I 2020 ble studien gjentatt med over 4000 deltakere i 19 land. 94 prosent av testene ga samme mønster, ofte svakere. Forskere er uenige om hvor allment tapsaversjon gjelder.',
      alt: 'Hundre prikker, der 94 er fylt. De viser andelen av testene som ga samme mønster.',
      bilde: `<g class="inn">${prikker}</g><g class="inn" ${n(2)}>${t(170, 244, '94 prosent av testene ga samme mønster', 'midt')}</g>`,
    },
    {
      merke: 'Prøv i dag',
      tittel: 'Snu spørsmålet',
      tekst: 'Nøler du med å kvitte deg med noe? Spør: «Ville jeg skaffet meg dette i dag?» Da vurderer du tingen, ikke bare tapet.',
      alt: 'En genser med to spørsmål. Spørsmålet om å miste den er strøket ut, spørsmålet om å skaffe den i dag er framhevet.',
      bilde: `<path class="f-tema" d="M138 34l-40 20-22 52 28 12 10-22v78h112V96l10 22 28-12-22-52-40-20a32 22 0 0 1-64 0z"/>
        <g class="inn" ${n(1)}>${boks(12, 194, 142, 46, 'f-flate', 14)}${t(83, 222, 'Vil jeg miste den?', 'midt liten dempet')}<path class="s-blekk" stroke-width="2.5" d="M24 218h118"/></g>
        ${pil(160, 217, 178, 217, 'c-blekk', 2)}
        <g class="inn" ${n(3)}>${boks(186, 190, 144, 54, 'f-glimt', 14)}${t(258, 213, 'Ville jeg skaffet', 'midt liten paa-glimt')}${t(258, 231, 'den i dag?', 'midt liten paa-glimt')}</g>`,
    },
  ],
  quiz: [
    { sporsmal: 'Hva er tapsaversjon?', svar: [
      { tekst: 'At tap oppleves sterkere enn like store gevinster', riktig: true, hvorfor: 'Beløpet er likt, men tapet får mer vekt når vi vurderer det.' },
      { tekst: 'At vi alltid unngår risiko', hvorfor: 'Nei. Noen tar til og med større risiko for å slippe unna et tap.' },
      { tekst: 'At vi taper oftere enn vi vinner', hvorfor: 'Det handler om opplevelsen av tap, ikke hvor ofte de skjer.' },
    ] },
    { sporsmal: 'Et myntkast gir deg enten 130 kroner eller et tap på 100. Hva blir snittet per kast over mange kast?', svar: [
      { tekst: 'Pluss 15 kroner', riktig: true, hvorfor: '130 minus 100 er 30. Fordelt på to like sannsynlige utfall blir det 15.' },
      { tekst: 'Null kroner', hvorfor: 'Det ville krevd at gevinsten også var 100 kroner.' },
      { tekst: 'Minus 100 kroner', hvorfor: 'Det er det verste utfallet i ett kast, ikke snittet.' },
    ] },
    { sporsmal: 'Du får 800 kroner, men kjenner deg skuffet. Hva kan forklare det?', svar: [
      { tekst: 'Du hadde ventet mer', riktig: true, hvorfor: 'Vi måler mot et utgangspunkt. Under forventningen kjennes det som et tap.' },
      { tekst: 'At 800 kroner er et tap i seg selv', hvorfor: 'Du har fått mer penger enn du hadde. Det er sammenligningen som skuffer.' },
      { tekst: 'At store beløp aldri gleder', hvorfor: 'Den som ikke ventet noe, kan bli glad for nøyaktig samme beløp.' },
    ] },
  ],
};
