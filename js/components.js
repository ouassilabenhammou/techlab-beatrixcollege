// Laadt gedeelde onderdelen (zoals de header) in op elke pagina.
// Zet op de pagina een element met data-component="header" waar de header moet komen.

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
  const links = document.querySelectorAll(".header__link");

  links.forEach((link) => {
    const linkPad = new URL(link.href).pathname;
    const map = linkPad.slice(0, linkPad.lastIndexOf("/") + 1);

    if (linkPad === pad) {
      link.setAttribute("aria-current", "page");
    } else if (map !== "/" && pad.startsWith(map)) {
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
