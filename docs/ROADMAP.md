# Roadmap — TechLAB Portaal

> Ontwerp- en ontwikkelplan in kleine, afzonderlijk uitvoerbare opdrachten.
> Elke taak (bijv. `3.2`) is bedoeld als één afgebakende prompt/opdracht.
> Bron: [PROJECT.md](../PROJECT.md) · Werkafspraken: [CLAUDE.md](../CLAUDE.md)

## Legenda

| Markering | Betekenis |
|---|---|
| **[N]** | Noodzakelijk — nodig om de volgende fase te kunnen starten |
| **[O]** | Optioneel experiment — waardevol, maar niet blokkerend |
| ✅ | Afgerond |
| ⏳ | Afhankelijk van externe input (opdrachtgever, school, gebruikers) |
| → | Afhankelijkheid: taak vereist eerst de genoemde taak/fase |

## Overzicht en afhankelijkheden

```
1 Analyse ──► 2 Gebruikersbehoeften ──► 3 IA & flows ──┐
                                                       ├──► 6 Experimenten ──► 7 Selectie ──► 8 Statisch ──► 9 Interactief ──► 10 Onderzoek ──► 11 A11y & optimalisatie ──► 12 Ingebruikname
               4 Identiteit ──► 5 Tokens (voorlopig) ──┘                          │
                                                                                  └──► 5b Tokens definitief
```

**Kanttekeningen bij de volgorde**

- **Fase 4 kan parallel aan 2–3** starten zodra de huisstijl van het Beatrix College beschikbaar is; de inhoudelijke keuzes in 4 worden wel getoetst aan de uitkomsten van 2.
- **Fase 5 vóór 6 is bewust voorlopig.** Experimenten hebben een token-*structuur* nodig, maar de definitieve *waarden* volgen pas uit de selectie in fase 7 (taak 7.4).
- **Toegankelijkheid (11) en gebruikerstoetsing (10) zijn niet alleen eindfases.** Elke fase heeft een toegankelijkheidscriterium; korte toetsmomenten met leerlingen/docenten zitten ook in fase 2 en 7.

---

## Fase 1 — Projectanalyse en randvoorwaarden

**Doel:** Een gedeeld en gecontroleerd vertrekpunt: wat staat vast, wat is aanname, wat ontbreekt.

**Benodigde input:** Projectbriefing, brontekst TechLAB, contact met opdrachtgever.

**Werkzaamheden**

| # | Taak | Type | Status |
|---|---|---|---|
| 1.1 | Projectbriefing vastleggen in PROJECT.md | N | ✅ |
| 1.2 | Werkafspraken vastleggen in CLAUDE.md | N | ✅ |
| 1.3 | Minimale technische basisstructuur | N | ✅ |
| 1.4 | Vragenlijst voor opdrachtgever opstellen op basis van PROJECT.md §7 (geprioriteerd: blokkerend / belangrijk / later) | N | |
| 1.5 | Antwoorden verwerken in PROJECT.md: aannames → bevestigd of verworpen | N | ⏳ → 1.4 |
| 1.6 | Inventarisatie beschikbare content en beeldmateriaal (foto's, 360°, apparatuurgegevens, leerlingwerk) | N | ⏳ → 1.4 |
| 1.7 | `docs/decisions.md` aanmaken als beslissingslogboek | N | ✅ |

**Openstaande beslissingen:** Contactpersoon en planning; beschikbaarheid huisstijl; of 360°-foto's gemaakt kunnen worden; hosting en beheer.

**Verwacht resultaat:** Bijgewerkte PROJECT.md, contentinventaris, beslissingslogboek.

**Acceptatiecriteria**
- Alle blokkerende vragen uit 1.4 zijn beantwoord of bewust geparkeerd met een werkaanname.
- Voor elk functioneel onderdeel (F1–F9) is bekend of de benodigde content beschikbaar is.

---

## Fase 2 — Gebruikersbehoeften

**Doel:** Begrijpen wat leerlingen (12–18) en docenten van het portaal nodig hebben, zodat functionaliteiten op waarde gekozen worden en niet op de wensenlijst.

**Benodigde input:** Fase 1; toegang tot enkele leerlingen (onder- en bovenbouw) en docenten. → 1.5

**Werkzaamheden**

| # | Taak | Type |
|---|---|---|
| 2.1 | Onderzoeksplan: vragen, methode (kort interview/enquête/observatie), deelnemers, privacy (fictieve/geanonimiseerde verwerking) | N |
| 2.2 | Interviewgids en/of enquête opstellen (aparte versies leerling/docent) | N |
| 2.3 | Onderzoek uitvoeren (door jou, op school) | N ⏳ |
| 2.4 | Resultaten analyseren en clusteren in behoeften, drempels en motivaties | N |
| 2.5 | 2–4 proto-persona's / gebruikersprofielen (o.a. onderbouwleerling, bovenbouwleerling, docent) | N · voorlopig in ux.md |
| 2.6 | Kerntaken (top tasks) per doelgroep formuleren en prioriteren | N · voorlopig in ux.md |
| 2.7 | Functionaliteiten F1–F9 herwaarderen: doen / later / niet, met onderbouwing | N · voorlopig in ux.md |
| 2.8 | Observatie in het fysieke TechLAB: hoe oriënteren nieuwe bezoekers zich nu? | O |
| 2.9 | Korte analyse van vergelijkbare portalen/virtuele tours (inspiratie en valkuilen) | O |

**Openstaande beslissingen:** Primaire focus (verkennen vs. praktisch hulpmiddel); één route of aparte routes voor leerling/docent; scope van F1–F9.

**Verwacht resultaat:** `docs/research/` met onderzoeksplan, resultaten, persona's en geprioriteerde kerntaken.

**Acceptatiecriteria**
- Minimaal enkele leerlingen uit onder- én bovenbouw en minimaal één docent zijn gehoord.
- Elke gekozen functionaliteit is te herleiden naar een vastgestelde behoefte.
- Feiten (uit onderzoek) en interpretaties zijn gescheiden.

---

## Fase 3 — Informatiearchitectuur en user flows

**Doel:** Een structuur en navigatie die past bij de kerntaken, onafhankelijk van visuele vormgeving.

**Benodigde input:** Kerntaken en prioriteiten (2.6, 2.7); contentinventaris (1.6).

**Werkzaamheden**

| # | Taak | Type |
|---|---|---|
| 3.1 | Contentmodel: welke inhoudstypen (ruimte, apparaat, toepassing, project, programma) en hun velden | N · voorlopig in ux.md |
| 3.2 | Sitemap / structuuroverzicht | N · voorlopig in ux.md |
| 3.3 | Primaire navigatievorm kiezen (ruimtes, activiteiten "ik wil…", vakken, of combinatie) — voorstel + onderbouwing | N · voorlopig in ux.md |
| 3.4 | User flows voor de 3–5 belangrijkste kerntaken | N · voorlopig in ux.md |
| 3.5 | Low-fi wireframes in HTML (grijs, zonder stijl) voor de kernpagina's | N |
| 3.6 | Toegankelijke tegenhanger voor 360°/hotspots vastleggen in de IA (zelfde informatie zonder 360°) | N |
| 3.7 | Card sorting of tree test met enkele leerlingen | O |

**Openstaande beslissingen:** Navigatievorm; plek van 360° (ingang vs. verdieping); paginastructuur per ruimte/apparaat; contentbeheer (HTML/JSON).

**Verwacht resultaat:** `docs/ia.md` met contentmodel, sitemap en flows; klikbare grijze wireframes in `experiments/`.

**Acceptatiecriteria**
- Elke kerntaak is in een flow uitgewerkt en in de wireframes uitvoerbaar.
- Alle informatie is bereikbaar zonder 360°-omgeving en met alleen het toetsenbord.

---

## Fase 4 — Visuele identiteit en ontwerpprincipes

**Doel:** Een herkenbare TechLAB-identiteit binnen de Beatrix College-huisstijl, aansluitend bij 12–18-jarigen en overzichtelijk voor docenten.

**Benodigde input:** Huisstijl Beatrix College ⏳; persona's (2.5); beeldinventaris (1.6).

**Werkzaamheden**

| # | Taak | Type |
|---|---|---|
| 4.1 | Huisstijlanalyse: wat ligt vast, waar is ruimte | N ⏳ |
| 4.2 | 4–6 ontwerpprincipes formuleren (toetsbaar, bijv. "ontdekken boven uitleggen") | N |
| 4.3 | 2–3 conceptrichtingen beschrijven (sfeer, metafoor, toon) met onderbouwing | N |
| 4.4 | Typografie-verkenning per richting (karakter + leesbaarheid) | N |
| 4.5 | Kleurverkenning per richting, inclusief contrastcontrole | N |
| 4.6 | Beeldtaal: fotografie-, illustratie- en icoonrichtlijnen | N |
| 4.7 | Tone of voice (aanspreekvorm, toon voor leerling vs. docent) | N |
| 4.8 | Moodboards in de browser | O |

**Openstaande beslissingen:** Mate van eigen identiteit t.o.v. huisstijl; lettertypen (en zelf hosten); kleurfuncties; illustratie wel/niet.

**Verwacht resultaat:** `docs/design-principles.md` en conceptrichtingen klaar om in experimenten uit te werken.

**Acceptatiecriteria**
- Elke richting is verenigbaar met de huisstijl en onderbouwd vanuit persona's.
- Kleurcombinaties voor tekst halen WCAG AA (4,5:1; groot 3:1).

---

## Fase 5 — Designsysteem en design tokens (voorlopig)

**Doel:** Een tokenstructuur en basiscomponenten waarmee experimenten consistent gebouwd kunnen worden.

**Benodigde input:** Conceptrichtingen (4.3–4.5); wireframes (3.5). Bestand: `css/tokens.css`.

**Werkzaamheden**

| # | Taak | Type |
|---|---|---|
| 5.1 | Tokenstructuur bepalen (naamgeving, lagen: basiswaarden → functies) | N |
| 5.2 | Voorlopige tokensets per conceptrichting | N |
| 5.3 | Typografische schaal en spacingschaal (responsive, `clamp()` waar zinvol) | N |
| 5.4 | Inventaris benodigde basiscomponenten uit wireframes (knop, link, navigatie, mediablok, …) | N |
| 5.5 | Basiscomponenten bouwen met focus-, hover- en disabled-states | N |
| 5.6 | Levende stijlpagina (`experiments/NN-stijlgids/`) | O |

**Openstaande beslissingen:** Tokennaamgeving; aantal componenten in deze fase; dark mode wel/niet.

**Verwacht resultaat:** Voorlopige tokens en basiscomponenten; documentatie in `docs/design-system.md`.

**Acceptatiecriteria**
- Componenten gebruiken uitsluitend tokens (geen losse waarden).
- Alle interactieve componenten zijn met toetsenbord bedienbaar en hebben zichtbare focus.

---

## Fase 6 — Visuele experimenten in de browser

**Doel:** Conceptrichtingen en risicovolle interacties tastbaar maken om ze te kunnen vergelijken en testen.

**Benodigde input:** Fase 3, 4 en 5. Afspraken: [experiments/README.md](../experiments/README.md).

**Werkzaamheden**

| # | Taak | Type |
|---|---|---|
| 6.1 | Startpagina/introductie per conceptrichting (zelfde inhoud, andere vormgeving) | N |
| 6.2 | Ruimte-overzicht (Studio, Makerspace, Bibliotheek) in de gekozen navigatievorm | N |
| 6.3 | Apparaatpagina (één voorbeeld, bijv. lasersnijder) | N |
| 6.4 | Hotspot-interactie op een gewone foto (toegankelijk, zonder 360°) | N |
| 6.5 | 360°-proof-of-concept in vanilla JS — haalbaarheid en prestaties | O → 360°-foto beschikbaar |
| 6.6 | 360° met library ter vergelijking | O → toestemming library |
| 6.7 | Motion-studie: overgangen tussen ruimtes, feedback op hotspots, reduced motion | O |
| 6.8 | Galerij leerlingwerk (met fictieve werken) | O |
| 6.9 | Toegangsmethode-experiment met fictieve gegevens | O → besluit dat toegang nodig is |

**Openstaande beslissingen:** Welke interactie(s) kansrijk genoeg zijn om verder te testen; vanilla vs. library voor 360°.

**Verwacht resultaat:** Experimenten met `NOTES.md` (vraag, varianten, bevinding), screenshots desktop + tablet.

**Acceptatiecriteria**
- Elk experiment beantwoordt een expliciete ontwerpvraag.
- Getoond op desktop- en tabletbreedte; toetsenbord en reduced motion gecontroleerd.

---

## Fase 7 — Evaluatie en selectie van ontwerpconcepten

**Doel:** Een onderbouwde keuze voor één ontwerprichting en de interacties die doorgaan.

**Benodigde input:** Experimenten (6.1–6.4, plus gekozen optionele).

**Werkzaamheden**

| # | Taak | Type |
|---|---|---|
| 7.1 | Beoordelingskader opstellen (ontwerpprincipes, kerntaken, toegankelijkheid, haalbaarheid) | N |
| 7.2 | Korte toetsing van concepten met enkele leerlingen en docenten (voorkeur + taakuitvoering) | N ⏳ |
| 7.3 | Keuze vastleggen in `docs/decisions.md` met onderbouwing | N |
| 7.4 | Tokens definitief maken in `css/tokens.css` (5b) | N |
| 7.5 | Bijstellen PROJECT.md: definitieve scope voor fase 8–9 | N |

**Openstaande beslissingen:** Ontwerprichting; definitieve functiescope; wel/geen 360° in eerste versie.

**Verwacht resultaat:** Goedgekeurde ontwerprichting en vastgestelde scope.

**Acceptatiecriteria**
- De keuze is herleidbaar tot het beoordelingskader en testresultaten.
- Afgewezen alternatieven zijn met reden gedocumenteerd.

---

## Fase 8 — Statische websiteontwikkeling

**Doel:** Een werkende, inhoudelijk complete website zonder geavanceerde interactie.

**Benodigde input:** Gekozen richting en definitieve tokens (7.3, 7.4); content (1.6).

**Werkzaamheden**

| # | Taak | Type |
|---|---|---|
| 8.1 | Paginasjablonen en mappenstructuur uitbreiden (`pages/`, `assets/`) volgens IA | N |
| 8.2 | Globale navigatie, header en footer | N |
| 8.3 | Startpagina / introductie | N |
| 8.4 | Ruimtepagina's (Studio, Makerspace, Bibliotheek) | N |
| 8.5 | Apparaat-/toepassingspagina's | N |
| 8.6 | Pagina's TechBusters en vrije tijd | N |
| 8.7 | Beeldoptimalisatie (formaten, `srcset`, `loading="lazy"`, alt-teksten) | N |
| 8.8 | Content naar JSON als dit beheer aantoonbaar vereenvoudigt | O |

**Openstaande beslissingen:** Contentbeheer; URL-structuur; omgang met ontbrekende content (placeholders).

**Verwacht resultaat:** Volledige statische site, bruikbaar zonder JavaScript voor kerninformatie.

**Acceptatiecriteria**
- Alle kerntaken uitvoerbaar op desktop, laptop en tablet.
- Geen verzonnen TechLAB-informatie; placeholders zijn als zodanig herkenbaar.
- Valide, semantische HTML; geen consolefouten.

---

## Fase 9 — Interactieve functionaliteiten

**Doel:** Interactie toevoegen die aantoonbaar bijdraagt aan ontdekken en begrijpen.

**Benodigde input:** Statische site (8); geselecteerde interacties (7.5).

**Werkzaamheden** (alleen wat in 7.5 is geselecteerd)

| # | Taak | Type |
|---|---|---|
| 9.1 | Hotspots op afbeeldingen (progressive enhancement) | N |
| 9.2 | Video-integratie met ondertiteling en bediening | N ⏳ video's |
| 9.3 | 360°-omgeving met navigatie tussen ruimtes | O → 6.5/6.6 + besluit |
| 9.4 | Hotspots in de 360°-omgeving | O → 9.3 |
| 9.5 | Galerij leerlingwerk | O → toestemming/AVG |
| 9.6 | 3D-modellen | O → library-besluit |
| 9.7 | Toegangsmethode | O → besluit noodzaak |

**Openstaande beslissingen:** Volgorde en scope van 9.3–9.7; libraries.

**Verwacht resultaat:** Interactieve functies als uitbreiding op werkende statische basis.

**Acceptatiecriteria**
- Elke interactie heeft een toegankelijk alternatief en werkt met toetsenbord.
- Zonder JavaScript of bij reduced motion blijft alle informatie bereikbaar.
- Prestaties op een gemiddelde schoollaptop/tablet acceptabel (te definiëren in 11.1).

---

## Fase 10 — Gebruikersonderzoek en iteraties

**Doel:** Toetsen of het portaal zelfstandig te gebruiken is en het doel (nieuwsgierigheid, creativiteit, zelfstandigheid) ondersteunt.

**Benodigde input:** Werkende site (8–9).

**Werkzaamheden**

| # | Taak | Type |
|---|---|---|
| 10.1 | Testplan met taken op basis van kerntaken | N |
| 10.2 | Usabilitytests met leerlingen (onder- en bovenbouw) en docenten | N ⏳ |
| 10.3 | Bevindingen prioriteren (ernst × frequentie) | N |
| 10.4 | Verbeteringen doorvoeren, één bevinding/cluster per opdracht | N |
| 10.5 | Hertest van de belangrijkste verbeteringen | N |
| 10.6 | Test met groep 8-leerlingen (TechBusters) | O |

**Openstaande beslissingen:** Welke bevindingen binnen scope vallen.

**Verwacht resultaat:** `docs/research/usability.md` en een verbeterde versie.

**Acceptatiecriteria**
- Kerntaken worden door de meerderheid van de testpersonen zelfstandig voltooid.
- Alle ernstige bevindingen zijn opgelost of met reden geparkeerd.

---

## Fase 11 — Toegankelijkheid en technische optimalisatie

**Doel:** Aantoonbaar voldoen aan WCAG 2.2 AA en een robuuste, onderhoudsarme codebasis.

**Benodigde input:** Iteratieve versie (10).

**Werkzaamheden**

| # | Taak | Type |
|---|---|---|
| 11.1 | Prestatiedoelen vastleggen (laadtijd, beeldgewicht) | N |
| 11.2 | Geautomatiseerde a11y-controle (bijv. axe) — tool na toestemming | N |
| 11.3 | Handmatige audit: toetsenbord, schermlezer (VoiceOver), zoom 200–400%, contrast, reduced motion | N |
| 11.4 | Bevindingen oplossen | N |
| 11.5 | Prestatie-optimalisatie (beeld, lazy loading, ongebruikte CSS/JS) | N |
| 11.6 | Code-opschoning en documentatie (`README.md`, beheerinstructie) | N |
| 11.7 | Toegankelijkheidsverklaring (concept) | O |

**Openstaande beslissingen:** Gebruik van testtools; browserondersteuning.

**Verwacht resultaat:** Auditrapport, opgeloste bevindingen, geoptimaliseerde site.

**Acceptatiecriteria**
- Geen bekende WCAG 2.2 AA-overtredingen in kernpagina's.
- Prestatiedoelen uit 11.1 gehaald.

---

## Fase 12 — Evaluatie van mogelijke officiële ingebruikname

**Doel:** Onderbouwd advies of en hoe het portaal officieel in gebruik genomen kan worden.

**Benodigde input:** Resultaten fase 10–11; gesprek met opdrachtgever/ICT ⏳.

**Werkzaamheden**

| # | Taak | Type |
|---|---|---|
| 12.1 | Evaluatie tegen projectdoelen en succescriteria (PROJECT.md §2) | N |
| 12.2 | Randvoorwaarden voor livegang in kaart: hosting, beheer, AVG, contentonderhoud, kosten | N |
| 12.3 | Overdrachtsdocumentatie voor beheerders | N |
| 12.4 | Adviesrapport met aanbevelingen en vervolgstappen | N |
| 12.5 | Pilot met beperkte groep | O |

**Openstaande beslissingen:** Livegang ja/nee; eigenaar en beheerder; hostingplek.

**Verwacht resultaat:** Adviesrapport en overdrachtspakket.

**Acceptatiecriteria**
- Advies is onderbouwd met testresultaten en haalbaarheid.
- Een beheerder kan met de documentatie zelfstandig content aanpassen.

---

## Voortgang

| Datum | Update |
|---|---|
| 2026-12-04 | Roadmap opgesteld; 1.1–1.3 afgerond. Eerstvolgende taak: 1.4. |
| 2026-12-04 | UX-voorstel (behoeften, scenario's, IA, sitemap) voorlopig goedgekeurd → [ux.md](ux.md), besluiten B2–B8 in [decisions.md](decisions.md). Validatie via 2.1–2.3. 1.7 afgerond. |
