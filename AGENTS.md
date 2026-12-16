# AGENTS.md · Pamango Fair Life

Guía para cualquier agente (o persona) que trabaje en esta web. Léela entera antes de cambiar nada.

## Qué es

La web de **Pamango Fair Life**, una ONG española sin ánimo de lucro que trabaja en Gambia desde 2020 (agua, salud y el Pamango Early Learning Center). La portada tiene un objetivo: que quien llega entienda qué hace la ONG y **done o colabore**. Cada cambio se juzga por si ayuda a eso.

- Idioma de la web (textos, `alt`, mensajes de la interfaz y páginas legales): **español**.
- Idioma del trabajo en el repositorio: **inglés**. Mensajes de commit, nombres de rama, títulos y descripciones de PR, comentarios del código y documentación nueva, incluidas las entradas nuevas de PROYECTO.md. Lo ya escrito en español no se traduce salvo que se pida.
- El registro de decisiones vive en [PROYECTO.md](PROYECTO.md). Añade una entrada fechada por cada cambio relevante: qué se pidió, qué se hizo, qué se verificó y qué queda pendiente.

## Reglas que no se negocian

1. **No inventes datos.** Ni cifras, ni fechas, ni nombres, ni importes, ni datos registrales. Lo que falte se marca en la página con `<mark class="pendiente">Pendiente: …</mark>` (franjas amarillas) y se anota en PROYECTO.md. Las fuentes válidas son la ONG, sus posts de Instagram y lo que el usuario confirme.
2. **Fotos de menores y pacientes:** el permiso de la ONG para publicarlas está pendiente. No añadas fotos nuevas de personas sin confirmación.
3. **Nada de credenciales en el repositorio** (FTP, tokens de Meta, SMTP). Van en archivos de configuración del servidor, nunca en el código ni en el chat.
4. **Privacidad:** Google Tag Manager no se carga hasta que la persona acepta (`cargarAnalitica` en `site.js`), con Consent Mode v2 y todo denegado por defecto. No añadas scripts de terceros (widgets, embeds, píxeles) sin actualizar la política de privacidad y pasar por el aviso de cookies.
5. **No hagas commit ni subas al servidor sin que el usuario lo pida.**

## Estructura

| Ruta | Qué es |
| --- | --- |
| `index.html` | La portada: única página de contenido. Incluye los modales (donar, desgravar, voluntariado, legal). |
| `politica.html`, `aviso-legal.html`, `cookies.html` | Textos legales dentro de `#texto-legal`. La política y la de cookies son borradores de 2026 pendientes de aprobar; el aviso legal es el de 2021 con añadidos. Se abren en modal desde la portada; sin JS funcionan como página. |
| `404.html` | Página de error con rutas absolutas (`/…`); el empaquetador las cambia a `/new/…`. |
| `.htaccess` | 404, cabeceras, compresión y caché. La redirección a HTTPS y HSTS están comentadas hasta que funcione el certificado. |
| `robots.txt`, `sitemap.xml` | Solo para la raíz de la web definitiva. |
| `favicon.ico`, `apple-touch-icon.png`, `site.webmanifest`, `images/iconos/` | Iconos. |
| `assets/css/site.css` | Todo el CSS. Tokens al principio. |
| `assets/js/site.js` | Todo el JS, sin dependencias: modales apilados, menú móvil, calculadora, copiar IBAN, legales en modal, cookies y formulario. |
| `voluntariado.php` | Envío del formulario con `mail()`. **No funciona en el hosting actual** (ver «Hosting»). |
| `images/2026/` | Fotos de la expedición de 2026. Las versiones `-520`, `-720`, `-800`, `-280` y `-cuadrada` son derivadas para `srcset` y para la tira del pie. Cada `.jpg` tiene su `.webp`, servido con `<picture>`. |
| `images/compartir.jpg` | Imagen de 1200×630 para Open Graph. |
| `scripts/generar-imagenes.php` | Regenera los `.webp`, `aula-4-720`, `compartir.jpg` y los iconos (`C:/laragon/bin/php/7.4.11/php.exe scripts/generar-imagenes.php`). |
| `images/logo-240.png`, `logo-440.png` | Logo (cabecera/pie y «Quiénes somos»). |
| `scripts/empaquetar-new.js` | Genera `dist/new/` para subir la versión de prueba. |
| `dist/` | Salida generada. No se versiona. |
| `.github/workflows/desplegar-new.yml` | Despliegue automático de `/new` por FTP. |
| `scripts/comprobar-despliegue.js` | Tras desplegar, comprueba en el servidor que `/new` sirve la versión recién subida (`<meta name="version">`) y lo básico: páginas, 404, tipo de los `.webp` y archivos privados ocultos. A mano: `node scripts/comprobar-despliegue.js`. |
| `.claude/launch.json` | Servidores locales: `web` (puerto 8080) y `paquete-new` (8081, sirve `dist/`). |

**Restos de la web de 2021, que ya no se usan:** `assets/css/main.css`, `fontawesome-all.min.css`, `assets/js/` (todo salvo `site.js`), `assets/sass/`, `assets/webfonts/`, `assets/font/`, `images/fulls`, `images/thumbs`, `images/gambia`, `bg*.jpg`, `avatar.jpg`, `.htacces`, `README.txt` y `LICENSE.txt` (plantilla Strata). No los enlaces. Para borrarlos, pide confirmación.

## Diseño

La identidad sale de las fotos del Early Learning Center. Respétala; no la cambies por un estilo genérico.

- **Colores** (tokens en `:root`): `--pizarra #12302C` (texto y fondos oscuros), `--pizarra-2 #1C443E` (pie), `--uniforme #E8701A` (acción principal), `--uniforme-oscuro #B4520B` (texto naranja sobre claro, AA), `--pupitre #2FBF9E`, `--pupitre-claro #E3F6F0`, `--mango #F5B428`, `--escudo #C2381F`, `--gris #4A5E5A`. Fondo cálido de «Quiénes somos»: `#FFF6E2`.
- **Tipografía:** Zilla Slab para titulares y frases destacadas, Atkinson Hyperlegible para el texto. Escala 1,25 sobre 18 px (`--t-sm` … `--t-xxl`). Sin mayúsculas sostenidas en etiquetas.
- **Elemento memorable:** el *diario de obra* numerado (5 pasos de la construcción). La numeración solo se usa aquí, porque es una secuencia real.
- **Orillas:** los bloques de color se unen con un borde ondulado irregular, como el río Gambia (máscara SVG en `::before`/`::after`; tres trazos distintos).
- **Movimiento:** solo como respuesta a acciones (abrir modales, menú). Respeta `prefers-reduced-motion`.
- **Textos:** voz cercana, verbos claros y botones que dicen lo que hacen («Haz un donativo», «Copiar IBAN»). Frases en minúscula salvo la inicial.

## Mínimos de calidad (comprueba siempre)

- Móvil 375 px, tablet 1024 px y escritorio 1366 px, **sin scroll horizontal**.
- En móvil, «Haz un donativo» visible sin hacer scroll, incluso con el aviso de cookies.
- Zonas táctiles de al menos 44 px. Foco visible con teclado. Contraste AA.
- Modales: Escape y el clic fuera cierran **solo el de arriba** (pila en `site.js`).
- Las imágenes llevan `width`/`height`, `alt` descriptivo y `loading="lazy"` salvo en la portada. Para fotos grandes en tamaño pequeño, crea una versión reducida y usa `srcset`.
- Consola sin errores.

## Trabajar en local

```powershell
C:/laragon/bin/php/7.4.11/php.exe -S 127.0.0.1:8080 -t .
```

O desde la app, con la configuración `web` de `.claude/launch.json`. Abre `http://localhost:8080/`. Para ver el aviso de cookies como un visitante nuevo, borra `localStorage['pfl-cookies']`. Tras cambiar CSS o JS, recarga sin caché.

Las imágenes se optimizan con PowerShell y `System.Drawing` (máx. 1400 px, JPEG calidad 72-74). Usa `[double]` en las escalas para evitar tamaños 0×0. Después, ejecuta `scripts/generar-imagenes.php` para crear el `.webp` y envuelve la foto en `<picture>`.

## Publicar la versión de prueba (/new)

```powershell
node scripts/empaquetar-new.js
```

Genera `dist/new/` con solo los archivos que usa la web y `noindex`. Antes de subir, pruébalo con el servidor `paquete-new` en `http://localhost:8081/new/`. `voluntariado.php` solo entra con `CON_PHP=1`.

**Despliegue automático:** `.github/workflows/desplegar-new.yml` empaqueta y sube `dist/new/` por FTP con cada push a `main`, es decir, al fusionar una PR (o a mano desde Actions, con opción de simular). Va por FTP sin cifrar (`FTP_PROTOCOLO=ftp`) porque Nominalia no admite FTPS. Usa un usuario FTP con acceso solo a `/new`. Sus credenciales están en los *Secrets* del repositorio (`FTP_SERVIDOR`, `FTP_USUARIO`, `FTP_CONTRASENA`), que crea el usuario; nunca en el código ni en el chat. Las variables opcionales están explicadas en el propio workflow. La web definitiva (raíz) **no** se despliega sola: necesitará otro usuario FTP y una decisión del usuario. Al publicarla, hay que borrar `/new` del servidor.

## Hosting (Nominalia): limitaciones conocidas

- **No ejecuta PHP:** los `.php` se sirven como texto y el POST devuelve 403. El formulario de voluntariado muestra el mensaje de respaldo con el email de info@. Pendiente de decidir entre activar PHP en el plan, un formulario que abra el email o un servicio externo (esta última opción obliga a actualizar la política de privacidad). No subas `voluntariado.php` mientras tanto.
- **HTTPS roto:** el certificado es de otro dominio. Hay que activar el SSL gratuito en el panel y, después, redirigir http → https.
- **Correo:** el envío por SMTP de Nominalia está aplazado por decisión del usuario.

## Pendientes de la ONG (no los rellenes tú)

Código Bizum ONG · si están acogidos a la Ley 49/2002 (condiciona el modal «Cómo desgravar») · memoria anual y en qué registro está el nº 621178 (nacional o de Cataluña) · cómo se cobra la cuota de socio · permiso para fotos de menores y pacientes · estado de los huertos · 10 u 11 proyectos de agua · qué es KAG. La lista viva está en PROYECTO.md y en la página, en las marcas amarillas.

## Siguiente versión (acordado)

- «Desde el terreno» con las 5 últimas publicaciones de Instagram: `instagram.php` con la API oficial (cuenta profesional y token de Meta), caché de miniaturas en el servidor y respaldo con las fotos fijas. Requiere que el hosting ejecute PHP.
- Servir las tipografías desde el propio dominio (rendimiento y RGPD).
- Revisar los textos legales: son una plantilla de empresa de 2021 y no mencionan el formulario, Analytics ni las cookies.
