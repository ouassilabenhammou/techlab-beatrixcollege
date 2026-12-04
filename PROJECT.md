# TechLAB Portaal — Beatrix College Tilburg

> Projectbriefing en vertrekpunt voor ontwerp en ontwikkeling.
> Dit document is levend: werk het bij zodra aannames bevestigd of verworpen worden.

## Legenda

| Label | Betekenis |
|---|---|
| **[BEVESTIGD]** | Staat letterlijk of eenduidig in de brontekst of briefing. |
| **[AANNAME]** | Logische afleiding of werkhypothese, nog niet bevestigd door de opdrachtgever. |
| **[ONTBREEKT]** | Informatie die nodig is voor ontwerpbeslissingen maar nog niet beschikbaar is. |

---

## 1. Projectcontext

### 1.1 Over het TechLAB [BEVESTIGD]

Het TechLAB van het Beatrix College in Tilburg is een fysieke, creatieve technologische leeromgeving. Leerlingen werken er op een andere manier aan vakken, of aan iets wat zij zelf interessant vinden. Technologie speelt de hoofdrol en voor elk leerjaar is er iets te ontdekken.

### 1.2 Onderdelen van het TechLAB [BEVESTIGD]

| Onderdeel | Type | Omschrijving | Faciliteiten / activiteiten |
|---|---|---|---|
| **Studio** | Ruimte | Gericht op digitale media | Groot greenscreen (video's met verschillende achtergronden), virtual reality (VR-brillen), augmented reality (AR), illustraties, drones, fotografie, films maken, vloggen, eigen podcast opnemen |
| **Makerspace** | Ruimte | De plek om met handen en technologie dingen te maken | 3D-printers, een grote lasersnijder, een Vacuform, textiel bedrukken, houtprojecten |
| **Bibliotheek** | Ruimte | Plek om te lezen, leren en samenwerken | Leesboeken, studieboeken voor toetsen en projecten, werktafels voor groepswerk én rustig alleen leren; boeken reserveren of verlengen is mogelijk |
| **TechBusters** | Programma | Twee keer per jaar voor leerlingen uit groep 8 | Een aantal weken werken aan projecten in het TechLAB |
| **TechLAB in je vrije tijd** | Gebruiksvorm | Naast schoolprojecten ook terecht in vrije tijd voor eigen ideeën | Bijv. VR-game ontwerpen, 3D-printen, lasersnijden, video's maken voor socials |

### 1.3 Het project [BEVESTIGD]

Ontwerp en ontwikkeling van een digitaal portaal dat de mogelijkheden van de fysieke leeromgeving digitaal toegankelijk maakt. Er wordt rechtstreeks in code ontworpen; de browser is de interactieve ontwerp- en testomgeving.

---

## 2. Doelstellingen

### 2.1 Hoofddoel [BEVESTIGD]

Een interactieve digitale omgeving waarin leerlingen en docenten **zelfstandig** de mogelijkheden van het TechLAB kunnen **ontdekken, begrijpen en gebruiken**.

### 2.2 Gewenste effecten [BEVESTIGD]

- Nieuwsgierigheid stimuleren.
- Creativiteit stimuleren.
- Zelfstandigheid stimuleren.
- Gebruikers op een intuïtieve en aantrekkelijke manier laten ontdekken wat er mogelijk is.

### 2.3 Afgeleide doelen [AANNAME]

- Leerlingen weten na bezoek aan het portaal welke ruimte en welk apparaat bij hun idee past.
- Docenten kunnen het portaal gebruiken om TechLAB-mogelijkheden in hun lessen of projecten te verwerken.
- Het portaal verlaagt de drempel om het TechLAB fysiek te bezoeken (ook in vrije tijd).
- Het portaal kan dienen als kennismaking voor groep 8-leerlingen (TechBusters) en mogelijk bij werving/open dagen.

### 2.4 Succescriteria [ONTBREEKT]

Er zijn nog geen meetbare criteria vastgesteld (bijv. bezoekersaantallen, taakvoltooiing in gebruikerstests, gebruik door docenten, toename fysieke bezoeken).

---

## 3. Doelgroep

### 3.1 Primaire doelgroepen [BEVESTIGD]

| Doelgroep | Kenmerken uit briefing |
|---|---|
| **Leerlingen, 12–18 jaar** | Brede leeftijdsrange; verschillen in digitale vaardigheden, voorkennis en behoeften |
| **Docenten van het Beatrix College** | Verschillen in digitale vaardigheden, voorkennis en behoeften; vormgeving moet voor hen overzichtelijk en begrijpelijk blijven |

### 3.2 Mogelijke secundaire doelgroepen [AANNAME]

- **Groep 8-leerlingen** (TechBusters) — ca. 11–12 jaar, jonger dan de primaire doelgroep.
- **Ouders/verzorgers en aankomende leerlingen** — bijvoorbeeld rond open dagen.
- **TechLAB-medewerkers/beheerders** — als beheerders van content (zie 7.4).

### 3.3 Te onderzoeken [ONTBREEKT]

- Welke onderwijsniveaus (vmbo/havo/vwo) en leerjaren zijn aanwezig en gebruiken het TechLAB?
- Hoe verschillen behoeften van onderbouw en bovenbouw?
- Wat zoeken docenten concreet: lesideeën, praktische info, reserveringen, voorbeelden?
- Zijn er leerlingen met specifieke toegankelijkheidsbehoeften (bijv. dyslexie, NT2, visuele of motorische beperkingen)?
- In welke context wordt het portaal gebruikt: in de klas, thuis, op een scherm in het TechLAB zelf?

---

## 4. Vastgestelde randvoorwaarden

### 4.1 Techniek [BEVESTIGD]

- HTML5, CSS3 en vanilla JavaScript.
- Ontwerpen en ontwikkelen rechtstreeks in code.
- Externe JavaScript-libraries **alleen na overleg**.
- Onderhoudsarme, semantische en overzichtelijke code.
  > *Noot: de briefing zegt "somatische"; aangenomen wordt dat "semantische" bedoeld is.* [AANNAME]

### 4.2 Apparaten [BEVESTIGD]

- Geoptimaliseerd voor **desktops, laptops en tablets**.
- Zelfstandig te gebruiken **zonder smartphone**.

> Smartphones zijn geen primair doelapparaat. Of het portaal op smartphones wel *bruikbaar* moet zijn (graceful degradation) is nog niet besloten. [ONTBREEKT]

### 4.3 Toegankelijkheid [BEVESTIGD]

- WCAG 2.2 niveau AA als doel.

### 4.4 Gegevens [BEVESTIGD]

- Fictieve gegevens voor eventuele toegangsexperimenten (geen echte leerling- of docentgegevens).

### 4.5 Inhoud [BEVESTIGD]

- Uitsluitend de aangeleverde brontekst gebruiken; geen informatie over het TechLAB verzinnen.
- Ontbrekende content wordt als placeholder gemarkeerd tot de echte inhoud beschikbaar is.

---

## 5. Gewenste functionaliteiten

De lijst uit de briefing is een **uitgangspunt**, geen definitieve scope. Tijdens het project wordt onderzocht welke invulling daadwerkelijk waarde toevoegt.

| # | Functionaliteit (uit briefing) | Status | Opmerkingen / afhankelijkheden |
|---|---|---|---|
| F1 | Aantrekkelijke introductie tot het TechLAB | Kandidaat | Tekst uit bron beschikbaar; beeldmateriaal ontbreekt |
| F2 | Overzicht van beschikbare ruimtes | Kandidaat | Studio, Makerspace, Bibliotheek bevestigd |
| F3 | Interactieve 360°-omgeving op basis van echte foto's | Te onderzoeken | Vereist 360°-foto's (ontbreken); vanilla JS-implementatie vs. library vereist overleg; toegankelijk alternatief nodig (WCAG) |
| F4 | Vrije navigatie tussen Makerspace, Studio en Bibliotheek | Kandidaat | Kan binnen 360° of als reguliere navigatie |
| F5 | Interactieve hotspots op apparaten en objecten | Te onderzoeken | Hangt af van F3 of van alternatieve visualisatie (bijv. foto/plattegrond) |
| F6 | Informatie over apparatuur en toepassingen | Kandidaat | Alleen namen van apparaten bekend; details ontbreken |
| F7 | Instructievideo's, afbeeldingen, eventueel 3D-modellen | Te onderzoeken | Content ontbreekt; 3D vereist waarschijnlijk library (overleg); video's vereisen ondertiteling (WCAG) |
| F8 | Galerij met werk van leerlingen | Te onderzoeken | Content, toestemming (AVG/portretrecht) en beheer onduidelijk |
| F9 | Laagdrempelige toegangsmethode, *indien noodzakelijk* | Open vraag | Eerst bepalen óf toegang nodig is; experimenten met fictieve data |

### 5.1 Mogelijke aanvullende functionaliteiten [AANNAME — ter discussie]

Afgeleid uit de brontekst, niet expliciet gevraagd:

- Informatie over **TechBusters** (groep 8-programma).
- Informatie over **gebruik in vrije tijd** (wanneer, hoe, voorwaarden).
- **Boeken reserveren/verlengen** — de bron noemt dat dit mogelijk is, maar niet via welk systeem. Waarschijnlijk een doorverwijzing naar een bestaand systeem.
- **Inspiratie-/ideeënroute**: "ik wil iets maken → welke ruimte/apparaat past daarbij?"
- **Aparte ingang of laag voor docenten** (bijv. toepassingen per vak).

---

## 6. Ontwerprichting

### 6.1 Vastgesteld [BEVESTIGD]

- Onderscheidende visuele identiteit **binnen de huisstijl van het Beatrix College**.
- Gewenste uitstraling: professioneel, creatief, speels, toegankelijk, eigentijds.
- Aansluiten bij de belevingswereld van middelbare scholieren, overzichtelijk voor docenten.
- Kleuren, typografie, compositie, beeldtaal en interacties worden in **afzonderlijke ontwerpfases** bepaald.

### 6.2 Spanningsvelden om bewust mee om te gaan [AANNAME]

- **Speels vs. professioneel** — leerlingen (12–18) en docenten hebben andere verwachtingen.
- **12 vs. 18 jaar** — wat een brugklasser aanspreekt, kan een eindexamenleerling kinderachtig vinden.
- **Immersief (360°/3D) vs. toegankelijk** — rijke interactie moet een volwaardig toegankelijk alternatief hebben (toetsenbord, schermlezer, verminderde beweging).
- **Eigen identiteit vs. schoolhuisstijl** — hoeveel vrijheid is er?

---

## 7. Ontbrekende informatie

### 7.1 Huisstijl en merk
- Huisstijlhandboek Beatrix College (logo, kleuren, typografie, beeldgebruik).
- Hoeveel ruimte is er voor een eigen TechLAB-identiteit? Bestaat er al een TechLAB-logo?

### 7.2 Content en beeldmateriaal
- Foto's van de ruimtes; **360°-foto's** voor F3 (bestaan ze, of moeten ze gemaakt worden — door wie en met welke camera?).
- Specificaties van apparatuur (merken/types, aantallen, gebruiksregels, veiligheidsinstructies, benodigde begeleiding).
- Bestaande instructievideo's of handleidingen.
- Werk van leerlingen voor de galerij, inclusief toestemming voor publicatie.

### 7.3 Praktische en organisatorische informatie
- Openingstijden en tijden voor vrij gebruik.
- Hoe reserveer je een ruimte of apparaat? Zijn er kosten (bijv. materiaal voor 3D-printen/lasersnijden)?
- Is er begeleiding aanwezig (TOA, docent, TechLAB-coördinator)?
- Moeten leerlingen eerst een instructie/certificaat halen voor bijv. de lasersnijder?
- Welk systeem wordt gebruikt voor het reserveren/verlengen van boeken?
- Locatie van het TechLAB binnen de school (plattegrond).
- Details over TechBusters (data, aanmelding, inhoud).

### 7.4 Beheer en hosting
- Wie beheert en actualiseert de content na oplevering? Wat is hun technische niveau?
- Waar wordt het portaal gehost (schoolwebsite, intranet, ELO, losse site)?
- Moet het portaal koppelen aan bestaande schoolsystemen (bijv. Magister, Somtoday, ELO)?

### 7.5 Toegang en privacy
- Moet het portaal openbaar zijn of alleen voor leerlingen en docenten?
- Zo ja, welke methode past (bijv. schoolaccount/SSO, klascode, QR)? Let op: QR vereist vaak een smartphone, wat botst met de randvoorwaarde.
- AVG-eisen van de school (beeldmateriaal van leerlingen, analytics, cookies).

### 7.6 Project
- Opdrachtgever, contactpersoon en stakeholders.
- Planning, deadlines en opleverdatum.
- Mogelijkheid tot gebruikerstests met leerlingen en docenten.
- Taal: alleen Nederlands, of ook Engels (bijv. tweetalig onderwijs)?

---

## 8. Openstaande ontwerpvragen en later te nemen beslissingen

### 8.1 Strategisch
1. Welke functionaliteiten leveren aantoonbaar waarde voor de doelgroep (en welke niet)? → onderzoek/gebruikerstests.
2. Is het portaal primair een **verkenningservaring** (inspiratie) of een **praktisch hulpmiddel** (informatie, reserveren, instructies) — of beide, en in welke verhouding?
3. Eén gezamenlijke ervaring voor leerlingen en docenten, of aparte routes/lagen?
4. Is toegangsbeveiliging nodig? Zo ja, welke methode?

### 8.2 Interactie en structuur
5. Wat is de primaire navigatievorm: 360°-omgeving, plattegrond, overzicht met kaarten, of een combinatie?
6. Hoe ziet het toegankelijke alternatief voor de 360°-omgeving en hotspots eruit?
7. Hoe worden apparaten georganiseerd: per ruimte, per activiteit ("ik wil… filmen / printen / lezen"), of per vak?
8. Hoeveel diepgang per apparaat: kort overzicht, stap-voor-stap instructie, of verwijzing naar begeleiding?

### 8.3 Techniek
9. 360°-weergave in vanilla JS (bijv. CSS 3D/canvas/WebGL zelf gebouwd) of via een library (overleg vereist)?
10. 3D-modellen: wel/niet, en zo ja met welke techniek?
11. Contentbeheer: hardcoded HTML, JSON-databestanden, of een CMS?
12. Hosting en deployment.

### 8.4 Visueel (afzonderlijke ontwerpfases)
13. Kleurenpalet, typografie, compositie, beeldtaal, iconografie.
14. Animatie- en interactiestijl (met respect voor `prefers-reduced-motion`).
15. Tone of voice (aanspreekvorm *je/jij*, mate van informeelheid).

---

## 9. Scope van deze fase

Deze fase betreft **uitsluitend het vastleggen van de projectbriefing**. Ontwikkeling van de website, technische oplossingen en visuele vormgeving volgen in afzonderlijke opdrachten.

## 10. Wijzigingslog

| Datum | Wijziging |
|---|---|
| 2026-12-04 | Eerste versie op basis van projectbriefing. |
