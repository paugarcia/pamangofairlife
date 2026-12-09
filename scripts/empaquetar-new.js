// Empaqueta la web nueva en dist/new/ para subirla a pamangofairlife.com/new/.
// Copia solo lo que usan las páginas (no la plantilla de 2021) y añade noindex a index.html.
// Uso, desde la raíz del repositorio:  node scripts/empaquetar-new.js
const fs = require('fs');
const path = require('path');

const raiz = path.join(__dirname, '..');
const destino = path.join(raiz, 'dist', 'new');
const paginas = ['index.html', 'politica.html', 'aviso-legal.html'];
const codigo = ['assets/css/site.css', 'assets/js/site.js'];
const otros = ['voluntariado.php']; // el hosting actual no ejecuta PHP: ver AGENTS.md

const leer = (f) => fs.readFileSync(path.join(raiz, f), 'utf8');
const texto = [...paginas, ...codigo].map(leer).join('\n');
const imagenes = [...new Set(texto.match(/images\/[A-Za-z0-9_./-]+\.(?:jpg|jpeg|png|svg|webp)/g) || [])];

fs.rmSync(path.join(raiz, 'dist'), { recursive: true, force: true });
for (const f of [...paginas, ...codigo, ...otros, ...imagenes]) {
  const origen = path.join(raiz, f);
  if (!fs.existsSync(origen)) throw new Error('Falta el archivo ' + f);
  fs.mkdirSync(path.join(destino, path.dirname(f)), { recursive: true });
  fs.copyFileSync(origen, path.join(destino, f));
}

// La versión de prueba no debe aparecer en Google.
const indice = path.join(destino, 'index.html');
let html = fs.readFileSync(indice, 'utf8');
if (!/name="robots"/.test(html)) {
  html = html.replace('<meta name="viewport"', '<meta name="robots" content="noindex, nofollow">\n  <meta name="viewport"');
  fs.writeFileSync(indice, html);
}

console.log(`dist/new listo: ${paginas.length + codigo.length + otros.length + imagenes.length} archivos.`);
