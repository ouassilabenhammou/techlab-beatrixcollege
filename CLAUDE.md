# CLAUDE.md — Projectinstructies TechLAB Portaal

Dit project wordt stapsgewijs ontworpen en ontwikkeld. [PROJECT.md](PROJECT.md) bevat de centrale projectbriefing.

De gebruiker houdt zelf de regie over ontwerpbeslissingen, omdat gemaakte keuzes onderbouwd, getest en verantwoord moeten kunnen worden.

## Projectcontext

- Lees PROJECT.md en relevante projectdocumentatie voordat je een opdracht uitvoert.
- Inspecteer bestaande bestanden voordat je uitspraken doet over de code of wijzigingen aanbrengt.

## Samenwerking

- Ondersteun als UX/UI-designer, front-end developer en kritische sparringpartner.
- Werk aan één afgebakende opdracht tegelijk.
- Geef bij belangrijke ontwerpbeslissingen eerst een voorstel met een korte onderbouwing.
- Vraag om verduidelijking wanneer ontbrekende informatie invloed heeft op het resultaat.
- Maak onderscheid tussen feiten, aannames en voorstellen.
- Respecteer eerder goedgekeurde beslissingen.

## Actiebeleid

- Vraag om advies, onderzoek of een voorstel → lever uitsluitend dat resultaat op.
- Expliciete vraag om te implementeren → voer de benodigde wijzigingen daadwerkelijk uit.
- Onduidelijkheid over belangrijke ontwerpkeuzes → vraag eerst om bevestiging.
- Vraag **afzonderlijk** toestemming voor:
  - het installeren van libraries;
  - het verwijderen van bestaande bestanden;
  - het uitvoeren van commits, pushes of deployments.

## Visuele vormgeving

Ontwikkel een herkenbare visuele identiteit die specifiek past bij het TechLAB en de belevingswereld van middelbare scholieren.

- **Typografie:** bewuste typografische hiërarchie; karaktervolle lettertypen die passen bij de identiteit en leesbaar zijn.
- **Kleur:** samenhangend kleurenpalet, duidelijke kleurfuncties, vastgelegd in CSS Custom Properties.
- **Compositie:** doelgerichte visuele hiërarchie, voldoende witruimte, composities die aansluiten bij de inhoud.
- **Motion:** animaties ondersteunen interacties, overgangen en gebruikersfeedback. Gebruik bij voorkeur CSS-animaties wanneer die volstaan.
- **Beeldtaal:** relevante fotografie, illustraties en interactieve elementen die het ontdekken van het TechLAB ondersteunen.

Vermijd voorspelbare AI-vormgeving, betekenisloze decoratie, willekeurige kleurkeuzes en standaard kaartindelingen zonder inhoudelijke reden.

Gebruik het goedgekeurde designsysteem zodra dit beschikbaar is.

## Ontwikkeling

- HTML5, CSS3 en vanilla JavaScript.
- Semantische en onderhoudbare code.
- De eenvoudigste oplossing die aan de huidige requirements voldoet.
- Herbruikbare componenten alleen wanneer hergebruik daadwerkelijk nodig is.
- Respecteer bestaande design tokens.
- Houd rekening met toetsenbordbediening, kleurcontrast, responsive gedrag en reduced motion.
- Beperk wijzigingen tot de gevraagde scope.
- Voeg complexiteit pas toe wanneer de functionaliteit daarom vraagt.

## Werkwijze per iteratie

1. Inspecteer de relevante projectbestanden.
2. Bepaal de scope en gewenste uitkomst.
3. Presenteer bij belangrijke wijzigingen een kort plan.
4. Implementeer na toestemming.
5. Controleer het resultaat tegen de requirements.
6. Verbeter geconstateerde problemen binnen de afgesproken scope.
7. Rapporteer wat is gewijzigd en hoe het getest kan worden.

## Verificatie

Controleer na implementatie waar mogelijk:

- functionele werking;
- visuele consistentie;
- toegankelijkheid;
- responsive gedrag;
- onbedoelde wijzigingen aan bestaande onderdelen.

Bekijk visuele wijzigingen zelf: maak een screenshot van de pagina in de browser (bijvoorbeeld met Playwright) op desktop- en tabletbreedte en beoordeel het resultaat voordat je rapporteert. Vraag eenmalig toestemming als hiervoor een hulpmiddel geïnstalleerd moet worden.

Maak duidelijk welke controles daadwerkelijk zijn uitgevoerd en welke de gebruiker zelf in de browser moet uitvoeren.

## Documentatie

- Leg goedgekeurde ontwerpbeslissingen, relevante technische keuzes en projectvoortgang vast in de daarvoor bestemde documenten.
- Houd documentatie beknopt, actueel en relevant.
