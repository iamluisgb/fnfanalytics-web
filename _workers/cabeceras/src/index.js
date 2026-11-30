// Cabeceras de seguridad y caché para fnfanalytics.com (GitHub Pages detrás).
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.ign.es https://sigpac-hubcloud.es",
  "font-src 'self' data:",
  "connect-src 'self' https://cloud.umami.is https://fnf-formulario.luisgonzalezb93.workers.dev https://sigpac-hubcloud.es https://api.github.com",
  "media-src 'self' data: blob:",
  "worker-src 'self' blob:",
  "frame-src 'self'",
  "frame-ancestors 'self'", // la portada incrusta demo/inteligencia.html
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');

const SEGURIDAD = {
  'Strict-Transport-Security': 'max-age=31536000',
  'Content-Security-Policy': CSP,
  'X-Frame-Options': 'SAMEORIGIN',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(self), payment=(), usb=()',
};

const ANIO = 'public, max-age=31536000, immutable';
const MES = 'public, max-age=2592000';

// Estáticos: un año. Si cambias una imagen o una fuente, cámbiale el nombre (o usa ?v=),
// o quien ya la tenga seguirá viendo la vieja hasta un año.
function cache(url) {
  const p = url.pathname;
  if (url.searchParams.has('v')) return ANIO;                   // versionado por scripts/versionar.py
  if (/^\/(assets|herramientas|usos|plantillas)\/.+\.(webp|png|jpe?g|svg|avif|gif|ico|woff2?)$/.test(p)) return ANIO;
  if (/^\/[^/]+\.(png|ico|jpg)$/.test(p)) return ANIO;          // iconos y og.jpg en la raíz
  if (/\.(css|js|json)$/.test(p)) return MES;                   // sin versión: un mes
  return null;                                                  // HTML y lo demás: lo que diga Pages
}

// CSS minificado al vuelo: el repo guarda el CSS legible y el navegador recibe el compacto.
// Conservador: quita comentarios y espacios alrededor de { } : ; , y nada más.
function minificarCss(t) {
  return t
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};,>])\s*/g, '$1')
    .replace(/:\s+/g, ':')
    .replace(/;}/g, '}')
    .trim();
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    // El HTML también se guarda en el borde 5 minutos (Pages ya pide 10): evita ir a GitHub en
    // cada visita. Tras publicar, un cambio tarda como mucho 5 minutos en verse.
    const res = request.method === 'GET'
      ? await fetch(request, { cf: { cacheEverything: true, cacheTtl: 300 } })
      : await fetch(request);
    const css = res.ok && !url.pathname.endsWith('.min.css') && (res.headers.get('content-type') || '').startsWith('text/css');
    const r = css ? new Response(minificarCss(await res.text()), res) : new Response(res.body, res);
    for (const [k, v] of Object.entries(SEGURIDAD)) r.headers.set(k, v);
    const cc = res.ok ? cache(url) : null;
    if (cc) r.headers.set('Cache-Control', cc);
    return r;
  },
};
