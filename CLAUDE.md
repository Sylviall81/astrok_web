# Astrokaleido (astrok_web)

Web de astrología psicológica: servicios con reserva, tienda de infoproductos, blog y landing del curso de carta natal. Next.js 16 (App Router) + React 19 + TypeScript estricto + Tailwind. Se despliega en Vercel (proyecto `astrok`). Idioma del sitio y de los textos: español.

## Comandos

- `npm run dev` · `npm run build` · `npm start`
- Lint: `npm run lint` (ejecuta `eslint app components context lib data`; `next lint` no existe en Next 16). No lances `eslint .` a secas (analiza `.next/` y `auditoria/`, miles de falsos errores).
- Typecheck: `npm run typecheck`
- No hay CI. La comprobación mínima antes de dar algo por bueno es build + typecheck + lint.
- Tests e2e (Playwright, `e2e/`): `npm run test:e2e` (informe: `npm run test:e2e:report`). Van contra producción (`BASE_URL` para otra URL), son de solo lectura (no envían formularios, no pagan ni reservan) y se lanzan a mano tras actualizar WordPress/plugins/tema. Primera instalación: `npx playwright install chromium`.
- Estado del lint (2026-12-01): 15 errores (casi todos `no-explicit-any`) y 1 warning. Ya existían; no los introduzcas nuevos.

## Arquitectura

- `app/`: páginas y rutas. `servicios/`, `tienda/`, `blog/`, `agenda/`, `checkout/`, `curso-carta-natal/`, `contacto/`, páginas legales, `sitemap.ts`, `robots.ts`.
- `app/api/`: `checkout`, `checkout/verify`, `webhook` (Stripe), `cal-webhook`, `contact`, `newsletter`, `preinscripcion`, `download`, `posts`, `products`, `revalidate`.
- `components/`: secciones del home, `cart/`, `ui/` (shadcn), `common/`.
- `context/`: carrito, notificaciones, productos.
- `lib/`: `woocommerce.ts` y `wordpress.ts` (acceso al CMS), `stripe.ts`, `signed-url.ts` (descargas), `cart-limits.ts`, `sanitize.ts`, `internal-links.ts`, `toc.ts`, `analytics.ts`.
- Redirects: 301/308 en `vercel.json` (signos zodiacales, posts antiguos) y en `next.config.mjs` (servicios renombrados y `/wp-content/uploads/*` → CMS, 307). Canonical definido en cada página.

## CMS headless (cms.astrokaleido.com)

- WordPress REST (`lib/wordpress.ts`) para el blog y WooCommerce REST (`lib/woocommerce.ts`) para productos. Hay dos tipos de producto: servicios (reserva con cal.com) e infoproductos (descarga).
- Los enlaces de cal.com de cada servicio viven en el `meta_data` del producto en WooCommerce, **no en el código**.
- Catálogo con `revalidate` y revalidación bajo demanda: `/api/revalidate` protegido con `REVALIDATE_SECRET`, disparado por un mu-plugin de WordPress (posts y productos).
- `WC_AUTH_USER` / `WC_AUTH_PASSWORD` son usuario de WP + Application Password (no la contraseña de login). Si fallan, lo hacen en silencio: comprueba el envío del formulario de contacto tras tocarlos.
- Variables de entorno: `NEXT_PUBLIC_WORDPRESS_URL`, `WC_CONSUMER_KEY/SECRET`, `WC_AUTH_*`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `CAL_WEBHOOK_SECRET`, `DOWNLOAD_SECRET`, `REVALIDATE_SECRET`, `BREVO_*`, `RESEND_*`, `NEXT_PUBLIC_APP_URL`. Nunca imprimas ni commitees sus valores.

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
- Ramas: `main` es producción. `landing-curso` ya está fusionada en `main` (2026-11-26). Trabaja en la rama actual.
- Cuando la usuaria da por bueno un bloque de cambios, haz commit sin preguntar en la rama de trabajo. Merge y push siempre se piden antes.
- Commits en español con prefijo convencional (`feat:`, `fix:`, …).
- `auditoria/` es material de análisis SEO sin versionar; no lo toques ni lo incluyas en commits.
- No hay `gh` ni `vercel` CLI: usa la API pública de GitHub con `curl` y `npx vercel curl` para previews protegidas.
