# TechLAB - Design System

## Kleuren

- base = oorspronkelijke kleur
- tint = wit toegevoegd
- shade = zwart toegevoegd
- het getal is het percentage: --blauw-tint-20 is blauw/base met 20% wit, --oranje-shade-30 is oranje/base met 30% zwart.
- neutraal-shade-\* gaat uit van (--neutral-base): hoe hoger het getal, hoe grijzer.

## Lettertypes

| Lettertype  | Gewichten     | Gebruik                     |
| ----------- | ------------- | --------------------------- |
| Nunito Sans | 600, 700, 800 | Koppen                      |
| Inter       | 400, 500, 700 | Lopende en functinele tekst |

## Typografie per element

| Element                           | Token                                 |
| --------------------------------- | ------------------------------------- |
| h1 t/m h6                         | --heading-1-font t/m --heading-6-font |
| body, p                           | --body-default-font                   |
| .text-large (intro onder een kop) | --body-large-font                     |
| small, .text-small                | --body-small-font                     |
| figcaption, .caption              | --body-caption-font                   |
| Knop                              | --functioneel-knop-font               |
| Filter                            | --functioneel-filter-font             |
| Headerlink                        | --functioneel-navigatie-font          |
| Headerlink, huidige pagina        | --functioneel-navigatie-actief-font   |
| Footerlink                        | --functioneel-footer-font             |
| Footerlink, huidige pagina        | --functioneel-footer-actief-font      |

## Layout

| Onderdeel | CSS                                                                                                                  |
| --------- | -------------------------------------------------------------------------------------------------------------------- |
| Container | max-width: var(--container-max-width); margin-inline: auto; padding-inline: var(grid-marge); box-sizing: border-box; |
| Grid      | display: grid; grid-template-columns: repeat(var(--grid-kolommen), 1fr; gap: var(--grid-gutter));                    |
| Afstanden | --spacing-4 t/m --spacing-96                                                                                         |
| Focus     | outline: var(--border-2) solid var(--rand-focus); outline-offset: var(--border-2);                                   |

## Componenten

### Knop (CTA)

Padding var(--spacing-16) var(--spacing-24) • radius --radius-8 • icoon na de tekst, gap --spacing-8.

| Variant              | Default                                     | Hover               | Pressed               | Disabled               |
| -------------------- | ------------------------------------------- | ------------------- | --------------------- | ---------------------- |
| Wit-achtergrond      | --knop-default                              | --knop-hover        | --knop-pressed        | --knop-disabled        |
| Wit-tekst            | --tekst-primair                             | --tekst-primair     | --tekst-primair       | --tekst-disabled       |
| Wit-rand             | var(--border-1) solid var(--rand-standaard) | idem                | idem                  | idem                   |
| Oranje - achtergrond | --knop-oranje-default                       | --knop-oranje-hover | --knop-oranje-pressed | --knop-oranje-disabled |

### Filter

Padding var(--spacing-16) var(--spacing-24) • radius --radius-8.

| State       | Niet actief           | Actief                                                  |
| ----------- | --------------------- | ------------------------------------------------------- |
| Achtergrond | zelfde als witte knop | --filter-actief-default / -hover / -pressed / -disabled |
| Tekst       | --tekst-primair       | --tekst-op-donker                                       |

### Links

Padding var(--spacing-4) var(--spacing-8) • radius --radius-8 • geen disabled state.

| State          | Header                                                                          | Footer                           |
| -------------- | ------------------------------------------------------------------------------- | -------------------------------- |
| Default        | --tekst-navigatie                                                               | --tekst-footer-link              |
| Hover          | onderstreept                                                                    | onderstreept                     |
| Pressed        | onderstreet, 70% dekking                                                        | onderstreept                     |
| Huidige pagina | --functioneel-navigatie-actief-font, achtergrond --achtergrond-navigatie-actief | --functioneel-footer-actief-font |

Onderstreping: text-decoration: underline; text-decoration-thickness: 0.13em; text-underline-offset: 0.4em;

### Header

| Onderdeel   | Token                |
| ----------- | -------------------- |
| Achtergrond | --achtergrond-header |
| Radius      | --radius-16          |
| Logo        | --wit-oranje variant |

### Footer

| Onderdeel   | Token                |
| ----------- | -------------------- |
| Achtergrond | --achtergrond-footer |
| Radius      | --radius-16          |
| Koptitel    | --tekst-footer-kop   |
| Links       | --tekst-footer-link  |
| Logo        | groen-oranje variant |

### Afbeeldingen

| Onderdeel | Token       |
| --------- | ----------- |
| Hero      | --radius-16 |
| Hero-overlay | linear-gradient(to right, var(--overlay-hero-start), var(--overlay-hero-eind)) |
| Galerij   | --radius-16 |
