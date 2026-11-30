# Informe SEO y GEO semanal

Fecha: 2026-11-30

## Resumen

- Search Console (2026-10-31 a 2026-11-27): 4.819 impresiones y 62 clics en 28 días (antes 455 y 2). CTR 1,3 %, posición media 21,9. Crece el volumen, pero las páginas con más impresiones siguen sin clics.
- Indexación: 186 de 198 páginas. 12 sin indexar, 11 son artículos nuevos o atascados (varios EN "descubiertos, nunca rastreados" desde hace semanas).
- Técnica: arreglado el doble `<h1>` y `/es` ya tiene canonical propio. Quedan 12 títulos de artículo largos, 4 títulos cortos y 3 descriptions largas. PageSpeed otra semana sin dato (429).

## Top 3 acciones de esta semana

1. Solicitar indexación de los artículos sin indexar (lista abajo). Cuatro llevan 3 o más semanas sin rastrearse (Crédit Mutuel Arkéa EN, FaceStealer EN, formación IA empleados EN, 1Password EN): enlazarlos desde artículos ya indexados y desde la home del blog.
2. Aplicar las propuestas de title y seoDescription de las páginas con impresiones y 0 clics (fraude del CEO EN, WhatsApp ES, neveras EN, prompt injection, OWASP LLM). Cuarta semana sin aplicarse.
3. Reforzar el cluster prompt injection y OWASP LLM (pos. 57-85, más de 400 impresiones juntas) con definición corta al inicio, enlaces cruzados y respuestas a las preguntas literales.

## Indexación en Google

186 de 198 indexadas. Sin indexar (abrir el enlace y pulsar "Solicitar indexación"):

- /es: Duplicada, Google prefiere `https://jorgegraells.com/`. [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=TN1fyBJd6oVZTtJxCtmOpw&utm_medium=link&utm_source=api)
- /en/blog: Descubierta, sin indexar, nunca rastreada. [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=8f_q6zR4LgcniMPZYX6Y9Q&utm_medium=link&utm_source=api)
- /es/blog/acceso-remoto-proveedores-planta-industrial-como-controlarlo: Google no reconoce la URL (nueva). [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=P4dUPopy45N8vTSqEpQ05g&utm_medium=link&utm_source=api)
- /en/blog/vendor-remote-access-ot-how-to-control-it: Google no reconoce la URL (nueva). [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=KJAjWrjhLmiY7e05oBIWQg&utm_medium=link&utm_source=api)
- /en/blog/1password-breach-github-customer-data: Google no reconoce la URL. [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=r51uY9RaP0U03y27GSWPMQ&utm_medium=link&utm_source=api)
- /es/blog/camaras-ip-hackeadas-como-proteger-camaras-empresa: Google no reconoce la URL (nueva). [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=QX8wiu_sG4WNoVu7bec53A&utm_medium=link&utm_source=api)
- /en/blog/credit-mutuel-arkea-cyberattack-service-provider: Descubierta, nunca rastreada (cuarta semana). [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=W4LeDJnIIEdhabneQAZOnQ&utm_medium=link&utm_source=api)
- /en/blog/ai-training-for-employees-ai-act-how-to-plan-it: Descubierta, nunca rastreada. [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=fNgI2_qeuLKmfuTfFtW0GA&utm_medium=link&utm_source=api)
- /en/blog/pcloud-pass-cyberattack-password-manager: Descubierta, nunca rastreada. [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=YVu-Cz3IlGH_TyIOpfL9VQ&utm_medium=link&utm_source=api)
- /en/blog/sap-confirms-security-incident-github-source-code: Descubierta, nunca rastreada. [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=pJGU2VAFDsUec4nAALOVhA&utm_medium=link&utm_source=api)
- /es/blog/servidores-gestion-check-point-hackeados-22-organizaciones: Descubierta, nunca rastreada. [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=pCYu71NkcCTnsDDNie4BoA&utm_medium=link&utm_source=api)
- /en/blog/fake-zoom-teams-video-call-facestealer-fbi: Descubierta, nunca rastreada (cuarta semana). [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=yWEjX-6KQ2MArlT_j-yGBQ&utm_medium=link&utm_source=api)

Patrón: casi todo lo sin indexar son artículos EN. Google los descubre pero no los rastrea; ayuda tener enlaces internos desde páginas ya indexadas.

## Search Console (2026-10-31 a 2026-11-27, frente a los 28 días anteriores)

| | Ahora | Antes |
| --- | --- | --- |
| Clics | 62 | 2 |
| Impresiones | 4.819 | 455 |
| CTR | 1,3 % | 0,4 % |
| Posición media | 21,9 | 21,0 |

- Frente al informe anterior (3.848 impr., 41 clics): +25 % de impresiones y +21 clics.
- Consultas con más impresiones, casi todas con 0 clics: "indirect prompt injection" 99 (pos. 78,8); "ceo fraud" 55 (30,5); "ceo fraud phishing" 30 (17,5); "alfabetización ia empleados" 26 (91,5); "fraude del ceo" 26 (76,4); "fridge cyber attack" 26 (15,8); "inyección de prompts" 26 (84,8); "estafa del ceo" 23 (75,3).
- Mejores páginas por clics: Quirónsalud ES 10 clics (7,2 %, pos. 5,4); neveras ES 5; neveras EN 4; ejemplos reales fraude del CEO ES 4.
- Con muchas impresiones y 0 clics: fraude del CEO EN 262 (pos. 22,5), WhatsApp ES 181 (pos. 10,7), OWASP LLM EN 112 (71,6), llmjacking EN 101 (15,6), prompt injection ES 74 (58,0) y EN 65 (65,6), Claude ha caído ES 62 (26,3), GEO ES 54 (50,6).
- Oportunidades 4-20: "what is ceo fraud" 54 (16,4); "ceo fraud phishing" 30 (17,5); "fridge cyber attack" 26 (15,8); "why are most ai agents over-permissioned?" 22 (8,9); "cyber resilience act news" 20 (13,4); llmjacking ES 10 (7,0); "geo" 9 (17,8); "ciberataque a neveras" ES 5 (8,6).
- Propuestas de title y seoDescription (máx. 155 caracteres, consulta al principio):
  - Fraude del CEO EN. Title: "What is CEO fraud? How to spot it and stop it". Description: "What is CEO fraud? A fake boss email or call that pushes an urgent payment. Learn the warning signs, real examples and how to prevent it."
  - WhatsApp ES. Title: "Me han hackeado el WhatsApp: qué hacer en 10 minutos". Description: "Me han hackeado el WhatsApp: cierra dispositivos vinculados, cambia el PIN de verificación en dos pasos, avisa a tus contactos y recupera la cuenta."
  - Neveras EN. Description: "Fridge cyber attack in Europe: what happened to supermarket cold chains, what is confirmed and what is still unknown. Updated."
  - Llmjacking EN (101 impr., 0 clics, pos. 15,6) y ES (pos. 5,5). Description ES: "Llmjacking: qué es, cómo roban tus claves de API de IA, cuánto puede costarte y cómo detectarlo y bloquearlo a tiempo."
  - Prompt injection ES. Description: "Prompt injection: qué es, diferencia entre directa e indirecta, ejemplos reales y defensas por capas para proteger las IA de tu empresa."
  - OWASP LLM EN. Description: "OWASP Top 10 for LLM applications explained for companies: the 10 risks in plain language, with examples and what to do first."
  - GEO ES. Description: "Qué es GEO (Generative Engine Optimization), en qué se diferencia del SEO y cómo conseguir que ChatGPT y Perplexity citen tu web."
  - Claude ha caído ES. Title: "¿Claude ha caído? Estado en directo y qué hacer", con la fecha de la última incidencia en la description.
- Ruido, no actuar: consultas "mzk9-gh0" y "grep -om1 -e 'avx512...' /proc/cpuinfo" (llegan a Azure/Equinor y Java4Shell).

## Problemas técnicos (por gravedad)

Revisadas las 216 URLs del sitemap: todas con 200, canonical propio, hreflang es/en, og:image con 200 y JSON-LD parseable. Un solo `<h1>` en todas. Sin enlaces internos rotos entre los enlaces de las páginas (rutas distintas a las del sitemap comprobadas).

1. **Baja.** 12 títulos de artículo por encima de 65 caracteres. ES: `suiza-ataques-agentes-ia-infraestructuras-criticas` (68), `plc-expuesto-internet-aviso-fbi-como-proteger-planta` (67), `brecha-todoist-contrasenas-usuarios` (66), `black-friday-estafas-paquetes-webs-falsas` (66), `vishing-llamada-falsa-soporte-informatico-passkey` (66), `drupal-cve-2026-132165-fallo-instalador-explotado-parche` (66). EN: `internet-exposed-plc-fbi-warning-how-to-protect` (68), `gpt-6-2-astra-sol-whats-new-openai` (68), `bossai-ai-agents-attack-taipei-emergency-services` (68), `laliga-cyberattack-fan-data-stolen` (67), `pcloud-pass-cyberattack-password-manager` (66), `1password-breach-github-customer-data` (66). Acortar a 65 o menos.
2. **Baja.** Títulos cortos (mínimo 30): `/es/flypet/probar` y `/en/flypet/probar` (29), `/es/antidop` (26), `/en/antidop` (25).
3. **Baja.** Meta description por encima de 160: `/es/antidop` (161), `/es/antidop/probar` (163), `/en/antidop/probar` (171).
4. **Baja.** `/es` sigue marcada por Google como duplicada de `/` (no es un fallo técnico de la web: canonical y 200 correctos). Solo informativo.

`robots.txt` y `llms.txt` responden 200. `llms.txt` lista los 92 artículos publicados del repo (no falta ninguno).

## Rendimiento

No medido: la API de PageSpeed devuelve 429 (cuota diaria agotada) para `/es` y `/es/training`. Séptima semana sin dato. Hace falta una clave de API (`&key=`) en el entorno de la rutina; `www.googleapis.com` ya está permitido. Artículo más reciente: `/es/blog/acceso-remoto-proveedores-planta-industrial-como-controlarlo` (tampoco medido).

## Propuestas por artículo

No he releído los 92 artículos contra fuentes oficiales esta semana; priorizo los que tienen datos de Search Console y no he abierto texto oficial completo (EUR-Lex, Comisión).

- **Fraude del CEO (ES/EN):** EN pos. 22,5; ES "fraude del CEO" pos. 76 y "estafa del CEO" pos. 75. Aplicar title y description propuestos, abrir con definición en 2 líneas y enlazar a ejemplos reales, deepfake de voz, DMARC y "qué hacer si ya has pagado" (comprobar antes si ya están enlazados).
- **Prompt injection (ES/EN), indirecta y patrones de diseño:** posiciones 57-85. Definición breve, directa vs indirecta, defensas por capas, decir que no hay defensa total. Enlazar los cinco artículos del cluster entre sí.
- **OWASP LLM (ES/EN):** EN pos. 71,6, ES 50,9. Titular con "OWASP Top 10 LLM" al principio y listar los 10 riesgos en una tabla.
- **GEO (ES):** pos. 50,6. Comprobar si existen "GEO vs SEO", "cómo salir en ChatGPT" y "cómo medirlo"; añadir los que falten.
- **WhatsApp (ES):** pos. 10,7, 0 clics. Aplicar title y description; abrir con lista numerada.
- **Llmjacking EN:** 101 impresiones, 0 clics en pos. 15,6; aplicar description y añadir "cuánto cuesta" con un ejemplo.
- **Agentes de IA con demasiados permisos (EN):** pos. 8,9 para una pregunta literal; añadirla como H2 con respuesta de 2-3 líneas si no existe.
- **CRA (EN):** bloque de novedades con fecha al inicio ("cyber resilience act news", pos. 13,4).
- **AI Act artículo 4 y formación empleados:** "alfabetización ia empleados" pos. 91. Antes de tocar nada, leer el texto vigente en el AI Act Service Desk de la Comisión (no he podido abrirlo).
- **Claude ha caído (ES):** pos. 26,3; fecha de la última incidencia visible arriba.

## GEO

Búsquedas en un buscador general (no ChatGPT ni Perplexity). Solo he podido repetir dos esta semana; el resto sigue como en el informe anterior.

| Consulta | Aparece | Dominan | Lo que tienen y Jorge no |
| --- | --- | --- | --- |
| me han hackeado el WhatsApp qué hacer | No | ESET, Xataka, Infobae, Cronista, ExpressVPN | Pasos numerados, marca conocida, cobertura de SIM duplicada |
| qué es prompt injection cómo prevenirla empresas | No | Cyberclick, IBM, Proofpoint, Alura | Definición directa, lista de mitigaciones, autoridad de marca |
| fraude del CEO, GEO, formación IA AI Act (semana pasada) | No | INCIBE, McAfee, Ahrefs, Comisión Europea | Guía oficial, definición de una frase, citas del texto oficial |

## Quién nos cita

Ninguna nueva. Las búsquedas de "jorgegraells.com" y "Jorge Graells" con ciberseguridad o IA solo devuelven perfiles de otras personas. Total acumulado en docs/CITAS.md: 2 (Viakoo y Security Boulevard, 2026-11-08).

## Temas sugeridos para el redactor

1. "Qué es el fraude del CEO en España: ejemplos y cómo pararlo" (consultas "fraude del ceo" 26 y "estafa del ceo" 23, pos. 75-76).
2. "Cómo prevenir la inyección de prompts en tu empresa" ("inyección de prompts" 26, "ataques prompt injection" 16).
3. "Alfabetización en IA para empleados: qué exige el AI Act" ("alfabetización ia empleados" 26, "ai act formacion empleados" 17), tras verificar el texto oficial.
4. "CEO fraud prevention: checklist for finance teams" ("ceo fraud prevention" 15, pos. 41,9).
5. "Llmjacking: cuánto cuesta y cómo detectarlo" ("llmjacking" 14 y "llm jacking" 12).

## Qué se arregló desde el informe anterior

- Doble `<h1>`: resuelto, un solo `<h1>` en las 216 URLs (cinco semanas pendiente).
- Títulos largos: de 23 a 12. Clics: de 41 a 62. Indexadas: de 146 a 186.
- `llms.txt` sincronizado con los 92 artículos publicados.
- Sigue pendiente: indexación de artículos EN, propuestas de CTR, medición de PageSpeed, reescrituras de prompt injection y GEO, verificación del artículo 4 del AI Act, títulos de flypet/antidop.
