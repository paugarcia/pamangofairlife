<?php
// Genera las imágenes derivadas de la web con GD (PHP 7.4 de Laragon, que trae soporte WebP):
//   - una versión .webp de cada .jpg de images/2026 (la web las sirve con <picture> y el .jpg de respaldo),
//   - aula-4-720.jpg/.webp para la portada en móvil,
//   - images/compartir.jpg (1200×630) para WhatsApp y redes (Open Graph),
//   - favicon.ico, apple-touch-icon.png e images/iconos/icono-192.png y -512.png para el manifest.
// Uso, desde la raíz del repositorio:
//   C:/laragon/bin/php/7.4.11/php.exe scripts/generar-imagenes.php
// Se puede volver a ejecutar: sobrescribe los derivados.

if (!function_exists('imagewebp')) {
    fwrite(STDERR, "Este PHP no tiene GD con WebP.\n");
    exit(1);
}

$raiz = dirname(__DIR__);
chdir($raiz);
const CALIDAD_WEBP = 74;
const CALIDAD_JPG = 74;

function cargar(string $f) {
    $im = imagecreatefromstring(file_get_contents($f));
    if (!$im) throw new RuntimeException("No se puede leer $f");
    return $im;
}

function redimensionar($im, int $ancho, int $alto, bool $transparente = false) {
    $nuevo = imagecreatetruecolor($ancho, $alto);
    if ($transparente) {
        imagealphablending($nuevo, false);
        imagesavealpha($nuevo, true);
        imagefill($nuevo, 0, 0, imagecolorallocatealpha($nuevo, 0, 0, 0, 127));
    }
    imagecopyresampled($nuevo, $im, 0, 0, 0, 0, $ancho, $alto, imagesx($im), imagesy($im));
    return $nuevo;
}

// 1. Versión reducida de la foto de portada para móvil
$aula4 = cargar('images/2026/aula-4.jpg');
$alto720 = (int) round(720 * imagesy($aula4) / imagesx($aula4));
imagejpeg(redimensionar($aula4, 720, $alto720), 'images/2026/aula-4-720.jpg', CALIDAD_JPG);

// 2. WebP de todas las fotos
$ahorro = 0;
foreach (glob('images/2026/*.jpg') as $jpg) {
    $webp = preg_replace('/\.jpg$/', '.webp', $jpg);
    $im = cargar($jpg);
    imagewebp($im, $webp, CALIDAD_WEBP);
    clearstatcache();
    $ahorro += filesize($jpg) - filesize($webp);
    printf("%-48s %4d KB → %4d KB\n", $webp, filesize($jpg) / 1024, filesize($webp) / 1024);
}
printf("WebP: %d KB menos en total\n", $ahorro / 1024);

// 3. Imagen para compartir (1200×630): logo sobre el fondo cálido de «Quiénes somos» y la escuela en obra.
//    Foto sin personas a propósito (el permiso para fotos de menores está pendiente).
$ancho = 1200; $alto = 630; $panel = 480; $franja = 14;
$og = imagecreatetruecolor($ancho, $alto);
imagealphablending($og, true);
$hex = fn($h) => imagecolorallocate($og, hexdec(substr($h, 1, 2)), hexdec(substr($h, 3, 2)), hexdec(substr($h, 5, 2)));
imagefilledrectangle($og, 0, 0, $panel - 1, $alto - 1, $hex('#FFF6E2'));
$foto = cargar('images/2026/obra-tejado.jpg');
$fw = imagesx($foto); $fh = imagesy($foto);
$destW = $ancho - $panel; $destH = $alto - $franja;
$recorteW = (int) round($fh * $destW / $destH);
if ($recorteW > $fw) { $recorteW = $fw; }
$recorteH = (int) round($recorteW * $destH / $destW);
imagecopyresampled($og, $foto, $panel, 0, (int)(($fw - $recorteW) / 2), (int)(($fh - $recorteH) / 2), $destW, $destH, $recorteW, $recorteH);
imagefilledrectangle($og, $panel, $alto - $franja, $ancho - 1, $alto - 1, $hex('#2FBF9E'));
imagefilledrectangle($og, $panel - 10, 0, $panel - 1, $alto - 1, $hex('#E8701A'));
$logo = cargar('images/logo.png');
$lw = 360; $lh = (int) round($lw * imagesy($logo) / imagesx($logo));
imagecopyresampled($og, $logo, (int)(($panel - 10 - $lw) / 2), (int)(($alto - $lh) / 2), 0, 0, $lw, $lh, imagesx($logo), imagesy($logo));
imagejpeg($og, 'images/compartir.jpg', 82);
echo "images/compartir.jpg 1200×630\n";

// 4. Iconos: el logo centrado en un cuadrado
function icono($logo, int $lado, float $margen, bool $fondoBlanco) {
    $im = imagecreatetruecolor($lado, $lado);
    imagealphablending($im, false);
    imagesavealpha($im, true);
    $fondo = $fondoBlanco ? imagecolorallocatealpha($im, 255, 255, 255, 0) : imagecolorallocatealpha($im, 0, 0, 0, 127);
    imagefill($im, 0, 0, $fondo);
    imagealphablending($im, true);
    $util = $lado * (1 - 2 * $margen);
    $escala = $util / max(imagesx($logo), imagesy($logo));
    $w = (int) round(imagesx($logo) * $escala); $h = (int) round(imagesy($logo) * $escala);
    imagecopyresampled($im, $logo, (int)(($lado - $w) / 2), (int)(($lado - $h) / 2), 0, 0, $w, $h, imagesx($logo), imagesy($logo));
    return $im;
}
@mkdir('images/iconos');
imagepng(icono($logo, 180, 0.08, true), 'apple-touch-icon.png', 9);
imagepng(icono($logo, 192, 0.08, true), 'images/iconos/icono-192.png', 9);
imagepng(icono($logo, 512, 0.08, true), 'images/iconos/icono-512.png', 9);

// favicon.ico con PNG dentro (16, 32 y 48 px), formato que aceptan todos los navegadores actuales
$tamanos = [16, 32, 48];
$pngs = [];
foreach ($tamanos as $t) {
    ob_start();
    imagepng(icono($logo, $t, 0.02, false), null, 9);
    $pngs[] = ob_get_clean();
}
$ico = pack('vvv', 0, 1, count($pngs));
$offset = 6 + 16 * count($pngs);
foreach ($pngs as $i => $png) {
    $ico .= pack('CCCCvvVV', $tamanos[$i], $tamanos[$i], 0, 0, 1, 32, strlen($png), $offset);
    $offset += strlen($png);
}
file_put_contents('favicon.ico', $ico . implode('', $pngs));
echo "favicon.ico, apple-touch-icon.png, images/iconos/icono-192.png e icono-512.png\n";
