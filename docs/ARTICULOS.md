# Guía editorial de artículos — jorgegraells.com

Esta guía la sigue cualquiera que escriba un artículo para el blog, incluidas
las rutinas que publican sin que Jorge lo revise (ver "Publicación automática" en
`docs/SEO.md`). Las reglas de contenido de `AGENTS.md` mandan sobre todo lo que
hay aquí.

## Para qué sirve el blog

Atraer a dos tipos de lector y convencerles de que Jorge sabe de lo que habla:

1. **Empresas** (gerencia, RR. HH., responsables de equipo) que podrían
   contratar sus formaciones de ciberseguridad e IA (`/training`).
2. **Gente técnica y de producto** que llega buscando cómo hacer algo con IA.

Cada artículo responde de verdad a una pregunta que alguien escribe en Google o
en ChatGPT. Nada de relleno para "tener contenido".

## Quién es Jorge (para escribir en su voz)

AI Engineer y desarrollador full-stack en España. Más de 5 años como
responsable de seguridad informática en una empresa industrial (nunca se nombra
la empresa), deteniendo ataques reales. Construye asistentes de IA que trabajan
con el conocimiento completo de una empresa (RAG, agentes). Imparte
formaciones de ciberseguridad e IA para plantillas no técnicas; ya ha formado,
entre otras, a la plantilla de Rodmu. Proyectos públicos: WorkLeveling,
EchoGEO, ANTIDOP (ver `src/i18n/dictionaries.ts`).

## Temas (pilares)

Escoge siempre dentro de estos pilares, con ángulo práctico para empresas:

- **Ciberseguridad para plantillas**: phishing, fraude del CEO, contraseñas y
  MFA, ransomware, ingeniería social, deepfakes de voz, teletrabajo, móviles.
- **Seguridad de la IA**: prompt injection, fugas de datos en chatbots,
  agentes con permisos, shadow AI, políticas de uso de IA en la empresa.
- **IA aplicada en la empresa**: qué automatizar, RAG, agentes, cómo elegir
  modelo, costes, errores típicos al implantar IA, IA por departamento.
- **GEO / SEO en la era de la IA**: aparecer en ChatGPT, Perplexity y Gemini,
  llms.txt, datos estructurados.
- **Normativa práctica**: AI Act europeo, NIS2, Cyber Resilience Act,
  explicados para quien tiene que cumplirlos, no para abogados.
- **Actualidad con ángulo propio**: una caída, un ataque sonado o un
  lanzamiento importante de la semana, siempre con "qué significa para tu
  empresa y qué hacer".

## Antes de escribir

1. Lee los títulos de todos los JSON de `src/content/articles/` (borradores
   incluidos). **No repitas un tema ya cubierto**; como mucho, un ángulo nuevo
   claramente distinto que enlace al anterior.
2. **Anticípate.** Mira primero las señales tempranas (Hacker News, GitHub,
   arXiv, Hugging Face Papers, Reddit, prensa de seguridad rápida e
   investigadores como embracethered.com o simonwillison.net) y busca un tema
   que esté subiendo y del que en español aún haya poco escrito, como pasó con
   la prompt injection. Esas webs sirven para descubrir el tema, nunca como
   fuente de los datos. Elige una pregunta concreta que la gente vaya a buscar.
3. Comprueba los datos en fuentes fiables (organismos oficiales, OWASP, INCIBE,
   ENISA, documentación oficial de los fabricantes, medios reconocidos). Si un
   dato no se puede verificar, no va.

## Voz y estilo (no negociable)

- Español de España, natural, cálido y profesional. Primera persona cuando
  aporta ("cuando construyo un asistente me pregunto..."), sin abusar.
- **Prohibida la raya larga (—).** Usa comas, dos puntos o punto.
- Evita los tics que delatan texto de IA: "no es solo X, es Y", tríos pulidos
  de adjetivos, "en resumen", "en conclusión", "en el mundo actual", "sin
  duda", "cabe destacar", "sumérgete", "desbloquea", "potencia", exceso de
  negritas, listas para todo, preguntas retóricas en cadena, "la buena
  noticia es que", "la regla de oro", "cambia las reglas del juego",
  "dicho de otro modo". Nunca listas con la primera frase de cada punto en
  negrita ("**Haz esto.** Explicación…"): es la marca más reconocible. Como
  mucho una o dos negritas en todo el artículo.
- **Toda cifra lleva su fuente enlazada en el mismo párrafo.** Un porcentaje
  sin fuente resta credibilidad; si no hay fuente, se quita la cifra.
- Párrafos cortos con ideas concretas. Ejemplos y escenarios realistas, no
  abstracciones.
- **Nunca inventes anécdotas, clientes, cifras, casos ni citas de Jorge.** Si
  quieres un ejemplo, plantéalo como escenario ("imagina que llega un correo
  que...") o como caso público verificable y citado.
- La versión inglesa se escribe en inglés natural, no traducción literal.
  Mismo contenido y estructura.

## Estructura

- **title**: con la palabra clave principal al principio, sin mayúsculas
  enteras, 45-70 caracteres. Ej.: "Prompt injection: qué es y cómo proteger a
  tu empresa".
- **description**: es la entradilla. Responde directamente a la pregunta en
  2-3 frases (máx. ~300 caracteres). Es lo que citan las IAs: tiene que
  entenderse sola.
- **seoDescription**: lo que sale en el resultado de Google. Máximo 155
  caracteres, con la palabra clave al principio y un gancho para hacer clic.
  Obligatoria si la description pasa de 160 caracteres.
- **body** (Markdown): 900-1.400 palabras.
  - Primer párrafo: engancha con el problema real del lector.
  - 5-8 secciones `##`. Varias en forma de pregunta tal como se busca ("¿Qué
    diferencia hay entre X e Y?").
  - Incluye las variantes con las que se busca en español (p. ej.
    "inyección de prompts" además de "prompt injection").
  - Una sección práctica de "qué hacer" (para la empresa y/o la plantilla).
  - Cierre breve con enlace natural a `/es/training` (o `/en/training`) si
    el tema encaja con las formaciones. Sin tono de anuncio.
  - 1-2 enlaces internos a otros artículos publicados cuando venga a cuento,
    y enlaces externos a las fuentes oficiales que cites.
- **slug**: sin tildes, en minúsculas con guiones, distinto en cada idioma
  (`que-es-x` / `what-is-x`). El archivo se llama `<slug-es>.json`.
- **tags**: 4-6, en minúsculas, por idioma.
- **topics**: uno o varios temas, comunes a los dos idiomas (ver abajo).

## Temas del artículo (`topics`)

Cada artículo lleva `"topics"` con uno o varios de estos ids. Deciden en qué
página de tema sale (`/es/blog/tema/<tema>`, `/en/blog/topic/<tema>`), su RSS
y a qué suscriptores del boletín les llega (cada uno elige sus temas).

- `ciber`: ciberseguridad en general. Ataques, fallos explotados, parches,
  phishing, fraude, brechas de datos. Casi todo lleva este.
- `ia`: inteligencia artificial. Seguridad de la IA (prompt injection, agentes,
  fugas con asistentes, claves de API de IA), ataques hechos con IA (ARTEX),
  modelos nuevos, AI Act, GEO. Un artículo de IA sin seguridad (formación,
  AI Act, GEO) lleva solo `ia`.
- `novedades`: novedades de IA. Lanzamientos de modelos y funciones nuevas
  (Claude, ChatGPT, Gemini, Muse, modelos abiertos...) y guías de qué IA usar
  para qué. Es información para quien usa la IA, no de seguridad: una pieza de
  `novedades` no lleva `ciber`, y solo lleva `ia` si además habla de
  seguridad o normativa. Formato: ver "Novedades de IA" más abajo.
- `iot`: IoT e industria. Dispositivos conectados (cámaras, routers, NAS,
  Android TV, equipos de supermercado), sistemas industriales OT/ICS/SCADA,
  PLC, Node-RED, energía y otras infraestructuras con sistemas de control, y
  normativa de productos conectados (CRA). Hay lectores del sector (OT/IoT)
  suscritos solo a este tema: cuando una noticia encaja, márcala.

Pon todos los que apliquen, sin forzar: un fallo de un cortafuegos o una VPN es
`ciber`, no `iot`; un ataque con IA a una planta industrial es `ciber`, `ia` e
`iot`. Orden: `ciber`, `ia`, `novedades`, `iot`. El validador da error si hay un id que no
existe y, con `--publish`, también si falta. En el panel son las casillas "Temas" del editor.

## Novedades de IA (tema `novedades`)

Decisión de Jorge (dic 2026): las novedades de IA van separadas de la seguridad.
El lector es alguien que usa o quiere usar estas herramientas y necesita saber
qué puede hacer con lo nuevo, no un resumen de la nota de prensa.

Cada lanzamiento es una noticia (`"type": "news"`, sin `alert`) con estas
secciones, siempre en este orden y con títulos parecidos:

1. Qué es y quién lo puede usar ya: gratis o de pago, en qué apps, si está en
   España y en castellano.
2. Qué puedes hacer con ello: dos o tres usos concretos y realistas.
3. En qué es bueno, con la prueba (demostración pública, medición independiente
   o lo que dice el fabricante, dejando claro cuál de las tres es).
4. En qué no, o qué no está demostrado todavía. Esta sección no se quita nunca:
   es lo que diferencia la pieza de un anuncio.
5. Si merece la pena probarlo y para quién.

Reglas:

- Fuente primaria obligatoria (anuncio o documentación del fabricante) y, si la
  hay, una segunda independiente. Lo que solo afirma el fabricante se atribuye
  ("según OpenAI").
- Los precios de estas herramientas sí se pueden citar, con su fuente: la
  prohibición de precios de `AGENTS.md` es para los productos de Jorge.
- Nada de "revolucionario" ni de rankings propios sin base. Las comparaciones
  entre modelos, con mediciones enlazadas.
- No se publica un rumor ni una filtración como lanzamiento.
- Enlazar a la guía `/es/blog/mejores-ia-2026-comparativa-modelos` (o la que la
  sustituya) y actualizarla cuando el lanzamiento cambie lo que dice.

## Noticias de actualidad (Google Noticias)

Cuando el tema es un suceso de las últimas 24-48 horas (un ataque, una caída,
un lanzamiento importante), el artículo se marca como noticia con
`"type": "news"` en el JSON (o la casilla "Noticia" del panel). Eso lo
publica como NewsArticle, con hora exacta, y lo mete en el sitemap de Google
Noticias durante dos días.

- Título con el hecho y las palabras con las que se busca ("Hackeo a Binance:
  qué se sabe del robo de 6.300 millones"), sin sensacionalismo.
- Primer párrafo: qué ha pasado, cuándo, a quién y cuánto, con la fuente
  oficial enlazada (comunicado de la empresa, aviso de la autoridad).
- Separar lo confirmado de lo que no se sabe. Nunca atribuir un ataque a un
  grupo o país si no lo ha hecho una fuente oficial.
- Añadir lo que aporta Jorge: qué debe hacer el lector y qué aprender.
- Avisar de que la noticia se actualizará y actualizarla cuando haya datos
  nuevos: se edita en los dos idiomas y se renueva `updated` (el panel lo hace
  solo). Lo que ha quedado mal se corrige, no se deja al lado de lo nuevo.

### Aviso urgente (`"alert": true`)

Una noticia puede llevar además `"alert": true` (casilla "Aviso urgente" del panel,
que sale al marcar "Noticia"). Al publicarla, `.github/workflows/alerts.yml` manda
al momento un correo con ella a quien pidió avisos urgentes de alguno de sus temas
(docs/BOLETIN.md). Solo vale en noticias; el validador da error si no.

Se marca **solo** si el lector tiene que hacer algo ya:

- Un fallo que ya se está explotando en algo que usa mucha gente o muchas empresas
  (Windows, iPhone, Android, Chrome, VPN y cortafuegos populares, Exchange, vCenter,
  equipos industriales muy extendidos...) y hay parche o mitigación que aplicar.
- Un fallo que todavía no se explota pero cumple las tres cosas a la vez: gravedad
  máxima o casi (CVSS 9,8 o más), se puede atacar por la red sin usuario ni
  contraseña y sin que nadie haga clic, y está en algo muy extendido (TeamViewer,
  un navegador, una VPN o un cortafuegos populares...), con parche ya disponible.
  Si falla una de las tres, no. El aviso dice claro que aún no hay ataques.
  (Decisión de Jorge, dic 2026, tras el CVE-2026-125690 de TeamViewer.)
- Un ataque grave en el que el lector puede estar afectado y tiene que actuar
  (cambiar contraseñas, revisar accesos, desconfiar de un correo concreto).

No se marca: una caída que ya pasó, una brecha sin nada que hacer, normativa,
lanzamientos, análisis ni guías. Ante la duda, no: un aviso de más quema la
confianza de quien se apuntó. Cada aviso sale una sola vez: actualizar la noticia
después no lo reenvía.

## Formato del archivo

`src/content/articles/<slug-es>.json`:

```json
{
  "date": "AAAA-MM-DD",
  "draft": true,
  "topics": ["ciber", "ia"],
  "es": { "slug": "...", "title": "...", "description": "...", "seoDescription": "...", "tags": ["..."], "body": "..." },
  "en": { "slug": "...", "title": "...", "description": "...", "seoDescription": "...", "tags": ["..."], "body": "..." }
}
```

Una noticia lleva además `"type": "news"` y, solo si es un aviso urgente,
`"alert": true` (ver arriba).

Los borradores (`"draft": true`) no salen en la web, ni en el sitemap, ni en
los listados: solo en el panel `/admin`, donde se pueden editar y publicar.

Publicar a mano o por rutina es quitar `draft` y poner `published` y `updated`
con la hora actual (ISO UTC). Antes de subir un artículo:

```bash
node scripts/check-article.mjs src/content/articles/<slug-es>.json            # borrador
node scripts/check-article.mjs src/content/articles/<slug-es>.json --publish  # publicado
```

Tiene que terminar sin errores. Con `--publish` los avisos también bloquean. La
indexación se lanza sola al subirlo.
