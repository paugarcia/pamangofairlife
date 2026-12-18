# Pamango Fair Life · Rediseño web con IA

El proyecto tiene dos resultados. El primero es una web nueva para la ONG. El segundo es un método que puedas reutilizar para dirigir proyectos con IA, desde el encargo inicial hasta la revisión y la entrega.

## Punto de partida

El repositorio conserva el sitio de 2021, con la historia de la ONG, su trabajo en Gambia, el logotipo y la fotografía de portada. La nueva web puede tomar este material como referencia. Conviene confirmar con la ONG qué proyectos siguen vigentes, qué fotografías se pueden publicar y qué vías de colaboración funcionan hoy. La consulta al dominio público devolvió un error 502 durante esta revisión.

## Cómo dirigir cada fase

Antes de encargar trabajo a la IA, define el resultado, los límites y las señales de que el entregable cumple el encargo. Pídele alternativas cuando haya una decisión que cambie el rumbo. Elige una, explica por qué y comprueba el resultado antes de abrir la siguiente fase.

| Fase | Trabajo que puedes encargar a la IA | Decisión o control que diriges tú |
| --- | --- | --- |
| Objetivo y contenido | Inventariar la web de 2021 y detectar información pendiente | Elegir a quién habla la portada y qué acción debe facilitar. Confirmar hechos con la ONG |
| Diseño | Proponer dos portadas con la misma información y explicar sus diferencias | Elegir el tono, la jerarquía del contenido y el uso de fotos |
| Implementación | Construir la versión aprobada y comprobar navegación y adaptación a móvil | Revisar la web como visitante y priorizar los ajustes |
| Publicación | Preparar la versión y comprobar enlaces y vías de contacto | Dar el visto bueno al contenido, al alojamiento y a la puesta en producción |

## Primer ejercicio · Diseñar la portada

### Objetivo acordado

> La portada se dirige principalmente a personas interesadas en conocer Pamango Fair Life. Debe ayudarles a entender qué hace la ONG en Gambia y animarlas a donar o colaborar.

### Dos propuestas de estructura

**A. Empezar por la organización.** La portada presenta en una frase quiénes somos y dónde trabajamos. A continuación muestra las líneas de acción descritas en la web original —agua, huertos comunitarios, alfabetización y salud— y cuenta brevemente cómo nació la ONG. El recorrido termina con las vías para hacer una aportación económica, ofrecerse como voluntario o donar material. En el primer bloque, «Conoce nuestro trabajo» lleva a las acciones y «Cómo colaborar» permite ir directamente a las opciones de ayuda.

**B. Empezar por una acción concreta.** La portada abre con un proyecto que la ONG pueda documentar mediante una fotografía y un texto breve. Desde ese ejemplo, presenta a Pamango Fair Life, muestra las demás líneas de acción y explica cómo ayudar. En el primer bloque, «Conoce el proyecto» lleva a la historia y «Cómo colaborar» lleva a las opciones de ayuda. Esta estructura requiere que la ONG confirme qué proyecto puede protagonizar la portada y qué material puede publicar.

En ambas propuestas queda pendiente confirmar la vigencia de los proyectos, el canal de donaciones y las modalidades de colaboración. Para elegir la estructura, comprueba lo siguiente.

- ¿Se entiende en pocos segundos quién es Pamango Fair Life y dónde trabaja?
- ¿Queda claro qué hace la ONG y cómo se puede donar o colaborar?
- ¿Podemos verificar lo que la portada afirma?

## Registro de decisiones

Tras cada fase, anota el encargo que diste, las propuestas que recibiste, qué verificaste, qué decidiste y qué cambiarías al volver a pedirlo. Una entrada breve por decisión basta para reconstruir el proceso y reutilizar lo que aprendiste.

### 2026-12-09 · Portada, primera versión

- **Encargo:** rediseñar la portada con las fotos de la expedición de abril de 2026 y dar una salida real a cada vía de «Colaborar», que es lo que pidió la ONG.
- **Decisión:** estructura B. La portada abre con el Pamango Early Learning Center (aula abierta en diciembre de 2025). La paleta sale de las fotos: pizarra, uniforme naranja, pupitre turquesa, mango y rojo del escudo. El elemento distintivo es el diario de obra, que va de octubre a diciembre de 2025.
- **Colaborar:** una ventana de donación (Bizum + IBAN), un formulario de voluntariado (`voluntariado.php` → info@) y para el material un email con asunto ya escrito más Instagram.
- **Pendiente de la ONG** (marcado en amarillo en la página): código Bizum ONG, si Pamango está acogida a la Ley 49/2002, estado de los huertos y permiso para publicar fotos de menores y pacientes. También hay que confirmar que en diciembre entraron los «primeros alumnos».
- **Retirado:** el dato de mortalidad infantil («58%»), que era incorrecto (≈5,8%).

### 2026-12-09 · Textos actualizados con Instagram

- **Fuente:** los 12 posts públicos de @pamangofairlife (junio–diciembre de 2026) y el post de presentación de Darío (abril de 2026).
- **Correcciones:** la escuela se inauguró en **abril de 2026**, no en diciembre de 2025. Está en Temanto-Kussun (Kantora), tiene 2 aulas de 25 plazas para niños de 3 a 7 años, y la primera promoción (20 niños) se graduó en julio de 2026. Socios: KAG y el Ministerio de Educación de Gambia.
- **Añadido:** 11 proyectos de agua (el último, en Sare Hander, en septiembre de 2026); cifras de mayo de 2026 (6 expediciones, +500 atenciones médicas, +700 niños); la idea de «construir, cuidar y volver»; los colaboradores CONABE (Col·legi Sant Lluís de Begues), M+ Store y Protest Sportswear; Darío como presidente y fundador, presente en todas las expediciones desde 2021.
- **Contradicciones a confirmar con la ONG:** 10 o 11 proyectos de agua (el post de mayo dice 10 y el de septiembre, 11); qué es KAG; si las cifras de mayo incluyen ya la expedición de diciembre de 2026; los huertos no aparecen en ningún post.

### 2026-12-09 · Sin LinkedIn

- Por decisión tuya, la web no menciona LinkedIn. Para donar material se ofrece email e Instagram.

### 2026-12-09 · Envío del formulario: aplazado

- La web y el correo están en Nominalia (MX mail.nominalia.com). Ahora `voluntariado.php` usa `mail()`, con riesgo de que los correos acaben en spam.
- Recomendación: enviar por SMTP autenticado con un buzón del dominio (web@ o info@), guardando la contraseña en el servidor y fuera del repo. Más adelante, activar DKIM y DMARC.
- Decisión: lo hará el usuario más adelante.

### 2026-12-09 · Textos legales

- `politica.html` y `aviso-legal.html` recuperados del servidor (no estaban en el repo) y pasados al diseño nuevo. **El texto es el original de 2021**; solo cambia el formato (titulares en minúscula de frase y párrafos sin saltos de línea partidos).
- Desde la portada se abren en un modal que carga el bloque `#texto-legal` de la propia página. Las páginas siguen existiendo en su URL (`noindex`).
- **Revisar con la ONG o con un asesor** (no lo he cambiado): la política es una plantilla genérica y no encaja del todo con una ONG. Habla de publicidad comercial, perfiles comerciales, «sociedades del mismo grupo», «fabricantes de productos» y currículums. No menciona el formulario de voluntariado ni Google Analytics. El aviso legal remite a una «Política de Cookies» que no existe.

### 2026-12-09 · IBAN

- Añadido a la ventana de donación (dígito de control comprobado). El botón «Copiar IBAN» lo copia sin espacios.

### 2026-12-09 · Cómo desgravar

- El usuario confirma que la ONG emite certificados de donación. Se añade la ventana «Cómo desgravar tu donativo» (desde la de donación): tramos del IRPF, una calculadora, los pasos para pedir el certificado (email ya preparado con nombre, DNI, dirección e importe) y la nota de empresas.
- Datos del Manual de la Renta 2025 de la AEAT: 80 % de los primeros 250 €, 40 % del resto y 45 % si se donó a la misma entidad los dos años anteriores con importes no decrecientes; límite del 10 % de la base liquidable. Sociedades: 40 % (50 % si es recurrente).
- **Pendiente:** que la deducción se pueda aplicar depende de que Pamango esté acogida a la Ley 49/2002 (asociación declarada de utilidad pública). Emitir certificados no lo garantiza: con una asociación sin ese régimen no hay deducción estatal. La ONG también tendrá que presentar el modelo 182 en enero.

### 2026-12-09 · LinkedIn de vuelta

- Ya tenemos la URL (https://www.linkedin.com/company/pamango-fair-life/). Se enlaza en el pie y en «Dona material», junto a Instagram. Sustituye a la decisión anterior de no mencionar LinkedIn.

### 2026-12-09 · Mejoras de UX/UI (auditoría, prioridad alta y media)

- Móvil: portada compacta (foto 2:1, título y texto más pequeños) y aviso de cookies de dos líneas. «Haz un donativo» queda a 545 px de 812, visible al entrar (antes, 776 px y tapado por el aviso).
- Cabecera: el botón pasa a ser «Donar» y abre la ventana de donación. En móvil hay un botón «Menú» con las secciones (se cierra al elegir, con Escape o al tocar fuera).
- Ventana de donación: nuevo bloque «Hazte socio» (10 €/mes, email con los datos). **Pendiente:** cómo se cobra la cuota (domiciliación, Bizum o Teaming).
- Las cifras de impacto pasan de «Quiénes somos» a «Cómo puedes ayudar», encabezadas por «Desde 2021, con vuestra ayuda».
- Diario de obra: los cinco pasos caben hasta 900 px; por debajo, carrusel con fundido y la pista «Desliza para ver los cinco pasos». Se puede desplazar con teclado.
- Botones de «Cómo puedes ayudar» alineados siempre a la misma altura.
- Zonas táctiles de al menos 44 px en cabecera, pie y aviso de cookies.
- Fotos con srcset (diario a 520 px, salud a 800 px, escudo a 280 px). En móvil la página completa pasa de 1,36 MB a 0,6 MB.

### 2026-12-09 · «Quiénes somos» con más peso

- Fondo cálido propio (#FFF6E2) y el logo encima del equipo fundador.
- La primera frase pasa a ser una entrada grande en Zilla Slab. El lema «Construir, cuidar y volver también es impacto» es ahora una cita destacada con barra naranja.
- Tres compromisos con marca turquesa: sobre el terreno (Darío en todas las expediciones), con las comunidades y con las cuentas claras.
- **Pendiente de la ONG:** nº del Registro de Asociaciones, CIF y memoria anual. Es lo que más confianza da a quien dona.

### 2026-12-09 · Sin cifras de impacto

- A petición del usuario se quitan de «Cómo puedes ayudar» el «Desde 2021, con vuestra ayuda» y las cifras (6 expediciones, 11 proyectos de agua, 1 escuela, +500 atenciones, +700 niños). Las cifras ya no aparecen en ninguna parte de la portada.

### 2026-12-09 · Orillas entre bloques

- Los bloques de color no se cortan en línea recta: se encuentran con un borde ondulado irregular, como la orilla del río Gambia. Hay tres trazos distintos (máscara SVG, el color lo pone cada bloque), en la entrada y la salida del diario de obra, en «Quiénes somos», en «Cómo puedes ayudar» y en el pie.

### 2026-12-09 · Footer nuevo (propuesta A)

- «Desde el terreno»: tira de 5 fotos cuadradas de la expedición (aula, primera piedra, torre de agua, fisioterapia, consulta con bebé) con enlace a Instagram. En móvil se desliza.
- Tres columnas: la ONG en una frase y botón «Donar», el menú completo y el contacto.
- Franja legal con **pendiente:** nº del Registro de Asociaciones y CIF.
- Las fotos con menores y pacientes siguen sujetas al permiso pendiente de la ONG.

### 2026-12-09 · Instagram en el footer: para la siguiente versión

- Idea: que «Desde el terreno» muestre las 5 últimas publicaciones de Instagram. Se aplaza a la siguiente versión.
- Camino recomendado: `instagram.php` con la API oficial de Instagram (cuenta profesional y token de una app de Meta for Developers), caché de miniaturas en el servidor, renovación automática del token y las 5 fotos actuales como respaldo. Sin scripts de Meta, así que no hacen falta cookies nuevas.
- Necesita de la ONG: pasar @pamangofairlife a cuenta profesional y crear la app de Meta para generar el token.

### 2026-12-09 · Versión de prueba en /new

- Paquete en `dist/new/` (28 archivos, 1,8 MB) y `dist/new.zip`. Solo incluye los archivos que usa la web nueva y lleva `noindex` para que Google no lo indexe.
- Probado servido desde /new/: carga sin errores, los textos legales se abren y voluntariado.php responde.
- Hay que subirlo a la raíz del hosting de Nominalia para que quede en pamangofairlife.com/new/. Al publicar la versión definitiva se borra /new.
- `voluntariado.php` necesita PHP 7.4 o superior y, desde /new, enviaría emails reales a info@.

### 2026-12-09 · Revisión de pamangofairlife.com/new/

- Funciona: estilos, tipografías, todas las imágenes, textos legales, Tag Manager, `noindex` y móvil sin desbordes. Unos 850 KB en escritorio.
- **HTTPS roto:** https://pamangofairlife.com da error de certificado (es de otro dominio). Ya pasaba con la web antigua. Hay que activar el certificado SSL gratuito en Nominalia: con IBAN y formularios, el navegador marca la web como «No segura».
- **El hosting no ejecuta PHP:** voluntariado.php se sirve como texto (se ve el código) y el POST del formulario devuelve 403. Quien lo use ve el mensaje de respaldo con el email de info@. Hay que decidir entre activar PHP en el plan, usar un servicio de formularios o un formulario que abra el email. Mientras tanto, conviene borrar voluntariado.php del servidor.

### 2026-12-09 · AGENTS.md

- Nuevo `AGENTS.md` con el contexto para cualquier agente: reglas (no inventar datos, marcar pendientes, privacidad, sin credenciales), estructura, sistema de diseño, mínimos de calidad, trabajo en local, publicación en /new y limitaciones del hosting.
- Nuevo `scripts/empaquetar-new.js` para regenerar `dist/new/`. `dist/` queda en `.gitignore`.

### 2026-12-10 · Revisión de 20 puntos antes de publicar

- **Encargo:** revisar legal, seguridad, SEO, rendimiento, accesibilidad y formularios (RGPD y LSSI), arreglar lo que se pueda en el código y listar lo que falta.
- **Analítica y cookies:** Google Tag Manager ya no se carga hasta que se pulsa «Aceptar» (antes se cargaba siempre, con el consentimiento denegado). «Rechazar» tiene el mismo estilo que «Aceptar». Nuevo «Configurar cookies» en el pie para cambiar la elección; al rechazar se borran las cookies `_ga`. Nueva `cookies.html`. Verificado: sin peticiones a Google antes de aceptar; GTM y Analytics después.
- **Legales:** `politica.html` pasa a ser un **borrador nuevo** que describe lo que hace la web (voluntariado, emails, socios, certificados, analítica, servidor y Google Fonts), con plazos, destinatarios y derechos. La plantilla de 2021 queda en el historial de git. `aviso-legal.html`: enlace a la política de cookies, apartado «Donativos» e inscripción registral (pendientes).
- **NIF:** G01785591 sale del aviso legal y de la política de 2021 que publicó la ONG. Ahora aparece en el pie y en «Quiénes somos». Hay que confirmar que el domicilio de Castelldefels sigue vigente.
- **Formulario:** primera capa de protección de datos bajo la casilla, mensajes de error propios, límites de longitud y teléfono validado. En `voluntariado.php`: validación completa (área de una lista cerrada), trampa de tiempo (menos de 3 s = bot) y un máximo de 3 envíos por IP y hora (se guarda solo un hash de la IP).
- **Compartir y SEO:** título de 56 caracteres, descripción de 141, `canonical`, Open Graph completo y Twitter Card con `images/compartir.jpg` (1200×630: logo y la escuela en obra, sin personas). `robots.txt` y `sitemap.xml` para la raíz (el empaquetador no los copia a /new).
- **Iconos:** `favicon.ico` (16/32/48), `apple-touch-icon.png`, `site.webmanifest` con iconos de 192 y 512.
- **Imágenes:** WebP de todas las fotos con `<picture>` y el JPG de respaldo (611 KB menos), `aula-4-720` para la portada en móvil con `preload` y `fetchpriority`. Se regeneran con `scripts/generar-imagenes.php` (GD de Laragon).
- **404:** `404.html` con el estilo de la web, «Ir al inicio» y «Cómo puedes ayudar». `.htaccess` con la 404, cabeceras de seguridad, compresión y caché. La redirección a HTTPS y HSTS están escritas pero **comentadas**: activarlas antes del certificado dejaría la web sin servicio.
- **Empaquetador:** incluye las páginas e iconos nuevos, minifica el CSS (27 → 22 KB), añade `?v=` a CSS y JS y adapta la 404 y el `.htaccess` a /new.
- **Accesibilidad:** cabecera, pie y aviso de cookies con zonas táctiles de 44 px. Contraste AA comprobado en la portada y las ventanas, sin fallos. A 360 px no hay scroll horizontal y «Haz un donativo» queda por encima del aviso de cookies.
- **Enlaces:** todos responden. LinkedIn devuelve 429 a los robots, lo normal. Se actualiza el enlace de Edge, que redirigía.
- **Bloquea la publicación:** HTTPS (certificado de otro dominio), revisión de la política por la ONG, Ley 49/2002 (la web promete que «Hacienda te devuelve hasta el 80 %»), Registro de Asociaciones, código Bizum, el formulario sin PHP y el permiso para las fotos de menores (también en la portada).

### 2026-12-10 · Despliegue automático de /new

- **Encargo:** que la versión de prueba se publique sola, sin subir archivos a mano.
- **Hecho:** workflow de GitHub Actions (`.github/workflows/desplegar-new.yml`). Con cada push a `rediseno-2026` empaqueta y sube por FTP solo lo que ha cambiado. También se puede lanzar a mano, con opción de simular. Las acciones están fijadas por commit y no puede haber dos despliegues a la vez.
- **Credenciales:** el usuario creó en Nominalia un usuario FTP con acceso solo a `/new`. Su servidor, usuario y contraseña van en los *Secrets* del repositorio: cifrados, invisibles aunque el repositorio sea público y sin acceso desde PRs de otras personas.
- **Por defecto:** FTPS con certificado verificado. Si Nominalia no admite FTPS o su certificado no coincide, se cambia con las variables `FTP_PROTOCOLO` y `FTP_SEGURIDAD`.
- `voluntariado.php` ya no entra en el paquete mientras el hosting no ejecute PHP (variable `CON_PHP`). El registro de la subida (`.despliegue-estado.json`) queda bloqueado en el `.htaccess`.
- **Pendiente:** crear los secrets, borrar a mano el `voluntariado.php` que quedó en `/new` (la acción no borra lo que no subió ella) y verificar el primer despliegue. La web definitiva no se despliega sola: necesitará otro usuario FTP.
- **Primer intento (10/12):** Nominalia no admite FTPS (error 504 al pedir TLS). Por decisión del usuario se usa FTP sin cifrar (`FTP_PROTOCOLO=ftp`): el riesgo queda acotado porque ese usuario FTP solo llega a `/new`. Después el servidor respondió `530 Login incorrect`: hay que revisar el usuario y la contraseña de los secrets.
- La PR 1 se fusionó en `main` antes de este cambio, así que el despliegue va en una PR nueva. Se lanza con cada push a `main` (al fusionar), no desde la rama.
- **Primer despliegue correcto (10/12, 15:26):** 58 archivos en 39 s. Comprobado en http://pamangofairlife.com/new/: páginas, CSS versionado, `noindex`, la 404 propia, las cabeceras de seguridad, y el registro de la subida y `voluntariado.php` no accesibles (404). Falla: los `.webp` llegan como `audio/unknown` y el manifest como `text/plain` (el `AddType` no surte efecto); se fuerza el tipo con `Header set` en el `.htaccess`. El servidor no comprime (sin `Content-Encoding`).

### 2026-12-10 · Comprobación automática del despliegue

- **Encargo:** verificar que cada despliegue actualiza de verdad `/new`.
- **Hecho:** el empaquetador pone en cada página una marca invisible `<meta name="version">` con el commit. Después de subir, el workflow ejecuta `scripts/comprobar-despliegue.js`. El script pide `/new` al servidor y comprueba que sirve esa versión (con 5 intentos, por si tarda), que responden la portada, el CSS y el JS versionados, los textos legales, la 404 propia y las imágenes (`.webp` como `image/webp`), y que el registro de la subida, el `.htaccess` y `voluntariado.php` no están a la vista. Si algo falla, la ejecución sale en rojo. No hizo falta cambiar ningún título visible para probarlo.
- **Probado en local contra el servidor:** 14 de 15 bien. El único fallo es el tipo de los `.webp`, que corrige el `.htaccess` de esta misma PR. Con una versión falsa, detecta que la portada no está actualizada.

### 2026-12-16 · Nº del Registro de Asociaciones

- **Encargo:** el usuario confirma el número de la ONG ya validado: **621178**. Ponerlo donde estaba marcado como pendiente.
- **Hecho:** sale en «Quiénes somos» (compromiso «con las cuentas claras») y en la franja legal de la portada, junto al NIF, y en la inscripción registral del aviso legal.
- **Pendiente:** la memoria anual sigue marcada en «Quiénes somos». En el aviso legal falta confirmar en qué registro está inscrita (Registro Nacional de Asociaciones o el de Cataluña); no se nombra para no inventarlo.

### 2026-12-16 · Fuera la tipografía SignPainter

- **Encargo:** una auditoría avisa de que `assets/font/` contenía SignPainter HouseScript (`.ttf`, `.woff`, `.woff2` y su `stylesheet.css`), una tipografía comercial de House Industries que no se puede redistribuir.
- **Hecho:** se borra la carpeta `assets/font/` entera, un resto de la web de 2021. Ni el HTML, ni `site.css`, ni el empaquetador la enlazaban, así que la web no cambia. Se quita también de la lista de restos de AGENTS.md.
- **Pendiente:** los archivos siguen en el historial de git (commit inicial) y el repositorio es público. Quitarlos de ahí obliga a reescribir el historial de `main` y forzar el push; está por decidir.

### 2026-12-16 · Repository work in English

- **Request:** commits, PRs and documentation should be written in English from now on.
- **Done:** `AGENTS.md` now separates the two languages: the website stays in Spanish; commit messages, branch names, PR titles and descriptions, code comments and new documentation (including new entries in this file) are in English. The titles and descriptions of open PRs 5 and 6 were translated.
- **Pending:** existing documentation (`AGENTS.md`, earlier entries in this file) and past commit messages stay in Spanish unless a translation is requested.

### 2026-12-16 · AGENTS.md in English, rules only

- **Request:** make `AGENTS.md` more professional, translate it to English and keep only rules for agents; project state goes out.
- **Done:** `AGENTS.md` rewritten in English and reorganised: Overview, Hard rules, Commands (new table with every script), Project structure, Workflow (branches, PRs, automatic deployment on merge), Design system and a Definition of done checklist. Spanish stays only in identifiers and website copy.
- **Commit rules (user's decision):** messages follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) with the types and scopes listed in `AGENTS.md`. Agents must not bundle every changed file into one commit: work is committed in coherent phases, one concern per commit, staging files explicitly.
- **Moved out of AGENTS.md** (it was project state; recorded here so nothing is lost):
  - Hosting (Nominalia): it does not run PHP (`.php` served as text, POST returns 403). Options still open: enable PHP on the plan, a form that opens the email client, or an external service (requires updating the privacy policy). The HTTPS certificate belongs to another domain: enable the free SSL in the panel, then uncomment the http → https redirect and HSTS in `.htaccess`. SMTP sending is postponed by the user's decision. FTPS is not supported, so the deployment uses plain FTP.
  - Legal texts: the privacy and cookie policies are 2026 drafts awaiting approval; the legal notice is the 2021 text with additions. They need a full review (2021 company template; no mention of the form, Analytics or cookies).
  - Production site: deploying the root needs a separate FTP user and a decision by the user; once live, delete `/new` from the server.
  - Pending from the organisation: Bizum ONG code, Ley 49/2002, annual report and which register holds no. 621178, membership fee collection, permission for photos of minors and patients, status of the gardens, 10 or 11 water projects, what KAG is.
  - Agreed next version: «Desde el terreno» with the five latest Instagram posts (`instagram.php`, official API, thumbnail cache, static fallback; needs PHP) and self-hosted fonts.
- **Pending:** the legacy 2021 files listed in `AGENTS.md` could be deleted in a separate PR (needs confirmation). Earlier commits do not follow Conventional Commits; history is not rewritten.

### 2026-12-18 · «Pamango en las redes» section on the home page

- **Request:** a home page section with quick links to the organisation's social networks, built on a local branch for review.
- **Done:** new section between the hero and «Cómo levantamos la escuela», on the same warm background as «Quiénes somos» (position and colour chosen by the user), with three large links (Instagram, Facebook, LinkedIn) and inline SVG icons in each network's brand colour (only the icons, so orange stays for donating): no third-party scripts, so cookies and the privacy policy do not change. It absorbs the «Desde el terreno» strip: the same five photos move out of the footer, which keeps its text links. The planned «latest Instagram posts» now belongs in this section.
- **Verified locally:** 375, 1024 and 1366 px without horizontal scroll, 85 px touch targets, donate button visible on mobile with the cookie banner open, no console errors. The `/new` package builds with the five photos (not browsed on port 8081).
- **Copy:** intro line and design approved by the user.
- **Pending:** merging the PR, which deploys `/new`.
