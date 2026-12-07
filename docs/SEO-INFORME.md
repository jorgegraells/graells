# Informe SEO y GEO semanal

Fecha: 2026-12-07

## Resumen

- Search Console (2026-11-07 a 2026-12-04): 6.597 impresiones y 98 clics en 28 días (antes 2.049 y 24). CTR 1,5 %, posición media 23,0. Sube todo, pero casi todos los clics vienen de un solo artículo (Quirónsalud, 57 clics entre ES y EN).
- Indexación: 225 de 238 páginas. 13 sin indexar; 12 son artículos, y siete de ellos (ES y EN de Exchange, USB2Shell y otros) siguen sin que Google los conozca.
- Técnica: las 256 URLs del sitemap responden 200 y están bien (canonical, hreflang, og:image, JSON-LD, un solo h1, sin enlaces rotos). Quedan 25 títulos largos y 7 descriptions largas. PageSpeed sigue sin medirse (429).

## Top 3 acciones de esta semana

1. Solicitar indexación de los 12 artículos sin indexar (lista abajo). Los ES de Exchange y USB2Shell y sus versiones EN no los conoce Google: enlazarlos desde la home del blog y desde artículos ya indexados. Crédit Mutuel Arkéa EN y FaceStealer EN siguen "descubiertos, nunca rastreados" (quinta semana).
2. Aplicar los title y seoDescription propuestos a las páginas con muchas impresiones y 0 clics (prompt injection indirecta EN 344 impr., router hackeado EN 158, OWASP LLM EN, WhatsApp ES 104, llmjacking EN). Quinta semana sin aplicarse.
3. Acortar los 25 títulos de más de 65 caracteres, sobre todo la portada (`/es` 70, `/en` 68, `/es/sobre-mi` 69) y `pcloud-pass-ciberataque-gestor-contrasenas` (78), `whatsapp-obliga-actualizar-iphone-malware-webs` (76), `wp-rocket` ES (72).

## Indexación en Google

225 de 238 indexadas. Sin indexar (abrir el enlace y pulsar "Solicitar indexación"):

- /es: Duplicada: Google ha elegido una versión canónica diferente a la del usuario, último rastreo 2026-11-29 (Google prefiere https://jorgegraells.com/). [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=8-j4vQnWkiaTd3HOoxX7ow&utm_medium=link&utm_source=api)
- /en/blog: Rastreada: actualmente sin indexar, último rastreo 2026-11-30. [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=WwEXVVKcdnn_rYH0CkdY2g&utm_medium=link&utm_source=api)
- /en/blog/1password-breach-github-customer-data: Google no reconoce esta URL, último rastreo nunca. [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=Fsqap4zuwQWu5SURf-_l6A&utm_medium=link&utm_source=api)
- /en/blog/credit-mutuel-arkea-cyberattack-service-provider: Descubierta: actualmente sin indexar, último rastreo nunca. [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=yEKtMeh14sD-hVDgUoH2Wg&utm_medium=link&utm_source=api)
- /en/blog/buying-iot-devices-business-security-requirements: Google no reconoce esta URL, último rastreo nunca. [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=D488P6Dc3EV6OPkwXv9ZCw&utm_medium=link&utm_source=api)
- /es/blog/exchange-cve-2026-145693-dia-cero-owa-explotado-mitigacion: Google no reconoce esta URL, último rastreo nunca. [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=nHITIeygsaBvRtLZE28AFw&utm_medium=link&utm_source=api)
- /en/blog/exchange-cve-2026-145693-owa-zero-day-exploited-mitigation: Google no reconoce esta URL, último rastreo nunca. [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=H-aAzpf6OyFYHJpKhu5efw&utm_medium=link&utm_source=api)
- /en/blog/ai-training-for-employees-ai-act-how-to-plan-it: Descubierta: actualmente sin indexar, último rastreo nunca. [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=Hp-Pq3MgL68rfNZkyZWnSA&utm_medium=link&utm_source=api)
- /es/blog/usb2shell-cve-2026-98232-linux-usb-root-que-equipos-revisar: Google no reconoce esta URL, último rastreo nunca. [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=Ixx2GDhkjqIBh1wZ7VBPMA&utm_medium=link&utm_source=api)
- /en/blog/usb2shell-cve-2026-98232-linux-usb-root-what-to-check: Google no reconoce esta URL, último rastreo nunca. [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=86TZ-zG0KAEtrdFg5LWkYw&utm_medium=link&utm_source=api)
- /en/blog/fake-zoom-teams-video-call-facestealer-fbi: Descubierta: actualmente sin indexar, último rastreo nunca. [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=mAnZxtszQOcx0bLc8E2nrg&utm_medium=link&utm_source=api)
- /en/blog/whatsapp-forces-iphone-ios-update-web-malware: Google no reconoce esta URL, último rastreo nunca. [Abrir en Search Console](https://search.google.com/search-console/inspect?resource_id=https://jorgegraells.com/&id=Ba653ZSn0P5HnX9yYWiGmQ&utm_medium=link&utm_source=api)
- /es/blog/dispositivos-iot-empresa-que-exigir-antes-de-comprar: 500 Internal error encountered.
- /es/blog/dispositivos-iot-empresa-que-exigir-antes-de-comprar: no se pudo inspeccionar (error 500 de la API de Google); repetir la semana que viene.

Patrón: nueve de los doce son artículos nuevos de la última semana que Google aún no conoce (Exchange, USB2Shell, IoT EN, WhatsApp iPhone EN, 1Password EN); los otros tres (Crédit Mutuel EN, formación IA EN, FaceStealer EN) llevan semanas atascados. `/en/blog` está "rastreada, sin indexar". `/es` es duplicada de `/` (informativo, canonical correcto).

## Search Console (2026-11-07 a 2026-12-04, frente a los 28 días anteriores)

| | Ahora | Antes |
| --- | --- | --- |
| Clics | 98 | 24 |
| Impresiones | 6.597 | 2.049 |
| CTR | 1,5 % | 1,2 % |
| Posición media | 23,0 | 14,8 |

- Frente al informe anterior (4.819 impr., 62 clics): +37 % de impresiones y +36 clics.
- Quirónsalud ES: 47 clics, 1.446 impr., pos. 5,1; EN: 10 clics, pos. 3,3. Es el único artículo que convierte. Iberostar EN 5 clics (pos. 4,7).
- Sin clics y muchas impresiones: prompt injection indirecta EN 344 (pos. 59,5), router hackeado EN 158 (18,3), claude-code settings EN 146 (9,0, 1 clic), device code phishing EN 131 (26,2), Amadeus EN 122, OWASP LLM EN 121 (70,4), patrones de diseño prompt injection EN 120 (80,3), WhatsApp ES 104 (14,3), llmjacking EN 89 (16,1), Claude ha caído ES 89.
- Consultas de fraude del CEO ("fraude del ceo" 50, "estafa del ceo" 48) siguen en pos. 78-86; "ai act formacion empleados" 42 y "alfabetización ia empleados" 30 en pos. 89-90.
- Oportunidades 4-20: "why are most ai agents over-permissioned?" 23 (8,9); "que paso con claude ya no reconoce mi laptop" 14 (4,4) en Claude ha caído; "rsa 2048 broken" 9 (8,4); "cyber resilience act news" 10 (17,9); "cve-2026-139281" 7 (13,4); "ceo fraud phishing" 6 (18,5); "ceo fraud examples" 6 (18,3); llmjacking ES 6 (8,2); "claude caido" 6 (18,0).
- Propuestas (title y seoDescription, máx. 155 caracteres, consulta primero):
  - Prompt injection indirecta EN. Title: "Indirect prompt injection: examples and how to prevent it". Description: "Indirect prompt injection explained with real examples: how hidden instructions in emails and web pages hijack AI agents, and layered defences."
  - Router hackeado EN. Title: "Hacked router: how to tell and what to do next". Description: "Hacked router: 7 signs to check today, how to reset it safely, change the admin password and stop attackers from coming back."
  - OWASP LLM EN. Description: "OWASP Top 10 for LLM applications explained for companies: the 10 risks in plain language, with examples and what to do first."
  - WhatsApp ES. Title: "Me han hackeado el WhatsApp: qué hacer en 10 minutos". Description: "Me han hackeado el WhatsApp: cierra dispositivos vinculados, activa la verificación en dos pasos, avisa a tus contactos y recupera la cuenta."
  - Llmjacking EN. Description: "Llmjacking: how attackers steal AI API keys, what it can cost you and how to detect and block it before the bill arrives."
  - Claude ha caído ES. Description: "¿Claude ha caído? Estado de la última incidencia, qué hacer si no te deja entrar y cómo seguir trabajando mientras se resuelve." (la query "ya no reconoce mi laptop" justifica una sección corta sobre ese fallo si no existe).
- Ruido, no actuar: "mzk9-gh0", "grep -om1 ... /proc/cpuinfo", consultas literales del correo de Quirónsalud a pacientes.

## Problemas técnicos (por gravedad)

Revisadas las 256 URLs del sitemap: todas 200, canonical propio, hreflang es/en recíprocos, og:image 200, JSON-LD parseable, un solo `<h1>`. Sin enlaces internos rotos (6 rutas fuera del sitemap comprobadas, todas responden).

1. **Baja.** 25 títulos por encima de 65 caracteres. Portada y sobre mí: `/es` (70), `/en` (68), `/es/sobre-mi` (69). ES: `pcloud-pass-ciberataque-gestor-contrasenas` (78), `whatsapp-obliga-actualizar-iphone-malware-webs` (76), `wp-rocket-cve-2026-125812-fallo-explotado-actualizar` (72), `meta-anuncios-fraudulentos-comision-europea-dsa` (70), `teamcity-cve-2026-136858-fallo-critico-agentes-compilacion` (68), `suiza-ataques-agentes-ia-infraestructuras-criticas` (68), `plc-expuesto-internet-aviso-fbi-como-proteger-planta` (67), `agente-ia-autonomo-ataca-perplexity-otras-dos-empresas`, `brecha-todoist-contrasenas-usuarios`, `black-friday-estafas-paquetes-webs-falsas`, `vishing-llamada-falsa-soporte-informatico-passkey`, `drupal-cve-2026-132165-fallo-instalador-explotado-parche` (66 cada uno). EN: `whatsapp-forces-iphone-ios-update-web-malware` (69), `internet-exposed-plc-fbi-warning-how-to-protect` (68), `gpt-6-2-astra-sol-whats-new-openai` (68), `bossai-ai-agents-attack-taipei-emergency-services` (68), `wp-rocket-cve-2026-125812-exploited-flaw-update` (68), `radio-equipment-directive-cybersecurity-requirements` (67), `laliga-cyberattack-fan-data-stolen` (67), `1password-breach-github-customer-data` (66). Acortar a 65 o menos.
2. **Baja.** Títulos cortos (mínimo 30): `/es/flypet/probar` y `/en/flypet/probar` (29), `/es/antidop` (26), `/en/antidop` (25).
3. **Baja.** Descriptions por encima de 160: `/es/sobre-mi` (180), `/es` (171), `/en` (168), `/en/antidop/probar` (171), `/en/blog/nsa-urges-post-quantum-crypto-ai-discoveries` (166), `/en/blog/germany-investigates-ai-rsa-2048-rumour` (164), `/es/antidop/probar` (163), `/es/antidop` (161).

`robots.txt` y `llms.txt` responden 200. `llms.txt` lista los 112 artículos publicados del repo; no falta ninguno.

## Rendimiento

No medido: la API de PageSpeed devuelve 429 (RESOURCE_EXHAUSTED) para `/es`, `/es/training` y `/es/blog/acceso-remoto-proveedores-planta-industrial-como-controlarlo`. Octava semana sin dato. Hace falta una clave de API (`&key=`) en el entorno de la rutina.

## Propuestas por artículo

No he releído los 112 artículos contra fuentes oficiales: la comprobación de fuentes oficiales no se pudo completar (la comprobación de seguridad de `ai-act-service-desk.ec.europa.eu` estaba limitada por frecuencia). Propuestas apoyadas en Search Console:

- **Prompt injection (indirecta EN, patrones de diseño EN, qué es ES/EN):** pos. 59-90 con 600+ impresiones juntas. Definición de 2 líneas al inicio, directa vs indirecta, defensas por capas (limitar permisos del agente, humano en el circuito, validar salidas) y decir que no hay solución completa, que es lo que repiten IBM, Proofpoint y Cyberclick. Enlazar los artículos del cluster entre sí.
- **Router hackeado EN:** 158 impr. 0 clics, pos. 18,3. Aplicar title y description; añadir lista numerada de señales si no existe.
- **Claude ha caído ES:** consulta "ya no reconoce mi laptop" en pos. 4,4. Comprobar si el artículo responde a ese caso y añadir un H2 corto si falta; actualizar la fecha de la última incidencia.
- **Alemania investiga rumor RSA-2048 EN:** "rsa 2048 broken" pos. 8,4; poner la frase literal en un H2 con respuesta de 2 líneas y acortar la description (164).
- **Fraude del CEO (ES):** "fraude del ceo" pos. 78. Mantener el artículo principal con definición en 2 líneas y enlaces a ejemplos reales, deepfake de voz, DMARC y "qué hacer si ya has pagado" (comprobar antes si ya están enlazados). El resultado de los buscadores lo copan INCIBE, BBVA, McAfee y Proofpoint con definición directa, "señales de alerta" y doble aprobación de pagos.
- **OWASP LLM EN / agentes sobre-permisionados EN:** tabla con los 10 riesgos; H2 con la pregunta literal "Why are most AI agents over-permissioned?" (pos. 8,9) si no existe.
- **AI Act artículo 4 y formación empleados (ES/EN):** pos. 89-90. Las fuentes secundarias dicen que el Ómnibus Digital cambió el artículo 4 de "garantizar" a "fomentar" la alfabetización y que no se exige un nivel concreto. No he podido abrir el texto oficial (Comisión, AI Act Service Desk): verificarlo ahí antes de tocar ES o EN, porque si es cierto, los artículos publicados podrían estar desactualizados.
- **CRA EN:** bloque de novedades con fecha al inicio ("cyber resilience act news", pos. 17,9).
- **Quirónsalud ES/EN:** es el que más clics da; mantenerlo actualizado y enlazar desde él a artículos de brechas relacionados (Iberostar, Amadeus).

## GEO

Búsquedas en un buscador general (no ChatGPT ni Perplexity). Jorge no aparece en ninguna.

| Consulta | Aparece | Dominan | Lo que tienen y Jorge no |
| --- | --- | --- | --- |
| fraude del CEO qué es cómo prevenirlo empresas | No | INCIBE, BBVA, McAfee, Proofpoint, INEAF | Definición de una frase, señales de alerta, doble aprobación de pagos, autoridad de marca |
| formación IA empleados AI Act artículo 4 qué exige | No | AI Act Service Desk (Comisión), Sage, Osborne Clarke, Cuatrecasas | Cita del texto oficial, cobertura del cambio del Ómnibus, quién está obligado |
| qué es prompt injection cómo prevenirla empresas | No | Cyberclick, IBM, Proofpoint, SentinelOne | Definición directa, lista de mitigaciones, marco OWASP |
| formación ciberseguridad IA empresas (con el nombre de Jorge) | No | KPMG, UNIR, IEB, EducaWeb, Lefebvre | Programas con nombre, temario y fecha publicados |
| "Jorge Graells" ciberseguridad inteligencia artificial | No | Otras personas y empresas con nombres parecidos | Presencia con el nombre completo fuera de la propia web |

## Quién nos cita

Ninguna nueva. Las búsquedas de "jorgegraells.com" y de "Jorge Graells" con ciberseguridad o IA solo devuelven perfiles y páginas de otras personas. No he tenido acceso a ninguna otra fuente de enlaces entrantes (Ahrefs y Similarweb no conectaron desde el entorno). Total acumulado en docs/CITAS.md: 2 (Viakoo y Security Boulevard, 2026-11-08).

## Temas sugeridos para el redactor

1. "Qué es el fraude del CEO en España: ejemplos y cómo pararlo" (consultas "fraude del ceo" 50 y "estafa del ceo" 48, pos. 78-86).
2. "Cómo prevenir la inyección de prompts en tu empresa" ("inyección de prompts" 20, "ataques prompt injection" 15, "how to prevent prompt injection" 11, "block prompt injection" 13).
3. "Alfabetización en IA para empleados: qué exige hoy el artículo 4 del AI Act", tras leer el texto oficial ("ai act formacion empleados" 42, "alfabetización ia empleados" 30).
4. "Device code phishing: cómo bloquearlo en Microsoft 365" ("device code phishing" 15, pos. 48,0).
5. "Qué hacer si tu empresa recibe un aviso de brecha como el de Quirónsalud" (consultas "idcsalud hackeo" 20, "hackeo quiron" 11; el artículo ya convierte).

## Qué se arregló desde el informe anterior

- Indexadas: de 186 de 198 a 225 de 238 (el número sin indexar sube de 12 a 13).
- Clics: de 62 a 98; impresiones de 4.819 a 6.597.
- `llms.txt` sigue sincronizado (112 artículos).
- Un solo `<h1>` y canonical correcto se mantienen en las 256 URLs.
- Sigue pendiente: indexación de artículos EN, propuestas de CTR (quinta semana), títulos largos (de 12 a 25 por los artículos nuevos), PageSpeed, títulos de flypet/antidop y verificación del artículo 4 del AI Act.
