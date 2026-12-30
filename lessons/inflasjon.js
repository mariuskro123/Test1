import { t, n, pil, boks, glider, utfall, kr, tall } from '../js/tegn.js';

const bolle = (x, y, i, kl = 'f-tema') => `<g class="inn" ${n(i)}><path class="${kl}" d="M${x - 23} ${y + 12}a23 25 0 0 1 46 0a6 6 0 0 1-6 6h-34a6 6 0 0 1-6-6z"/><path class="s-glimt" stroke-width="3" d="M${x - 9} ${y - 2}l5-5M${x + 5} ${y - 1}l5-5"/></g>`;
const lapp = (x, y) => `${boks(x, y, 74, 42, 'f-blekk', 6)}<text x="${x + 37}" y="${y + 27}" class="t midt" style="fill:var(--bunn)">100 kr</text>`;

export default {
  taMed: 'Finn en gammel kvittering eller ordrebekreftelse. Se hva én av varene koster nå. Del økningen på den gamle prisen, så har du prisveksten i prosent.',
  sikkerhet: { niva: 'solid', tekst: 'Definisjonen og målemetoden er godt etablert. Hva som skaper inflasjon i en bestemt periode, er økonomer oftere uenige om. Tallene i eksemplene er oppdiktet for å vise prinsippet.' },
  kilder: [
    { navn: 'Norges Bank: Inflasjon, kort forklart', url: 'https://www.norges-bank.no/kort-forklart/inflasjon/', kontroll: 'sok' },
    { navn: 'Statistisk sentralbyrå: Konsumprisindeksen', url: 'https://www.ssb.no/priser-og-prisindekser/konsumpriser/statistikk/konsumprisindeksen', kontroll: 'sok' },
  ],
  kort: [
    {
      tittel: 'Samme seddel, færre boller',
      tekst: 'En bolle koster 20 kroner. Du får fem for hundrelappen. Så øker prisen til 25, og du får fire. Seddelen er lik, men kjøper mindre.',
      alt: 'En hundrelapp gir fem boller i den øverste raden og fire i den nederste.',
      bilde: `${t(12, 30, 'før: 20 kr per bolle')}${lapp(12, 48)}${[0, 1, 2, 3, 4].map((i) => bolle(113 + i * 49, 70, i * 0.4)).join('')}
        <path class="s-mellom" stroke-width="2" d="M12 124h316"/>${t(12, 158, 'nå: 25 kr per bolle')}${lapp(12, 176)}${[0, 1, 2, 3].map((i) => bolle(113 + i * 49, 198, 3 + i * 0.4)).join('')}
        <g class="inn" ${n(5)}><path class="s-dempet striplet" stroke-width="3" d="M287 210a22 24 0 0 1 44 0"/><path class="s-dempet striplet" stroke-width="3" d="M289 216h40"/></g>`,
    },
    {
      tittel: 'Én dyr vare er ikke nok',
      tekst: 'Noen priser stiger, andre faller. Inflasjon betyr at prisene samlet sett går opp. Én dyrere vare er ikke nok alene.',
      alt: 'Fem varer med ulik prisendring, både opp og ned. En gul linje viser at snittet er litt over null.',
      bilde: `<path class="s-blekk" stroke-width="2.5" d="M16 160h308"/>
        ${[['kaffe', 9], ['klær', -2], ['strøm', -5], ['buss', 5], ['brød', 3]].map(([s, v], i) => `<g class="inn" ${n(i * 0.6)}>${boks(28 + i * 60, v > 0 ? 160 - v * 10 : 160, 42, Math.abs(v) * 10, v > 0 ? 'f-tema' : 'f-dempet', 0)}${t(49 + i * 60, v > 0 ? 152 - v * 10 : 178 - v * 10, `${v > 0 ? '+' : '−'}${Math.abs(v)} %`, 'midt liten')}${t(49 + i * 60, 252, s, 'midt liten')}</g>`).join('')}
        <g class="inn" ${n(5)}><path class="s-glimt" stroke-width="5" d="M16 140h308"/>${boks(140, 20, 184, 30, 'f-glimt', 8)}${t(232, 40, 'snitt her: +2 %', 'midt paa-glimt')}</g>`,
    },
    {
      tittel: 'Store utgifter teller mest',
      tekst: 'Statistisk sentralbyrå følger prisene på varer og tjenester vi kjøper. Det vi bruker mest penger på, veier tyngst. Dyrere bolig betyr mer enn dyrere salt.',
      alt: 'Bolig er en bred blokk og salt en smal. Begge blir ti prosent dyrere, men boligblokken gir mye større økning.',
      bilde: `${t(20, 30, 'Begge blir 10 % dyrere')}
        ${boks(20, 96, 190, 118, 'f-tema', 0)}${t(115, 160, 'bolig', 'middels midt paa-tema')}<g class="voks" ${n(1)}>${boks(20, 72, 190, 24, 'f-glimt', 0)}</g>
        ${boks(270, 96, 12, 118, 'f-tema', 0)}<g class="voks" ${n(1)}>${boks(270, 72, 12, 24, 'f-glimt', 0)}</g>
        ${t(115, 238, 'mye av budsjettet', 'midt liten')}${t(276, 238, 'salt: svært lite', 'midt liten')}
        <g class="inn" ${n(3)}>${t(115, 62, 'merkes godt', 'midt')}${t(276, 62, 'merkes knapt', 'midt')}</g>`,
    },
    {
      tittel: 'Tusenlappen i skuffen',
      tekst: 'Du gjemmer 1000 kroner mens prisene stiger. Dra og se hvor mye du kan kjøpe for pengene senere.',
      alt: 'To søyler: beløpet på sedlene er alltid 1000 kroner, mens det pengene kan kjøpe krymper med glidebryterne.',
      bilde: `<path class="s-blekk" stroke-width="2.5" d="M30 218h280"/>${boks(50, 48, 96, 170, 'f-dempet', 0)}${t(98, 138, '1000 kr', 'middels midt paa-tema')}${t(98, 242, 'står på sedlene', 'midt liten')}
        <rect x="194" y="48" width="96" height="170" class="s-dempet striplet" stroke-width="2"/><rect data-s x="194" width="96" class="f-tema"/><text data-v x="242" class="t middels midt"></text>${t(242, 242, 'kan kjøpe for', 'midt liten')}`,
      interaktiv({ flate, styring }) {
        const s = flate.querySelector('[data-s]'), tx = flate.querySelector('[data-v]');
        let ar = 10, p = 3, si;
        const tegn = () => {
          const v = 1000 / (1 + p / 100) ** ar, h = v * 0.17;
          s.setAttribute('y', 218 - h); s.setAttribute('height', h);
          tx.textContent = kr(v); tx.setAttribute('y', 218 - h - 9);
          if (p === 0) tx.setAttribute('y', 40);
          si?.(p === 0 ? 'Uten prisvekst beholder pengene hele kjøpekraften.' : `Det som koster 1000 kroner i dag, koster ${kr(1000 * (1 + p / 100) ** ar)} om ${ar} år.`);
        };
        glider(styring, { etikett: 'Prisvekst i året', min: 0, max: 10, verdi: p, vis: (v) => `${v} %`, ved: (v) => { p = v; tegn(); } });
        glider(styring, { etikett: 'Tid', min: 1, max: 30, verdi: ar, vis: (v) => `${v} år`, ved: (v) => { ar = v; tegn(); } });
        si = utfall(styring); tegn();
      },
    },
    {
      tittel: 'Mer på konto, mindre i kurven',
      tekst: 'Kontoen gir 3 prosent rente, men prisene stiger 4. Du får flere kroner, men de rekker litt kortere. Forskjellen mellom rente og prisvekst avgjør.',
      alt: 'To søyler etter ett år. Kontoen har vokst til 1030, men varene som kostet 1000 koster nå 1040.',
      bilde: `<path class="s-blekk" stroke-width="2.5" d="M30 214h280"/>
        ${boks(50, 94, 96, 120, 'f-tema', 0)}${boks(194, 94, 96, 120, 'f-dempet', 0)}${t(98, 160, '1000', 'middels midt paa-tema')}${t(242, 160, '1000', 'middels midt paa-tema')}
        <g class="voks" ${n(1)}>${boks(50, 64, 96, 30, 'f-mellom', 0)}</g><g class="voks" ${n(2)}>${boks(194, 54, 96, 40, 'f-mellom', 0)}</g>
        <g class="inn" ${n(2)}>${t(98, 84, '+30', 'midt')}${t(242, 80, '+40', 'midt')}</g>
        <g class="inn" ${n(4)}><path class="s-glimt" stroke-width="4" d="M146 64h48M146 54h48"/>${t(170, 38, 'mangler 10 kr', 'midt')}</g>
        ${t(98, 238, 'på kontoen', 'midt liten')}${t(242, 238, 'pris på varene', 'midt liten')}`,
    },
    {
      tittel: 'Hvorfor ikke null?',
      tekst: 'Norges Bank sikter mot prisvekst nær 2 prosent over tid. Høy prisvekst spiser kjøpekraft. Faller prisene, kan folk utsette kjøp.',
      alt: 'En skala for prisvekst. Under null er merket utsatte kjøp, rundt to prosent er målet, og høye tall er merket tapt kjøpekraft.',
      bilde: `${boks(20, 112, 78, 32, 'f-mellom', 0)}${boks(98, 112, 92, 32, 'f-tema', 0)}${boks(190, 112, 130, 32, 'f-dempet', 0)}
        ${[[98, '0 %'], [144, '2 %'], [305, '9 %']].map(([x, s]) => t(x, 166, s, 'midt')).join('')}
        <g class="inn" ${n(1)}><path class="f-glimt" d="M144 108l-15-26h30z"/>${boks(82, 42, 124, 36, 'f-glimt', 10)}${t(144, 66, 'målet', 'middels midt paa-glimt')}</g>
        <g class="inn" ${n(2)}>${t(20, 200, 'Prisene faller:')}${t(20, 220, 'kjøp utsettes', 'dempet')}</g><g class="inn" ${n(3)}>${t(320, 200, 'Prisene løper:', 'slutten')}${t(320, 220, 'pengene rekker kortere', 'slutten dempet')}</g>`,
    },
    {
      merke: 'Prøv i dag',
      tittel: 'Mål prisveksten selv',
      tekst: 'Finn en gammel kvittering. Se hva én av varene koster nå. Del økningen på den gamle prisen, så har du prisveksten i prosent.',
      alt: 'To kvitteringer. Varen kostet 40 kroner før og 46 nå. Seks delt på 40 er 15 prosent.',
      bilde: `${[[36, 'før', '40 kr', 0], [196, 'nå', '46 kr', 1]].map(([x, a, b, i]) => `<g class="inn" ${n(i)}><path class="f-flate" d="M${x} 24h108v128l-13.5-10-13.5 10-13.5-10-13.5 10-13.5-10-13.5 10-13.5-10-13.5 10z"/>${t(x + 54, 56, a, 'midt dempet')}<path class="s-mellom" stroke-width="3" d="M${x + 18} 72h72"/>${t(x + 54, 110, b, 'stor midt')}</g>`).join('')}
        ${pil(152, 86, 188, 86, 'c-blekk', 1)}<g class="inn" ${n(3)}>${boks(46, 178, 248, 58, 'f-glimt', 14)}${t(170, 214, '6 : 40 = 15 %', 'stor midt paa-glimt')}</g>`,
    },
  ],
  quiz: [
    { sporsmal: 'Hva betyr inflasjon?', svar: [
      { tekst: 'At prisene samlet sett stiger', riktig: true, hvorfor: 'Da kan du kjøpe mindre for samme beløp.' },
      { tekst: 'At én vare blir mye dyrere', hvorfor: 'Én vare kan stige mens andre faller. Inflasjon handler om helheten.' },
      { tekst: 'At renten på kontoen øker', hvorfor: 'Rente er prisen på å låne penger. Den kan påvirkes av inflasjon, men er ikke det samme.' },
    ] },
    { sporsmal: 'Kontoen gir 3 prosent rente, og prisene stiger 4 prosent. Hva skjer?', svar: [
      { tekst: 'Du får flere kroner, men kan kjøpe litt mindre', riktig: true, hvorfor: 'Prisene løper litt fra renten, så kjøpekraften går ned.' },
      { tekst: 'Du kan kjøpe 3 prosent mer', hvorfor: 'Det ville bare stemt om prisene sto stille.' },
      { tekst: 'Beløpet på kontoen krymper', hvorfor: 'Beløpet øker. Det er det kronene kan kjøpe, som krymper.' },
    ] },
    { sporsmal: 'Bolig og salt blir begge 10 prosent dyrere. Hva betyr mest for samlet prisvekst?', svar: [
      { tekst: 'Bolig', riktig: true, hvorfor: 'Vi bruker mye mer penger på bolig, så den får større vekt.' },
      { tekst: 'Salt', hvorfor: 'Salt er en ørliten del av det vi bruker penger på.' },
      { tekst: 'De teller likt', hvorfor: 'Prosenten er lik, men utgiftene er svært ulike i størrelse.' },
    ] },
  ],
};
