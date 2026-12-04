# UX — gebruikersbehoeften, scenario's, informatiearchitectuur en sitemap

> **Status:** voorlopig goedgekeurd (2026-12-04), vóór gebruikersonderzoek. Aannames worden gevalideerd in ROADMAP taak 2.3 (zie §6).
> Besluiten: [decisions.md](decisions.md) · Briefing: [PROJECT.md](../PROJECT.md)

Markering: **[B]** bevestigd in bron · **[A]** aanname, te valideren · **[V]** voorstel/ontwerpkeuze.

## 1. Gebruikersbehoeften

Leerlingen worden opgesplitst in onder- en bovenbouw, omdat de leeftijdsrange 12–18 te breed is voor één profiel [A].

### Leerling onderbouw (±12–14)
| # | Behoefte | Basis |
|---|---|---|
| L1 | Snel zien *wat er allemaal kan* — vooral de "wow"-dingen (VR, drones, 3D-printen) | [A] nieuwsgierigheid = projectdoel [B] |
| L2 | Durven: weten dat het mag en dat het niet te moeilijk is | [A] |
| L3 | Voorbeelden zien van wat andere leerlingen maakten | [A] |
| L4 | Weten wanneer en hoe je erin mag (ook in vrije tijd) | [B] vrije tijd bestaat · details [ontbreekt] |

### Leerling bovenbouw (±15–18)
| # | Behoefte | Basis |
|---|---|---|
| L5 | Vanuit een eigen idee of opdracht het juiste apparaat vinden ("ik wil een podcast maken") | [A] |
| L6 | Praktisch: hoe werkt het, wat heb ik nodig, hoe reserveer ik | [A] · reserveren apparatuur [ontbreekt] |
| L7 | Studieboeken vinden/reserveren/verlengen en een rustige werkplek | [B] Bibliotheek |
| L8 | Niet kinderachtig aangesproken worden | [A] |

### Docent
| # | Behoefte | Basis |
|---|---|---|
| D1 | Snel overzicht: welke faciliteiten zijn er, per ruimte | [B] faciliteiten · [A] behoefte |
| D2 | Ideeën hoe het TechLAB in hun vak/project past | [A] |
| D3 | Praktisch: hoe plan/reserveer ik met een klas, is er begeleiding | [ontbreekt] |
| D4 | Leerlingen zelfstandig kunnen doorverwijzen ("kijk op het portaal hoe de lasersnijder werkt") | [A] sluit aan op zelfstandigheid [B] |

### Gedeeld
- G1 Zonder uitleg begrijpen waar je bent en waar je heen kunt (verschil in digitale vaardigheid [B]).
- G2 Bruikbaar met toetsenbord, schermlezer, zonder 360°/beweging [B WCAG].

---

## 2. Belangrijkste gebruiksscenario's

Streefaantal: **elke kerntaak ≤ 3 stappen vanaf de startpagina** [V].

| # | Wie | Scenario | Route | Stappen |
|---|---|---|---|---|
| S1 | Onderbouw | "Wat is het TechLAB eigenlijk?" — verkent vrij | Start → ruimte (bijv. Studio) → faciliteit (VR) | 2 |
| S2 | Bovenbouw | "Ik wil een podcast opnemen voor mijn PWS" | Start → *Ik wil…* "Podcast opnemen" → faciliteit + praktisch | 1–2 |
| S3 | Leerling | "Kan ik na school 3D-printen?" | Start → *Vrije tijd* (of via faciliteit → praktisch blok) | 1–2 |
| S4 | Leerling | Studieboek reserveren | Start → Bibliotheek → reserveren (link naar extern systeem [A]) | 2 |
| S5 | Docent | "Wat kan ik met mijn klas doen?" | Start → *Voor docenten* → overzicht + ideeën → faciliteit | 2–3 |
| S6 | Docent | Leerling doorverwijzen naar uitleg lasersnijder | Directe link naar faciliteitpagina (deelbare URL) | 0–1 |
| S7 | Leerling | Inspiratie opdoen via werk van anderen | Start → Galerij → werk → gebruikte faciliteit | 2–3 |
| S8 | Groep 8 / ouder | Kennismaken / TechBusters | Start → TechBusters | 1 |

S7 en S8 hangen af van keuzes over galerij (AVG) en secundaire doelgroep [A].

---

## 3. Informatiearchitectuur

### 3.1 Kernkeuze: twee ingangen, één inhoud [V]

De **faciliteit** (apparaat/mogelijkheid) is het centrale inhoudstype. Daar kom je via twee routes:

1. **Ontdek per ruimte** — Studio · Makerspace · Bibliotheek. Spiegelt de fysieke ruimte, past bij vrij verkennen (L1, S1) en is de natuurlijke plek voor een latere 360°-omgeving.
2. **Ik wil…** — vanuit een doel ("een video maken", "iets 3D-printen"). Bedient leerlingen met een idee (L5, S2) en docenten met een opdracht (D2).

*Onderbouwing:* uit de bron volgt een ruimte-indeling [B], maar gebruikers denken waarschijnlijk vanuit hun doel [A]; leerlingen kennen de namen "Vacuform" of "Makerspace" niet per se. Twee ingangen naar dezelfde pagina's ondersteunen zowel ontdekken als doelgericht zoeken, zonder dubbele content.

### 3.2 Inhoudstypen (contentmodel)

| Type | Voorbeelden (uit bron) | Belangrijkste velden |
|---|---|---|
| **Ruimte** | Studio, Makerspace, Bibliotheek | intro, beeld/360° (later), faciliteiten |
| **Faciliteit** | greenscreen, VR, AR, illustraties, drones, fotografie, film/vlog, podcast · 3D-printer, lasersnijder, Vacuform, textiel bedrukken, hout · leesboeken, studieboeken, werktafels | wat is het, wat kun je ermee, ruimte, praktisch (aanmelden, begeleiding, veiligheid [ontbreekt]), instructie (later), voorbeelden |
| **Activiteit ("Ik wil…")** | video maken, podcast opnemen, virtuele wereld bouwen, foto/drone, iets ontwerpen en 3D-printen, lasersnijden, textiel bedrukken, met hout werken, leren/samenwerken | korte uitleg → gekoppelde faciliteit(en) |
| **Programma** | TechBusters, TechLAB in je vrije tijd | wat, voor wie, wanneer [ontbreekt] |
| **Voorbeeldwerk** (optioneel) | leerlingwerk | titel, beeld, gebruikte faciliteiten |

De lijst activiteiten is afgeleid van de faciliteiten in de bron; formuleringen zijn [V].

### 3.3 Doelgroepbenadering [V]

- **Eén portaal, geen keuze "leerling/docent" bij binnenkomst.** Leerlingen zijn de primaire gebruikers; een poortje vertraagt hen en de inhoud (faciliteiten) is voor beide groepen hetzelfde.
- **Docenten krijgen een eigen ingang** (*Voor docenten*) met wat afwijkt: overzicht, toepassingsideeën, klas plannen. Die verwijst naar dezelfde faciliteitpagina's.
- **Toon is gericht op leerlingen** (je/jij), feitelijk genoeg voor docenten [A].

### 3.4 Navigatie [V]

Primaire navigatie (max. 5 items, altijd zichtbaar op desktop/tablet):

`Ontdek de ruimtes` · `Ik wil…` · `Vrije tijd` · `Voor docenten` · `Praktisch`

- *Vrije tijd* staat los omdat het een bevestigd, aparte gebruiksvorm is [B] en een drempel verlaagt (L2, L4).
- *TechBusters* staat in footer/startpagina — andere doelgroep (groep 8), geen primaire taak van huidige leerlingen [A].
- Faciliteitpagina's linken altijd terug naar ruimte én naar verwante activiteiten (breadcrumb + "ook in deze ruimte").

### 3.5 Plek van 360° en hotspots [V]

360° is een **verdieping op de ruimtepagina** ("Kijk rond in de Makerspace"), geen verplichte ingang. Hotspots leiden naar dezelfde faciliteitpagina's. Zo is alle informatie ook bereikbaar zonder 360° (G2) en blijft het portaal bruikbaar als 360°-foto's (nog) ontbreken.

### 3.6 Toegang [V]

Geen login. Er is in de bron geen informatie die afgeschermd moet worden; een login verhoogt de drempel. Herzien als boeken- of apparaatreservering ín het portaal moet (nu: doorlinken).

---

## 4. Sitemap

```
/                                Start: wat is het TechLAB + twee ingangen + uitgelicht
├── ruimtes/                     Overzicht drie ruimtes
│   ├── studio/                  Ruimte · [360° later]
│   │   ├── greenscreen/         Faciliteit
│   │   ├── vr-ar/
│   │   ├── drones-fotografie/
│   │   ├── film-vlog/
│   │   ├── podcast/
│   │   └── illustraties/
│   ├── makerspace/
│   │   ├── 3d-printen/
│   │   ├── lasersnijden/
│   │   ├── vacuform/
│   │   ├── textiel-bedrukken/
│   │   └── hout/
│   └── bibliotheek/             incl. boeken reserveren/verlengen (→ extern [A]), werkplekken
├── ik-wil/                      Activiteitenoverzicht → linkt naar faciliteiten
├── vrije-tijd/                  Programma
├── docenten/                    Overzicht faciliteiten, ideeën per vak [A], klas plannen [ontbreekt]
├── praktisch/                   Openingstijden, reserveren, regels, begeleiding, locatie [alle: ontbreekt]
├── techbusters/                 Programma (groep 8)
└── galerij/                     [optioneel — na AVG-besluit]
```

Groepering van faciliteiten (bijv. VR+AR samen, drones+fotografie samen) is [V] en wordt getoetst.

---

## 5. Relatie functionaliteiten ↔ behoeften

| Functionaliteit | Behoeften | Voorstel |
|---|---|---|
| F1 Introductie | L1, G1 | Doen — startpagina |
| F2 Overzicht ruimtes | L1, D1 | Doen |
| F3 360°-omgeving | L1 (beleving), L2 (vooraf zien hoe het eruitziet) | Later, als verdieping; afhankelijk van foto's |
| F4 Navigatie tussen ruimtes | L1, G1 | Doen — in navigatie; in 360° later |
| F5 Hotspots | L1 | Eerst op gewone foto, later 360° |
| F6 Info apparatuur | L5, L6, D1, D4 | Doen — kern van het portaal |
| F7 Video/3D | L2, L6, D4 | Video zodra beschikbaar; 3D optioneel |
| F8 Galerij | L3, D2, S7 | Optioneel — na AVG/toestemming |
| F9 Toegang | — | Niet nodig (zie 3.6) |
| *Nieuw:* Ik wil… | L5, D2 | Voorstel |
| *Nieuw:* Praktisch / Vrije tijd | L4, L6, D3 | Voorstel — content ontbreekt |

---

## 6. Te valideren met gebruikersonderzoek

| # | Aanname | Methode (suggestie) |
|---|---|---|
| V1 | Leerlingen zoeken eerder vanuit een doel ("ik wil…") dan vanuit een ruimte | Korte taaktest / card sorting |
| V2 | Onder- en bovenbouw hebben duidelijk verschillende behoeften | Interviews beide groepen |
| V3 | Onzekerheid ("mag ik dit, kan ik dit?") is een drempel om het TechLAB te gebruiken | Interview / enquête |
| V4 | Docenten willen vooral toepassingsideeën en planningsinfo | Interview 2–3 docenten |
| V5 | Een keuze leerling/docent bij binnenkomst is niet nodig | Taaktest docenten |
| V6 | De namen van ruimtes/apparaten (Makerspace, Vacuform) zijn niet vanzelfsprekend | Benoemtest / card sorting |
| V7 | Leerlingwerk zien motiveert om zelf iets te maken | Interview |
| V8 | 360° voegt waarde toe boven foto's (oriëntatie/drempel) of is vooral "leuk" | Vergelijkende test na experiment |
| V9 | Activiteit-labels en groepering faciliteiten zijn begrijpelijk | Tree test op sitemap |
| V10 | Portaal wordt vooral op laptop gebruikt (in de les/thuis) | Enquête |

## 7. Ontbrekende info die dit voorstel raakt

Openingstijden/vrij gebruik, reserveren van apparaten, begeleiding/veiligheid, boekensysteem, details TechBusters, beschikbaarheid foto's/video's/leerlingwerk (PROJECT.md §7). Pagina's *Praktisch*, *Vrije tijd* en *Docenten* zijn daarom nu vooral structuur.

