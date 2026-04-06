# NUNANI Kulturcenter — Website Brief til Claude Code

## Hvad er dette?
En rigtig hjemmeside for NUNANI Kulturcenter i København — tiltænkt gæster, nysgerrige danskere og grønlændere i Danmark. Siden skal føles som om centeret faktisk eksisterer og åbner 30. april 2026. Ingen meta-forklaringer, ingen portfolioelementer — bare et ægte, levende kulturcenter-website.

---

## Visuel Identitet — FØLG DETTE PRÆCIST

### Farver
```css
:root {
  --color-midnight: #085041;      /* Primær — Midnatsskov */
  --color-arctic: #1D9E75;        /* Sekundær — Arktisk grøn */
  --color-ochre: #C8863A;         /* Accent — Grønlandsk okker */
  --color-earth: #2C2C2A;         /* Mørk jord — tekst */
  --color-offwhite: #F1EFE8;      /* Gebrokkenhvid — baggrund */
  --color-ice: #E8F0EE;           /* Isblå — sektion baggrunde */
}
```

### Typografi
- **Display/Overskrifter:** Fraunces (Google Fonts) — serif, varm og poetisk
- **Brødtekst/UI:** DM Sans (Google Fonts) — ren og funktionel
- Fraunces til alt der skal føles poetisk og betydningsfuldt
- DM Sans til navigation, knapper, datoer og beskrivende tekst

### Æstetisk retning
- Minimalistisk men med sjæl — meget luft, stærke typografiske øjeblikke
- Ingen turistæstetik — ingen isbjørne, ingen glansbilleder af is
- Grønlands kontur bruges som subtilt grafisk element — ikke som illustration men som form
- Tone: autentisk, nærværende, poetisk — aldrig akademisk eller turistagtig
- Logo: lav `<div class="logo-placeholder">NUNANI</div>` — brugeren indsætter selv logo-billedet

---

## Sidestruktur

### 1. Forside `/index.html`

**Hero — fuld viewport**
- Baggrund: `--color-midnight`
- Grønlands kontur som subtilt SVG element i baggrunden, lav opacity
- Headline i Fraunces: *"Vi kendte kortet."* / *"Nu lærer vi landet."*
- Underoverskrift: *"NUNANI Kulturcenter åbner 30. april 2026 i København"*
- Countdown timer: dage, timer, minutter, sekunder til 30. april 2026
- CTA knap: "Se hvad der sker" → scroller ned til begivenheder-sektion

**Om centeret — kort intro**
- Baggrund: `--color-offwhite`
- Tekst: *"NUNANI betyder 'i landet' og 'hjemme' på kalaallisut. Vi er et kulturcenter hvor grønlænderne har stemmen — og danskerne er velkomne til at lytte, lære og blive nysgerrige. Ikke et museum. Et levende sted."*
- To kolonner: venstre tekst, højre grafisk element med Grønlands kontur og grønlandske ord indeni (sila, inuit, kalaallit, nunani)

**Hvad vi tilbyder — 4 kort**
- Baggrund: `--color-ice`
- **Udstillinger** — Grønlandsk kunst fortalt af grønlænderne selv
- **Begivenheder** — Koncerter, foredrag, filmvisninger og debatter
- **Sprog** — Kalaallisut-workshops og sprogcafeer
- **Fællesskab** — Et hjem for grønlændere og nysgerrige danskere

**Kommende begivenheder — preview**
- Baggrund: `--color-offwhite`
- Vis 3 kommende begivenheder som kort
- CTA: "Se alle begivenheder" → begivenheder.html

**Interaktivt element — det tomme felt**
- Baggrund: `--color-midnight`
- Stor overskrift i Fraunces: *"Hvad ved du om Grønland?"*
- En tom inputlinje med stiplet understreg
- Når brugeren skriver og trykker enter, vises et grønlandsk citat som svar:
  - *"Grønland er ikke til salg. Men vi vil gerne fortælle vores historie."*
  - *"Sila betyder vejr, luft og verden. Vi har ét ord for det hele."*
  - *"Vi er 56.000 mennesker. Vi har en stemme. Nu har vi også et sted."*
  - *"Kalaallit Nunaat — vores land. Ikke kortets hvide flade. Vores hjem."*
  - *"Vi er ikke et ressourcespørgsmål. Vi er et folk."*
- Under citatet: lille tekst *"Kom og hør mere — åbner 30. april"*

**Nyhedsbrev tilmelding**
- Baggrund: `--color-ice`
- *"Vær den første til at vide hvad der sker i NUNANI"*
- Email inputfelt + tilmeld knap

---

### 2. Begivenheder `/begivenheder.html`

- Filtrerbar liste: Alle / Udstillinger / Koncerter / Foredrag / Workshops
- Featured event øverst: **Åbningsfest 30. april** — stor visuel fremhævning med mørk baggrund
- Grid med begivenhedskort — 3 kolonner desktop, 1 mobil
- Hvert kort: billede-placeholder, kategori-badge, titel, dato, kort beskrivelse, "Læs mere" knap

**Begivenheder (hardcoded):**
- **Åbningsfest** — 30. april 2026 — Fejr åbningen med grønlandsk musik, mad og stemmer fra Nuuk til København
- **Kalaallisut for begyndere** — 7. maj 2026 — Workshop — Lær de første ord på grønlandsk
- **Nuummioq — filmvisning** — 14. maj 2026 — Film — Grønlandsk spillefilm med dansk undertekst
- **Arktisk stormvejr** — 21. maj 2026 — Debat — Hvad betyder den geopolitiske situation for grønlænderne selv?
- **Smag Grønland** — 28. maj 2026 — Mad — Grønlandsk madkultur og fortællinger om råvarerne
- **Inuit i dag — fotoudstilling** — Løbende fra 30. april — Udstilling — Grønlandsk hverdagsliv fotograferet af grønlændere
- **Joik møder elektronika** — 4. juni 2026 — Koncert — Grønlandsk-dansk musikfusion
- **Børneworkshop: Tegn Grønland** — 8. juni 2026 — Workshop — For børn 6–12 år

---

### 3. Om os `/om.html`

**Vores historie**
- Hvorfor NUNANI opstod — den aktuelle situation, tomrummet i København
- Tekst i poetisk tone, ikke institutionelt sprog

**Vores værdier — 3 sektioner**
1. *Grønlandsk ejerskab* — Centeret er grønlændernes. Vi fortæller vores egen historie.
2. *Nysgerrighed frem for skyldfølelse* — Vi inviterer. Vi irettesætter ikke.
3. *Levende kultur* — Ikke et arkiv. En stemme i nuet.

**Navnet NUNANI**
- Forklaring af ordet og dets betydning på kalaallisut
- Kort om sproget kalaallisut og dets betydning for grønlandsk identitet

**Praktisk info**
- Adresse: Stormgade 12, 1470 København K (fiktiv)
- Åbningstider: Tirsdag–søndag 10–17, mandag lukket
- Transport: Metro Kongens Nytorv / Bus 2A
- Kontakt: hej@nunani.dk

---

### 4. Besøg os `/besoeg.html`

- Stort kort (embed Google Maps placeholder — bare en grå boks med tekst "Kort")
- Adresse og åbningstider tydeligt fremhævet
- Priser: Voksne 85 kr / Studerende & pensionister 60 kr / Børn under 15 gratis / Åbningsfest gratis
- Praktisk: parkering, transport, tilgængelighed
- FAQ sektion med 5-6 spørgsmål:
  - *Skal jeg booke billet på forhånd?*
  - *Er der gratis entré til noget?*
  - *Kan jeg komme med børn?*
  - *Taler I grønlandsk i centeret?*
  - *Har I en café?*
  - *Kan jeg holde arrangement i NUNANI?*

---

## Navigation
```
[NUNANI logo] .......... Begivenheder | Om os | Besøg os | [Køb billet]
```
- Sticky navigation, transparent over hero, solid ved scroll
- Aktiv side: `--color-ochre` understreg
- Mobil: hamburger menu
- "Køb billet" knap: `--color-ochre` baggrund, `--color-earth` tekst

---

## Footer
- Baggrund: `--color-earth`
- NUNANI logo + tagline: *"Et hjem i landet"*
- Fire kolonner: Links / Besøg / Åbningstider / Social
- Åbningstider: Tirs–søn 10–17
- Instagram, Facebook, TikTok ikoner (SVG)
- Bundlinje: *© 2026 NUNANI Kulturcenter — Stormgade 12, København*

---

## Tekniske krav
- Rent HTML, CSS og vanilla JavaScript — ingen frameworks
- Google Fonts: Fraunces + DM Sans (importér via `<link>`)
- Fuldt responsivt — mobile-first
- Smooth scroll
- Fade-in animationer ved scroll (Intersection Observer API)
- Countdown timer i JavaScript til 30. april 2026 00:00:00
- Det interaktive citatelement i JavaScript (random fra array ved enter)
- Separate filer: `index.html`, `begivenheder.html`, `om.html`, `besoeg.html`, `styles.css`, `main.js`
- Alle sider deler navigation og footer via JavaScript (inject fra main.js)

---

## Tone of voice
- Direkte og nærværende — aldrig akademisk
- Korte sætninger med luft imellem
- Vi siger "kom" ikke "oplev"
- Vi siger "lær os at kende" ikke "lær om Grønland"
- Grønlandske ord bruges og forklares kort — ikke som eksotisme men som respekt
- Ingen klichéer om is, isbjørne eller "uberørt natur"
