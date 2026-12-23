# SEO y GEO automatizado

## Qué se hace solo

- **En cada artículo** (código de la web): imagen social propia generada en el
  build, `seoDescription` corta para Google, hreflang ES↔EN, `dateModified`
  real, autor con `sameAs`, sitemap y `llms.txt` generados con los artículos
  publicados, aviso a Bing vía IndexNow al publicar desde el panel.
- **Redactor diario** (rutina en la nube, 07:00 Madrid): actualiza lo publicado
  si hay novedades, escribe un artículo con radar de tendencias y lo publica si
  pasa el filtro. Ver "Publicación automática" y `docs/ARTICULOS.md`.
- **Auditoría semanal** (rutina en la nube, lunes 08:00 Madrid): revisa la web
  en producción, lee Search Console y deja el informe en
  `docs/SEO-INFORME.md`. Solo informa, no cambia nada.

Las dos rutinas corren en el entorno de la nube "Blog - fuentes oficiale",
que solo deja salir a una lista blanca de dominios. Se gestionan en
https://claude.ai/code/routines.

## Analítica de visitas

Vercel Web Analytics (`src/components/SiteAnalytics.tsx`): visitas agregadas y
sin cookies, también las que no vienen de Google. Se consulta en el panel de
Vercel, pestaña Analytics. Las páginas de Flypet quedan fuera porque su política
de privacidad presume de no medir nada. `/admin` tampoco la carga.

## Velocidad de la portada

En PageSpeed manda el modo claro, que es el que simula. La portada pinta los dos
modos a la vez, así que una imagen pesada del modo oculto penaliza al otro.
El holograma (`jorge-holo-hero.webp`, derivado de `jorge-holo-cut.webp`) va con
`loading="lazy"` para no descargarse en claro, y `THEME_SCRIPT` lo precarga en
oscuro. La entrada de la portada es CSS (`.hero-in`), no framer-motion, para no
esperar a la hidratación.

## Google Noticias

Lo que la web ya hace para poder salir en Google Noticias, Discover y el
carrusel de noticias destacadas:

- Artículos con `"type": "news"` → JSON-LD `NewsArticle` con hora exacta de
  publicación (`published`, la sella el panel al publicar) y hora visible.
- `/news-sitemap.xml` con lo publicado en los dos últimos días, declarado en
  robots.txt.
- Firma visible "Por Jorge Graells" enlazada a la sección Sobre mí, autor con
  sameAs (LinkedIn, GitHub), imagen propia de 1200 px por artículo y
  `max-image-preview:large`.

La inclusión la decide Google de forma automática; no hay que solicitarla.
Lo que más pesa es publicar noticias con regularidad, rápido y con fuentes.
Opcional: dar de alta la publicación en Google Publisher Center
(publishercenter.google.com) con el nombre "Jorge Graells" para gestionar
cómo aparece.

## Apartado de noticias y radar de última hora

- Las noticias siguen en `/blog/<slug>`, y además se reúnen en `/es/noticias`
  y `/en/news` (componente `src/components/blog/NewsIndex.tsx`). El blog
  muestra arriba las dos últimas noticias y debajo las guías; las tarjetas
  (`ArticleCard`) y el artículo llevan la etiqueta "Noticia".
- `node scripts/news-radar.mjs --hours 6` lee feeds de INCIBE, el catálogo KEV
  de CISA (por GitHub, porque cisa.gov da 403 desde la nube), prensa española
  (Hispasec, MuySeguridad, Escudo Digital, Europa Press), BleepingComputer, The
  Hacker News, The Record, Krebs, las páginas de estado de Claude y OpenAI, los
  blogs de OpenAI y Google IA y Hacker News, y ordena lo reciente por relevancia.
- La rutina "Radar de noticias" lo ejecuta cada 2 horas (8:00-22:00 Madrid).
- Para retirar algo publicado: panel → abrir el artículo → **Despublicar**
  (vuelve a ser borrador).

## Publicación automática

Decisión de Jorge (6 nov 2026): lo que merece la pena se sube solo, sin esperar
a que lo revise. El borrador es la excepción.

- **Radar**: publica noticias (hasta 3 al día) y actualiza las publicadas cuando
  hay novedades verificadas.
- **Redactor diario**: publica un artículo al día y revisa si ha quedado
  desfasado algo publicado.
- **Se queda en borrador** si no hay fuentes suficientes leídas enteras, si acusa
  a alguien de algo que no dice una fuente oficial, si da consejo legal, médico o
  de inversión, si habla de proyectos de Jorge, o si no pasa
  `node scripts/check-article.mjs <archivo> --publish`. Los criterios completos
  están en el prompt de cada rutina (claude.ai/code/routines).
- Cada publicación o actualización avisa al móvil de Jorge.

## Indexación en cada cambio

Se dispara sola con cualquier push a `main`, venga de quien venga (Jorge, el
panel o una rutina). Las rutinas no tienen que hacer nada.

- **Bing, ChatGPT Search, Copilot** (`.github/workflows/index-changes.yml` →
  `scripts/index-changes.mjs`): espera al despliegue y manda las URLs cambiadas a
  IndexNow. También valida los artículos publicados que han cambiado. Si algo
  falla, GitHub avisa a Jorge por correo.
- **Google** (`scripts/index-bot.mjs`, en el PC de Jorge, cada hora): compara con
  `origin/main` y pulsa "Solicitar indexación" en lo que Google no tiene y, con
  el cupo que sobre, en lo cambiado. Solo funciona con el PC encendido; lo
  pendiente se hace al encenderlo.
- **Qué URLs**: `scripts/lib/changed-urls.mjs` traduce archivos a páginas. Los
  borradores no cuentan. Si se añade una sección nueva con ruta distinta en cada
  idioma, hay que añadirla ahí.

## Search Console (datos reales de Google)

`scripts/gsc-report.mjs` lee los últimos 28 días (comparados con los 28
anteriores): consultas, páginas, oportunidades en posición 4-20 y páginas que
se ven pero no se pulsan. Además inspecciona cada página pública (URL Inspection API,
solo lectura) y lista las que Google aún no ha indexado, con el enlace
directo para pulsar "Solicitar indexación" (la API no lo permite; lo pulsa el
bot del PC de Jorge, ver abajo). Usa una **cuenta de servicio** de Google con
permiso de solo lectura.

### Configuración (una vez)

1. **Google Cloud**: https://console.cloud.google.com, crea un proyecto
   (p. ej. `jorgegraells-seo`). En *APIs y servicios → Biblioteca*, busca
   **Google Search Console API** y pulsa *Habilitar*.
2. **Cuenta de servicio**: *IAM y administración → Cuentas de servicio →
   Crear cuenta de servicio* (p. ej. `gsc-lector`), sin roles. Ábrela, ve a
   *Claves → Agregar clave → Crear clave nueva → JSON*. Se descarga un
   archivo `.json`: es una credencial, guárdala bien y no la subas al repo.
3. **Search Console**: *Configuración → Usuarios y permisos → Añadir
   usuario*, pega el email de la cuenta de servicio
   (`gsc-lector@<proyecto>.iam.gserviceaccount.com`) con permiso
   **Restringido** (solo lectura).
4. **Entorno de la nube** (claude.ai/code → entorno "Blog - fuentes
   oficiale"):
   - Variable de entorno `GSC_SERVICE_ACCOUNT` con el JSON en base64. En
     PowerShell lo copias al portapapeles con:
     `[Convert]::ToBase64String([IO.File]::ReadAllBytes("C:\ruta\clave.json")) | Set-Clipboard`
   - Dominios permitidos: `oauth2.googleapis.com`,
     `searchconsole.googleapis.com`, `www.googleapis.com`, `jorgegraells.com`.

### Aviso diario de indexación

`node scripts/gsc-report.mjs --pending` revisa solo los artículos publicados y
lista los que Google aún no ha indexado, con el enlace de Search Console para
solicitarlo. El redactor diario lo ejecuta cada mañana y, si hay alguno, manda
una notificación al móvil de Jorge con esos enlaces.

### Bot de indexación (PC de Jorge)

`scripts/index-bot.mjs` pulsa "Solicitar indexación" por Jorge. Abre Search
Console en un Chrome propio (perfil aparte en
`%USERPROFILE%\.jorgegraells-indexbot`, con la sesión de Google de Jorge),
inspecciona las páginas públicas y, si Google no las tiene, pide la indexación. No usa la cuenta de servicio ni dependencias:
habla con Chrome por CDP.

```bash
node scripts/index-bot.mjs             # pasada completa, con ventana
node scripts/index-bot.mjs --hidden    # sin ventana (tarea programada)
node scripts/index-bot.mjs --dry-run   # solo mira, no pulsa
node scripts/index-bot.mjs https://jorgegraells.com/es/blog/x   # solo esa URL
```

- Corre cada hora en el PC de Jorge con la tarea programada de Windows
  "jorgegraells - indexacion" (o al encender si estaba apagado). Si no hay
  trabajo, sale sin abrir Chrome.
- Máximo 10 solicitudes al día (Google da unas 10-12). El orden está en
  `scripts/lib/index-queue.mjs` (decisión de Jorge, 23 dic 2026): primero lo que
  Google no tiene, alternando lo más nuevo con lo que más lleva esperando; luego
  lo ya indexado que ha cambiado; al final, las comprobaciones de rutina.
- Recuerda lo hecho en `state.json`: salvo que haya cambiado, no vuelve a mirar
  una página indexada en 7 días. Una que no está en Google no se vuelve a pedir
  en 3 días aunque cambie. Si una página no tiene `indexedAt`, primero la mira y
  solo gasta cupo si de verdad falta.
- Si sale un captcha o se agota la cuota, **para** (sale con código 2) y deja
  el resto para el día siguiente. No intenta saltarse el captcha.
- Registro en `log.txt` y capturas de pantalla de cada fallo en esa carpeta.
- Search Console de Jorge está en **catalán** (lo decide la cuenta de Google,
  no el navegador): el bot reconoce los textos en catalán, castellano e inglés.
  Si Google cambia los textos, es lo primero que hay que revisar.
- `--hidden` abre un Chrome normal fuera de la pantalla, no headless: con
  headless Google cerró la sesión del perfil (1 nov 2026).
- La carpeta está en el perfil de usuario y no en AppData a propósito: una
  sesión de Claude Code ve una copia aislada de AppData, así que la sesión
  iniciada desde ahí no la veía la tarea programada (3 nov 2026).
- Si caduca la sesión de Google, la tarea falla con "no hay sesión": ejecuta
  `node scripts/index-bot.mjs` con ventana e inicia sesión otra vez.

### Uso en local

```bash
GSC_SERVICE_ACCOUNT_FILE=C:/ruta/clave.json node scripts/gsc-report.mjs
```

### Si algo falla

- `falta GSC_SERVICE_ACCOUNT`: la variable no está en el entorno.
- `Google no ha dado acceso`: clave revocada, API no habilitada o el JSON
  está mal copiado.
- `no tiene acceso a jorgegraells.com`: falta el paso 3.
- Riesgo asumido: la variable la ven las dos rutinas del entorno. La clave
  solo permite **leer** estadísticas de Search Console; si se filtrase, se
  borra en Google Cloud y se crea otra.
