import { inject, pageview, track } from "@vercel/analytics";
import { profile } from "./data/profile";

/**
 * Vercel Web Analytics: visitas (automático) + clics en los botones clave.
 *
 * Los clics se envían de dos formas:
 * - `track()`: evento personalizado. Vercel solo lo muestra en planes Pro/Enterprise.
 * - `pageview()` virtual en `/clic/<nombre>`: aparece en el panel "Pages" también
 *   en el plan Hobby (gratis), así se puede ver cuántas veces se descargó el CV.
 *
 * Se usa un único listener delegado en `document`, así no hace falta tocar
 * cada componente: alcanza con que el link tenga el href correspondiente.
 */

type ClickName =
  | "descargar-cv-es"
  | "descargar-cv-en"
  | "email"
  | "linkedin"
  | "github"
  | "link-externo";

function classify(a: HTMLAnchorElement): ClickName | null {
  const href = a.getAttribute("href") ?? "";
  if (href === profile.cvUrl) return "descargar-cv-es";
  if (href === profile.cvUrlEn) return "descargar-cv-en";
  if (href.startsWith("mailto:")) return "email";
  if (href === profile.links.linkedin) return "linkedin";
  if (href === profile.links.github) return "github";
  if (/^https?:\/\//.test(href) && a.host !== window.location.host) return "link-externo";
  return null;
}

/** En qué parte de la página está el link (hero, nav, contact, projects, footer…). */
function locate(a: HTMLElement): string {
  const area = a.closest("section, header, footer");
  if (!area) return "otro";
  if (area.tagName === "HEADER") return "nav";
  if (area.tagName === "FOOTER") return "footer";
  return area.id || "hero";
}

function onClick(e: MouseEvent) {
  const a = (e.target as Element | null)?.closest?.("a");
  if (!a) return;
  const name = classify(a);
  if (!name) return;

  const ubicacion = locate(a);
  const props: Record<string, string> = { ubicacion };
  if (name === "link-externo") props.destino = a.href.slice(0, 255);

  track(name, props);
  const path = `/clic/${name}`;
  pageview({ route: path, path });
}

export function initAnalytics() {
  inject({ mode: import.meta.env.DEV ? "development" : "production" });
  document.addEventListener("click", onClick, { capture: true });
}
