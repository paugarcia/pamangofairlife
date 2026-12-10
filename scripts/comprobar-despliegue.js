// Comprueba que el servidor sirve la versión recién desplegada de /new y que lo básico funciona.
// Lo ejecuta el workflow después de subir; también se puede lanzar a mano:
//   node scripts/comprobar-despliegue.js [url] [version]
// Por defecto: http://pamangofairlife.com/new/ y la versión de GITHUB_SHA (sin versión, no la comprueba).
// Sale con error si falla alguna comprobación.

const base = (process.argv[2] || process.env.URL_NEW || 'http://pamangofairlife.com/new/').replace(/\/?$/, '/');
const version = (process.argv[3] || process.env.GITHUB_SHA || '').slice(0, 12);
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
let fallos = 0;

function resultado(ok, texto) {
  console.log(`${ok ? '✔' : '✘'} ${texto}`);
  if (!ok) fallos++;
}

// Con http/https de Node (sin fetch) para que funcione también con Node 16 en local.
function pedir(ruta) {
  const url = new URL(ruta, base);
  const cliente = require(url.protocol === 'https:' ? 'https' : 'http');
  return new Promise((resolver, rechazar) => {
    // Sin caché: queremos lo que hay ahora en el servidor
    const pet = cliente.get(url, { headers: { 'Cache-Control': 'no-cache' }, timeout: 20000 }, (res) => {
      let texto = '';
      res.setEncoding('utf8');
      res.on('data', (trozo) => { texto += trozo; });
      res.on('end', () => resolver({ status: res.statusCode, tipo: res.headers['content-type'] || '', texto }));
    });
    pet.on('timeout', () => pet.destroy(new Error('sin respuesta en 20 s: ' + url)));
    pet.on('error', rechazar);
  });
}

async function principal() {
  console.log(`Comprobando ${base}${version ? ` (versión ${version})` : ''}\n`);

  // 1. La portada es la versión que acabamos de subir. Reintenta por si el servidor tarda en servirla.
  let portada;
  for (let intento = 1; intento <= 5; intento++) {
    portada = await pedir('');
    const servida = (portada.texto.match(/<meta name="version" content="([^"]*)"/) || [])[1];
    if (!version || servida === version || intento === 5) {
      resultado(portada.status === 200, `portada responde (${portada.status})`);
      if (version) resultado(servida === version, `portada actualizada: sirve la versión ${servida || '(sin marca)'}`);
      break;
    }
    await esperar(10000);
  }

  // 2. Contenido clave de la portada
  resultado(/<title>[^<]+<\/title>/.test(portada.texto), 'la portada tiene título');
  resultado(/name="robots" content="noindex/.test(portada.texto), 'la versión de prueba lleva noindex');
  resultado(portada.texto.includes('data-open="dialog-donar"'), 'está el botón de donar');

  // 3. CSS y JS de esta versión
  for (const [tipo, patron] of [['CSS', /assets\/css\/site\.css\?v=[a-f0-9]+/], ['JS', /assets\/js\/site\.js\?v=[a-f0-9]+/]]) {
    const ruta = (portada.texto.match(patron) || [])[0];
    const res = ruta ? await pedir(ruta) : { status: 0 };
    resultado(res.status === 200, `${tipo} versionado responde (${ruta || 'no enlazado'})`);
  }

  // 4. Páginas legales
  for (const pagina of ['politica.html', 'aviso-legal.html', 'cookies.html']) {
    const res = await pedir(pagina);
    resultado(res.status === 200 && res.texto.includes('id="texto-legal"'), `${pagina} responde con el texto legal (${res.status})`);
  }

  // 5. Página 404 propia
  const noExiste = await pedir('esta-pagina-no-existe-' + Date.now());
  resultado(noExiste.status === 404 && noExiste.texto.includes('Página no encontrada'), `una dirección inexistente da nuestra 404 (${noExiste.status})`);

  // 6. Imágenes con el tipo correcto
  const webp = await pedir('images/2026/aula-4.webp');
  resultado(webp.status === 200 && webp.tipo.startsWith('image/webp'), `las fotos .webp llegan como image/webp (${webp.tipo || webp.status})`);
  const og = await pedir('images/compartir.jpg');
  resultado(og.status === 200 && og.tipo.startsWith('image/jpeg'), 'la imagen para compartir responde');

  // 7. Lo que no debe estar a la vista
  const ocultos = ['.despliegue-estado.json', '.htaccess'];
  if (process.env.CON_PHP !== '1') ocultos.push('voluntariado.php'); // no se sube mientras el hosting no ejecute PHP
  for (const ruta of ocultos) {
    const res = await pedir(ruta);
    resultado(res.status === 403 || res.status === 404, `${ruta} no es accesible (${res.status})`);
  }

  console.log(fallos ? `\n${fallos} comprobación(es) fallida(s).` : '\nTodo correcto.');
  process.exit(fallos ? 1 : 0);
}

principal().catch((e) => {
  console.error('No se pudo comprobar el despliegue:', e.message);
  process.exit(1);
});
