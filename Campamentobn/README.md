# Protagonistas del Bien Común 2027

Sitio del campamento nacional de Milicianos universitarios (Mendoza, 15 al 22 de enero de 2027).
Publicado en https://agrupacionjuvenil.com/Campamentobn/ (Hostinger).

Es un sitio estático: HTML, CSS y JS en `index.html`, sin compilación.

- `index.html`: toda la página.
- `assets/v2/`: fotos (WebP), logos, imagen para compartir (`og.jpg`) e ícono.
- `assets/v2/video/`: testimonios, audio del fogón y guitarra de fondo.
- `assets/v2/fonts/`: Raleway e Inter Tight, servidas desde el propio sitio (licencia OFL).
- `assets/analytics.js`: Google Analytics (solo mide en agrupacionjuvenil.com; mismo ID que `js/analytics.ts`).
- `.htaccess`: excepciones de seguridad solo para esta carpeta (hoy ninguna: rige la del sitio).
- `favicon.png`

## Precios

El "pase de embarque" (sección *Lo práctico*) muestra el precio final según la ciudad de salida que elige
cada persona, con sus dos cuotas: la 1ª es el costo base y la 2ª el costo adicional. La tabla está en
`index.html`, en la lista `CIUDADES` del bloque `/* pase de embarque */`; la opción "Milicianos (ambos
campamentos)" (descuento para quienes también van al de las menores) está justo debajo, en `MILICIANOS`.

## Inscripción y pago

La inscripción formal (individual, con el pago de la 1ª cuota, hasta el 20/12/2026) se hace en la plataforma de
FASTA Córdoba. Los botones "Inscribirme y pagar" (en el pase, en *Postularme* y después de enviar el formulario)
llevan ahí: con una ciudad elegida en el pase, directo a la opción que corresponde ("Milicianos y Comando" o la
de "Reino del Padre"); sin elegir, a la portada. Las direcciones están en `index.html`, en `INSCRIPCION`.
Cada clic se mide en Analytics como `ir_a_inscripcion`.

## Consultas (formulario de la página)

El formulario es para quienes tienen dudas: guarda los datos en la base del sitio
(`POST /api/campamento/postulaciones`) y los admins los ven en https://agrupacionjuvenil.com/admin →
*Postulaciones* (y los descargan en Excel) para escribirles por WhatsApp. Si el envío falla, la página ofrece
escribir directo por WhatsApp a la Guardia de Mendoza.

## Publicar

Como todo el sitio: los cambios se hacen en la rama `desarrollo`, se prueban en local (`npm run dev` →
http://localhost:5173/Campamentobn/) y se pasan a `main` cuando están listos; GitHub Actions («Publicar en
Hostinger») copia esta carpeta tal cual a `public_html/Campamentobn/`. Las rutas del HTML llevan el prefijo `/Campamentobn/`.

Pendiente: tipografía Coolvetica (Adobe Fonts). Falta el ID del kit: agregar en el `<head>` el
`<link rel="stylesheet" href="https://use.typekit.net/ID.css">`, sumar `agrupacionjuvenil.com` al kit y permitir
`use.typekit.net` (y `p.typekit.net`) en `style-src`/`font-src` de la CSP, en el `.htaccess` de esta carpeta.
