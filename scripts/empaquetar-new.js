// Empaqueta la web nueva en dist/new/ para subirla a pamangofairlife.com/new/.
// Copia solo lo que usan las páginas (no la plantilla de 2021), añade noindex a index.html,
// minifica el CSS, pone ?v=… a CSS y JS para que nadie vea una versión vieja en caché,
// y adapta la 404 y el .htaccess a la carpeta /new.
// robots.txt y sitemap.xml no se copian: son para la raíz de la web definitiva.
// Uso, desde la raíz del repositorio:  node scripts/empaquetar-new.js
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const raiz = path.join(__dirname, '..');
const destino = path.join(raiz, 'dist', 'new');
const carpeta = '/new/';
const paginas = ['index.html', 'politica.html', 'aviso-legal.html', 'cookies.html', '404.html'];
const codigo = ['assets/css/site.css', 'assets/js/site.js'];
const otros = ['favicon.ico', 'apple-touch-icon.png', 'site.webmanifest', '.htaccess'];
// El hosting actual no ejecuta PHP (ver AGENTS.md): voluntariado.php solo se incluye con CON_PHP=1.
if (process.env.CON_PHP === '1') otros.push('voluntariado.php');

const leer = (f) => fs.readFileSync(path.join(raiz, f), 'utf8');
const texto = [...paginas, ...codigo, 'site.webmanifest'].map(leer).join('\n');
const imagenes = [...new Set(texto.match(/images\/[A-Za-z0-9_./-]+\.(?:jpg|jpeg|png|svg|webp)/g) || [])];

fs.rmSync(path.join(raiz, 'dist'), { recursive: true, force: true });
for (const f of [...paginas, ...codigo, ...otros, ...imagenes]) {
  const origen = path.join(raiz, f);
  if (!fs.existsSync(origen)) throw new Error('Falta el archivo ' + f);
  fs.mkdirSync(path.join(destino, path.dirname(f)), { recursive: true });
  fs.copyFileSync(origen, path.join(destino, f));
}
const escribir = (f, contenido) => fs.writeFileSync(path.join(destino, f), contenido);
const leerDestino = (f) => fs.readFileSync(path.join(destino, f), 'utf8');

// CSS minificado: sin comentarios ni espacios sobrantes.
const css = leerDestino('assets/css/site.css')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/\s*([{};])\s*/g, '$1')
  .trim();
escribir('assets/css/site.css', css);

// Versión de CSS y JS según su contenido.
const huella = (f) => crypto.createHash('sha1').update(leerDestino(f)).digest('hex').slice(0, 8);
const version = (process.env.GITHUB_SHA || 'local').slice(0, 12);
const versiones = { 'assets/css/site.css': huella('assets/css/site.css'), 'assets/js/site.js': huella('assets/js/site.js') };

for (const pagina of paginas) {
  let html = leerDestino(pagina);
  for (const [f, v] of Object.entries(versiones)) html = html.split(`"${f}"`).join(`"${f}?v=${v}"`).split(`"/${f}"`).join(`"/${f}?v=${v}"`);
  // Marca invisible con la versión (commit en GitHub Actions o «local»): la usa scripts/comprobar-despliegue.js
  // para confirmar que el servidor sirve justo lo que se acaba de subir.
  html = html.replace('<meta charset="utf-8">', `<meta charset="utf-8">\n  <meta name="version" content="${version}">`);
  // La versión de prueba no debe aparecer en Google.
  if (!/name="robots"/.test(html)) {
    html = html.replace('<meta name="viewport"', '<meta name="robots" content="noindex, nofollow">\n  <meta name="viewport"');
  }
  // La 404 usa rutas absolutas desde la raíz: en la versión de prueba cuelgan de /new/.
  if (pagina === '404.html') html = html.replace(/(href|src)="\/(?!\/)/g, `$1="${carpeta}`);
  escribir(pagina, html);
}

// .htaccess de /new: solo la 404 y las cabeceras; la redirección a HTTPS se decide en la raíz.
let htaccess = leerDestino('.htaccess').replace('ErrorDocument 404 /404.html', `ErrorDocument 404 ${carpeta}404.html`);
htaccess = htaccess.replace(/# --- HTTPS[\s\S]*?(?=# --- Seguridad)/, '');
escribir('.htaccess', '# Versión para /new generada por scripts/empaquetar-new.js\n' + htaccess);

console.log(`dist/new listo: ${paginas.length + codigo.length + otros.length + imagenes.length} archivos.`);
