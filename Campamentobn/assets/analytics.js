/*
 * Google Analytics 4 para la página del campamento (que se publica tal cual, sin compilar).
 * Hace lo mismo que js/analytics.ts en el resto del sitio, con el mismo ID: si cambia, cambiarlo en los dos.
 *
 * - Solo mide en agrupacionjuvenil.com: en `npm run dev` o en pruebas no carga nada.
 * - De la dirección se manda solo la ruta y los parámetros utm_* (nunca tokens ni datos personales).
 * - window.milisEvento('nombre') registra una acción puntual (por ejemplo, una postulación enviada).
 */
(function () {
  var MEASUREMENT_ID = 'G-WSVFMFHD45';
  var activo = window.location.hostname === 'agrupacionjuvenil.com';

  window.milisEvento = function (nombre, datos) {
    if (activo && window.gtag) window.gtag('event', nombre, datos || {});
  };
  if (!activo) return;

  function sinDatosPrivados(href) {
    try {
      var url = new URL(href), quedan = new URLSearchParams();
      url.searchParams.forEach(function (valor, clave) { if (clave.indexOf('utm_') === 0) quedan.append(clave, valor); });
      var q = quedan.toString();
      return url.origin + url.pathname + (q ? '?' + q : '');
    } catch (e) {
      return '';
    }
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID, {
    page_location: sinDatosPrivados(window.location.href),
    page_referrer: document.referrer ? sinDatosPrivados(document.referrer) : '',
  });
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
  document.head.appendChild(s);
})();
