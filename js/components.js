// Laadt gedeelde onderdelen (header en footer) in op elke pagina.
// Zet op de pagina een element met data-component="header" of "footer" waar het onderdeel moet komen.

async function laadComponent(plek, naam) {
  const antwoord = await fetch(`/components/${naam}.html`);
  if (!antwoord.ok) {
    console.error(`Component "${naam}" kon niet geladen worden.`);
    return;
  }
  plek.outerHTML = await antwoord.text();
}

function markeerHuidigePagina() {
  const pad = window.location.pathname === "/" ? "/index.html" : window.location.pathname;
  const links = document.querySelectorAll(".header__link, .footer__link");

  links.forEach((link) => {
    const url = new URL(link.href);
    if (url.origin !== window.location.origin) return; // Externe links overslaan

    const linkPad = url.pathname;
    const map = linkPad.slice(0, linkPad.lastIndexOf("/") + 1);

    if (linkPad === pad) {
      link.setAttribute("aria-current", "page");
    } else if (map !== "/" && pad.startsWith(map) && link.matches(".header__link")) {
      // Subpagina, bijvoorbeeld /ruimtes/studio.html hoort bij "Ruimtes".
      link.setAttribute("aria-current", "true");
    }
  });
}

async function laadComponenten() {
  const plekken = document.querySelectorAll("[data-component]");
  await Promise.all(
    [...plekken].map((plek) => laadComponent(plek, plek.dataset.component)),
  );
  markeerHuidigePagina();
}

laadComponenten();
