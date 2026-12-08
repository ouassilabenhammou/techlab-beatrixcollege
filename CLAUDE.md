# Claude.md

## Design

Lees @design/DESIGN.md voordat je UI-code schrijft of aanpast. Alle tokens staan in `token.css`

### Altijd

- Gebruik een token uit `token.css` voor elke kleur, lettertype, afstand, radius en randdikte.
- Gebruik in componenten de functionele tokens: `--tekst-primair`, `--knop-oranje-hover`, niet de basiskleuren: `--blauw-base`
- Zet typografie met de shorthand: `font: var(--body-default-font);`
- Geef de link van de huidige pagina `aria-current="page"`
- Geef elk interactief element een zichtbare focus met `:focus-visible`
- Gebruik `<button></button>` voor acties en `<a></a>` voor navigatie.

### Nooit

- Geen hexcode, `rgb()`, losse px-waarde of lettertypenaam direct in een component.
- Geen `font-size: var(--*-font);` de `-font`-tokens werken alleen met `font:`
- Geen mobiele varianten. Het project ondersteunt alleen desktop: ≥1280px en tablet: 768-1279px.
- Geen nieuwe tokens toevoegen zonder het eerst te vragen.

### Twijfel

Bestaat er geen token of component voor wat je nodig hebt? Stop en vraag het.
