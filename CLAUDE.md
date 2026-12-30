# Glimt: veiledning for videre arbeid

## Mål
En norsk mobilside (bokmål) med én visuell, interaktiv leksjon per dag på 3–5 minutter. Eieren er nybegynner og bruker bare iPhone. Forklar kort på norsk, uten unødvendig fagspråk. Illustrasjonene forklarer ideen, teksten støtter.

## Faste rammer
- Ren HTML, CSS og JavaScript. Ingen rammeverk, byggesteg, innlogging, API-nøkler, sporing, eksterne filer eller service worker.
- GitHub Pages fra roten av `main`, under `/Test1/`. Bruk bare relative stier.
- Alt skal virke når localStorage er tom, ødelagt eller sperret.
- Ikke merge selv. Lever som pull request.

## Filer
- `index.html`, `manifest.webmanifest`, `ikoner/`, `.nojekyll`
- `css/stil.css`: farger, layout og tegnespråket (klassene `f-`, `s-`, `c-`, `t`)
- `js/app.js`: sider og ruting. `js/leksjon.js`: kortspilleren. `js/quiz.js`: ett spørsmål
- `js/dag.js`: dagslogikk uten lagring. `js/lagring.js`: localStorage (`glimt.fremgang.v1`)
- `js/tegn.js`: tegnehjelp og betjening (`glider`, `valg`, `utfall`)
- `lessons/index.js`: rekkefølge og temaer. `lessons/<id>.js`: én fil per leksjon
- `verktoy/sjekk.mjs`: automatisk kontroll av format og dagslogikk

## Dagslogikk
- Dagens leksjon er den første ufullførte i indeksen. Den neste åpner ved midnatt **lokal tid**.
- En dag uten bruk hopper aldri over en leksjon. Når alle er fullført, tilbys repetisjon.
- Nye leksjoner legges nederst i indeksen. Endre aldri `id` på eller rekkefølgen av publiserte leksjoner, og bytt ikke om på quizspørsmålene: fremgangen bruker `id` og spørsmålsnummer.
- Temaene veksler: psykologi, økonomi, fakta.

## Leksjonsformat
Bruk `lessons/tapsaversjon.js` som mal.

```js
export default {
  taMed: 'Én konkret ting å bruke eller legge merke til i hverdagen.',
  sikkerhet: { niva: 'solid' | 'blandet' | 'omstridt', tekst: 'Hva vet vi, og hva er usikkert?' },
  kilder: [{ navn: '', url: 'https://…', kontroll: 'apnet' | 'sok' }], // 1–2. Utelat kontroll hvis helt usjekket
  merknad: 'Ikke verifisert: …', // valgfri, for enkeltpåstander
  kort: [{ tittel, tekst, alt, bilde, merke, interaktiv({ flate, styring }) {} }], // merke og interaktiv er valgfrie
  quiz: [{ sporsmal, svar: [{ tekst, hvorfor, riktig: true }] }], // riktig bare på ett svar; rekkefølgen stokkes
};
```

`bilde` er innholdet i en SVG på 340 × 260. `flate` er elementet rundt SVG-en, `styring` er plassen til knapper og glidebrytere.

## Kvalitetskrav
**Kort**
- 6–8 kort. Én idé per kort. Maks 40 ord, tittelen medregnet.
- Én illustrasjon laget for akkurat den ideen. Den viser en mekanisme: prosess, sammenligning, årsak og virkning eller mengde. Ingen emojier, ingen pynt.
- Minst ett interaktivt kort der brukeren ser en effekt av det de gjør.
- Siste kort har merke «Prøv i dag» og samme råd som `taMed`.

**Tegnespråk**
- Temafarge = det vi snakker om. Gult (`f-glimt`) = det du skal se på. Blekk = struktur.
- Bruk fargeklasser, ikke faste farger, så lys og mørk modus virker. Unntak: når fargen er selve poenget, som i himmelleksjonen.
- Tekst på gult bruker `paa-glimt`, tekst på temafarge bruker `paa-tema`.
- Mengder tegnes i riktig skala. Skisser uten målte tall merkes som skisser.
- Ro: bruk `inn`, `voks`, `voks-x` og `tegnes` med `n(rekkefølge)`. Sluttbildet må være komplett uten animasjon.

**Innhold**
- 2–3 quizspørsmål med forklaring på hvert svaralternativ.
- Skill mellom solide funn og omstridt forskning, særlig i psykologi. Unngå funn som ikke har latt seg gjenskape.
- Økonomi forklarer prinsipper og gir aldri investeringsråd.
- Finn aldri på kilder, tall eller lenker. `apnet` brukes bare når du selv har åpnet siden og lest at den støtter innholdet. `sok` betyr funnet og sjekket via nettsøk. Alt annet merkes «ikke verifisert», både på siden og i oppsummeringen.
- Eget design og egne tekster. Ikke kopier andre apper.

## Når eieren skriver «lag 9 nye leksjoner»
1. Les indeksen, så ingen temaer gjentas. Velg 3 nye per tema.
2. Finn og kontroller kildene før du skriver.
3. Lag én leksjon helt ferdig og se på den i nettleser før du lager resten.
4. Kjør `node verktoy/sjekk.mjs`.
5. Start `python3 -m http.server` i mappen **over** repoet og åpne `/Test1/`. Se på hvert kort på 375 px bredde i lys og mørk modus. Sjekk at ingenting kuttes, overlapper eller scroller sidelengs, og prøv alle interaktive kort.
6. Test at en bruker med alle gamle leksjoner fullført får den første nye som dagens leksjon.
7. Lever som pull request, og si hva som ikke er verifisert.
