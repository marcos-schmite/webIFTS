import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { NOMBRE_SITIO, SEO_404, seoDeRuta, tituloDocumento } from '../data/seo.js';

function fijarMeta(atributo, clave, valor) {
  let etiqueta = document.head.querySelector(`meta[${atributo}="${clave}"]`);
  if (!etiqueta) {
    etiqueta = document.createElement('meta');
    etiqueta.setAttribute(atributo, clave);
    document.head.appendChild(etiqueta);
  }
  etiqueta.setAttribute('content', valor);
}

function fijarCanonica(url) {
  let enlace = document.head.querySelector('link[rel="canonical"]');
  if (!url) {
    enlace?.remove();
    return;
  }
  if (!enlace) {
    enlace = document.createElement('link');
    enlace.rel = 'canonical';
    document.head.appendChild(enlace);
  }
  enlace.href = url;
}

// Al navegar entre páginas, actualiza título, descripción, dirección canónica y etiquetas
// para redes. La primera carga ya llega con todo esto desde el HTML que genera scripts/seo.mjs.
export default function useSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const pagina = seoDeRuta(pathname);
    const titulo = pagina ? tituloDocumento(pagina) : `${SEO_404.titulo} · ${NOMBRE_SITIO}`;
    const descripcion = (pagina ?? SEO_404).descripcion;

    document.title = titulo;
    fijarMeta('name', 'description', descripcion);
    fijarMeta('property', 'og:title', titulo);
    fijarMeta('property', 'og:description', descripcion);
    fijarMeta('name', 'robots', pagina ? 'index, follow' : 'noindex');

    // Se respeta el dominio de la dirección canónica generada al compilar, si la hay.
    const canonicaActual = document.head.querySelector('link[rel="canonical"]')?.href;
    const origen = canonicaActual ? new URL(canonicaActual).origin : window.location.origin;
    const url = pagina ? `${origen}${pagina.ruta}` : null;
    fijarCanonica(url);
    if (url) fijarMeta('property', 'og:url', url);
  }, [pathname]);
}
