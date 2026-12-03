// Leer/guardar el contenido de la tienda.
// Modo PRUEBA: agregar ?prueba a la dirección (o si no hay Supabase configurado):
// todo queda en este navegador (localStorage), fotos incluidas. Sirve para probar el panel sin tocar nada real.
var PRUEBA = /[?&]prueba\b/.test(location.search) || sessionStorage.getItem('mp-prueba') === '1' || !CFG.SB_URL;
if (PRUEBA) sessionStorage.setItem('mp-prueba', '1');
var CLAVE_PRUEBA = 'mp-prueba-' + CFG.TIENDA;

function copiar(o) { return JSON.parse(JSON.stringify(o)); }

// Lo guardado pisa la base campo por campo (así un campo nuevo de la base aparece aunque el guardado sea viejo).
// Las listas se reemplazan enteras.
function fusionar(base, extra) {
  if (Array.isArray(base) || typeof base !== 'object' || base === null) return extra === undefined ? base : extra;
  var r = {};
  Object.keys(base).forEach(function (k) { r[k] = fusionar(base[k], extra ? extra[k] : undefined); });
  if (extra && typeof extra === 'object') Object.keys(extra).forEach(function (k) { if (!(k in r)) r[k] = extra[k]; });
  return r;
}

function leerContenido() {
  if (PRUEBA) {
    var g = null;
    try { g = JSON.parse(localStorage.getItem(CLAVE_PRUEBA) || 'null'); } catch (e) {}
    return Promise.resolve(fusionar(copiar(CONTENIDO_BASE), g));
  }
  var url = CFG.SB_URL + '/rest/v1/tienda_sitios?id=eq.' + encodeURIComponent(CFG.TIENDA) + '&select=contenido';
  return fetch(url, { headers: { apikey: CFG.SB_KEY, Authorization: 'Bearer ' + CFG.SB_KEY }, cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (filas) { return fusionar(copiar(CONTENIDO_BASE), filas[0] && filas[0].contenido); });
}

// Texto seguro para meter en HTML; *esto* → <em>esto</em>
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function conDorado(s) { return esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>'); }
function sinAsteriscos(s) { return String(s || '').replace(/\*/g, ''); }
