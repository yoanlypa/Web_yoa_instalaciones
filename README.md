# Yoa Instalaciones — Web portfolio

Web de presentación para mostrar trabajos de manitas (reparaciones básicas,
instalaciones y carpintería a medida), con botón de contacto directo a
WhatsApp y un código QR listo para imprimir en tarjeta de presentación.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Editar el contenido

Casi todo el contenido del sitio (nombre del negocio, teléfono/WhatsApp,
redes sociales, servicios y fotos de la galería) está centralizado en:

```
src/lib/site-config.js
```

- **`whatsappNumber`**: número en formato internacional sin espacios ni `+`
  (ej. `34600000000`). Se usa para generar el enlace `wa.me`.
- **`instagramUrl` / `facebookUrl`**: enlaces a las redes. Si `facebookUrl`
  está vacío, su icono no se muestra.
- **`services`**: lista de servicios mostrados en la sección "Servicios".
- **`gallery`**: fotos/vídeos de trabajos realizados. Las imágenes viven en
  `public/images/trabajos/` (también admite vídeos, con `type: "video"`).

El texto de la sección "Sobre mí" (`src/components/About.js`) es un
placeholder editable — personalízalo con tu experiencia real.

### Banner 3D y rendimiento

- `HeroScene.js` enseña de entrada una imagen fija (`src/assets/hero/`) y, con
  la página ya cargada, la cambia por la escena 3D (`three/AssemblyScene.js`).
- La escena solo dibuja con scroll o ratón y se detiene tras unos segundos.
- Sin tarjeta gráfica, con ahorro de datos o con "reducir movimiento" activado,
  se quedan las imágenes fijas, una por fase. Si cambias el mueble de la escena,
  hay que volver a capturar esas tres imágenes.
- Las fotos de trabajos se sirven solas al tamaño justo según su proporción.

### Formulario de contacto

El formulario (`src/components/ContactForm.js`) no usa ningún backend: al
enviarlo, arma un mensaje con los datos (nombre, teléfono, servicio, fecha,
detalles) y abre WhatsApp con el mensaje ya escrito, listo para enviar.

### Código QR para la tarjeta

La ruta `/qr` genera un código QR que apunta automáticamente al dominio
donde esté desplegada la web (usa `window.location.origin`, así que no hay
que regenerarlo a mano). Para obtener el PNG:

1. Despliega la web (o pruébala en local).
2. Visita `/qr`.
3. Pulsa "Descargar PNG" e imprímelo en la tarjeta.

## Desplegar en Vercel con dominio propio

El dominio de este proyecto es **yoainstalaciones.com** (Namecheap), ya
configurado como valor por defecto en `src/app/layout.js`.

1. Entra en [vercel.com/new](https://vercel.com/new) e importa este
   repositorio (`Web_yoa_instalaciones`).
2. Vercel detecta Next.js automáticamente, no hace falta configurar nada
   más para desplegar.
3. Ve a **Project Settings → Domains** y añade `yoainstalaciones.com`.
   Vercel mostrará los registros DNS a crear (normalmente un `A` para `@`
   apuntando a `76.76.21.21` y un `CNAME` para `www` apuntando a
   `cname.vercel-dns.com`) — añádelos en Namecheap, en **Advanced DNS**.
4. Cuando el DNS propague, Vercel activa el certificado SSL solo.
5. Visita `/qr` en `https://yoainstalaciones.com/qr` para descargar el QR
   definitivo con el dominio real.
