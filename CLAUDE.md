# Astrokaleido (astrok_web)

Web de astrología psicológica: servicios con reserva, tienda de infoproductos, blog y landing del curso de carta natal. Next.js 16 (App Router) + React 19 + TypeScript estricto + Tailwind. Se despliega en Vercel (proyecto `astrok`). Idioma del sitio y de los textos: español.

## Comandos

- `npm run dev` · `npm run build` · `npm start`
- Lint: `npm run lint` (ejecuta `eslint app components context lib data`; `next lint` no existe en Next 16). No lances `eslint .` a secas (analiza `.next/` y `auditoria/`, miles de falsos errores).
- Typecheck: `npm run typecheck`
- No hay CI. La comprobación mínima antes de dar algo por bueno es build + typecheck + lint.
- Tests e2e (Playwright, `e2e/`): `npm run test:e2e` (informe: `npm run test:e2e:report`). Van contra producción (`BASE_URL` para otra URL), son de solo lectura (no envían formularios, no pagan ni reservan) y se lanzan a mano tras actualizar WordPress/plugins/tema. Primera instalación: `npx playwright install chromium`.
- Estado del lint (2026-12-01; el `any` de `cart-drawer.tsx` ya existía): 15 errores (casi todos `no-explicit-any`) y 1 warning. Ya existían; no los introduzcas nuevos.

## Arquitectura

- `app/`: páginas y rutas. `servicios/`, `tienda/`, `blog/`, `agenda/`, `checkout/`, `curso-carta-natal/`, `contacto/`, páginas legales, `sitemap.ts`, `robots.ts`.
- `app/api/`: `checkout`, `checkout/verify`, `webhook` (Stripe), `cal-webhook`, `contact`, `newsletter`, `preinscripcion`, `download`, `posts`, `products`, `revalidate`.
- `components/`: secciones del home, `cart/`, `ui/` (shadcn), `common/`.
- `context/`: carrito, notificaciones, productos.
- `lib/`: `woocommerce.ts` y `wordpress.ts` (acceso al CMS), `stripe.ts`, `signed-url.ts` (descargas), `cart-limits.ts`, `sanitize.ts`, `internal-links.ts`, `toc.ts`, `analytics.ts`, `condiciones-curso.ts` (condiciones y casillas del curso) y `email-curso.ts` (email de confirmación y HTML del PDF de condiciones).
- `scripts/`: `generar-pdf-condiciones.ts`. `public/email/` (cabecera del email del curso) y `public/docs/` (PDF de condiciones adjunto al email).
- Redirects: 301/308 en `vercel.json` (signos zodiacales, posts antiguos) y en `next.config.mjs` (servicios renombrados y `/wp-content/uploads/*` → CMS, 307). Canonical definido en cada página.

## CMS headless (cms.astrokaleido.com)

- WordPress REST (`lib/wordpress.ts`) para el blog y WooCommerce REST (`lib/woocommerce.ts`) para productos. Hay dos tipos de producto: servicios (reserva con cal.com) e infoproductos (descarga).
- Los enlaces de cal.com de cada servicio viven en el `meta_data` del producto en WooCommerce, **no en el código**.
- Catálogo con `revalidate` y revalidación bajo demanda: `/api/revalidate` protegido con `REVALIDATE_SECRET`, disparado por un mu-plugin de WordPress (posts y productos).
- `WC_AUTH_USER` / `WC_AUTH_PASSWORD` son usuario de WP + Application Password (no la contraseña de login). Si fallan, lo hacen en silencio: comprueba el envío del formulario de contacto tras tocarlos.
- Variables de entorno: `NEXT_PUBLIC_WORDPRESS_URL`, `WC_CONSUMER_KEY/SECRET`, `WC_AUTH_*`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `CAL_WEBHOOK_SECRET`, `DOWNLOAD_SECRET`, `REVALIDATE_SECRET`, `BREVO_*`, `RESEND_*`, `NEXT_PUBLIC_APP_URL`. Nunca imprimas ni commitees sus valores.

## Curso de pago (categoría WooCommerce `cursos`)

- El curso es un producto variable (modalidades: pago único / fraccionado, con precio de oferta programado en WooCommerce). Está publicado pero en la categoría `cursos`, que no sale en `/tienda` ni en el sitemap: solo se llega con el enlace directo. En su ficha no se preselecciona modalidad y el precio mostrado es el total (modalidad más cara).
- `lib/condiciones-curso.ts` es la **única fuente** del texto de las condiciones, de las tres casillas, de la versión (`VERSION_CONDICIONES`) y del inicio del curso. Lo usan el recuadro con scroll del carrito (`components/cart/cart-drawer.tsx`), la página `/curso-carta-natal/condiciones`, `/api/checkout` y el email.
- Casillas: 1 (condiciones) y 3 (grabación) siempre; la 2 (inicio anticipado, art. 103 TRLGDCU) solo desde 14 días antes del inicio (`requiereInicioAnticipado`, hora de Madrid). `/api/checkout` las exige en el servidor y guarda en los metadatos de la sesión de Stripe la versión, la fecha y el estado de cada una.
- `/api/webhook` reconoce un curso por `session.metadata.condiciones_version` y envía el email de `buildCursoEmail` con el PDF de condiciones adjunto (Resend, por URL pública `/docs/<nombre>.pdf`). Sin esa rama, un curso recibiría el email de "solicitud de sesión".
- **Si cambia el texto de las condiciones:** subir `VERSION_CONDICIONES`/`FECHA_VERSION_CONDICIONES`, cambiar el nombre del PDF (`ARCHIVO_PDF` en `email-curso.ts`), ejecutar `npx tsx scripts/generar-pdf-condiciones.ts` y commitear el PDF nuevo. Quitar el antiguo solo si ya nadie lo necesita.
- Fechas del curso en `app/curso-carta-natal/edicion.ts` (landing) y en el texto de las condiciones/email: si cambian, tocar los tres sitios.
- Precios de oferta: antes de cada envío de campaña, comprobar por la API REST de WooCommerce que los precios vigentes son los esperados (el cron de WordPress puede fallar).

## Reglas y trampas conocidas

- **No uses jsdom ni isomorphic-dompurify**: dan 500 en las funciones serverless de Vercel (`ERR_REQUIRE_ESM`). Para sanear HTML usa `sanitize-html` (`lib/sanitize.ts`).
- **Emails en texto suelto**: Cloudflare (delante de Vercel) reescribe cualquier `usuario@dominio` que vea en el HTML como `[email protected]`, y el HTML deja de coincidir con el de React (error de hidratación #418). Para mostrar un email como texto usa `<EmailText />` (`components/common/email-text.tsx`); en enlaces `mailto:` no da problema.
- Analítica: GA4 con Consent Mode. `gtag.js` no se carga hasta que hay consentimiento real. Los botones del banner de cookies son violeta sólido `#4a3f74`.
- Newsletter: la de la portada y la landing del curso guardan en Brevo (`BREVO_NEWSLETTER_LIST_ID` = lista 3, "SuscriptoresAstrokaleido"). Resend se usa solo para avisos internos y el formulario de contacto.
- Blog: no cambies slugs sin añadir redirect 301 y actualizar enlaces internos. Los 12 signos zodiacales ya tienen 308 definitivo.
- El alt de los logos ("Logotipo Astrokaleido") está pendiente y solo se cambia cuando ella lo pida.

## Zonas sensibles (revisar con cuidado, no cambiar a la ligera)

Pagos y webhooks (`api/checkout`, `api/webhook`, `api/cal-webhook`), URLs firmadas y descargas (`lib/signed-url.ts`, `api/download`), sanitización de HTML, redirects y canonicals (SEO), y cualquier envío de correo o revalidación.

## Flujo de trabajo

- Al empezar una sesión, mira `git log -5` y `git status` antes de proponer nada: puede haber otra sesión de Claude (VS Code o terminal) que haya cambiado o commiteado cosas. Lo que dice el repositorio manda sobre lo que recuerde la conversación.
- Ramas: `main` es producción. `landing-curso` ya está fusionada en `main` (2026-11-26 y 2026-12-04). Trabaja en la rama actual (hoy `confirmacion-curso`, pendiente de fusionar). Sin credenciales de GitHub en el terminal: el merge y el push los hace la usuaria desde VS Code.
- Avisos de consola solo en desarrollo, anteriores y sin importancia: `<Script>` de gtag en `app/layout.tsx` (React 19) y `DialogContent` sin descripción en el carrito.
- Cuando la usuaria da por bueno un bloque de cambios, haz commit sin preguntar en la rama de trabajo. Merge y push siempre se piden antes.
- Commits en español con prefijo convencional (`feat:`, `fix:`, …).
- `auditoria/` es material de análisis SEO sin versionar; no lo toques ni lo incluyas en commits.
- No hay `gh` ni `vercel` CLI: usa la API pública de GitHub con `curl` y `npx vercel curl` para previews protegidas.
