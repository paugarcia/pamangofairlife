<?php
// Recibe el formulario "Hazte voluntario" y lo envía por email a la ONG.
// Requiere que el alojamiento tenga PHP 7.4+ con mail() configurado (ver AGENTS.md: el hosting actual no ejecuta PHP).
// Antispam sin terceros: campo trampa (honeypot), tiempo mínimo de relleno y límite de envíos por IP.

const DESTINO = 'info@pamangofairlife.com'; // PENDIENTE: confirmar con la ONG
const MAX_ENVIOS_POR_HORA = 3;
const SEGUNDOS_MINIMOS = 3;
const AREAS = [
    'Odontología', 'Fisioterapia', 'Enfermería o medicina', 'Educación',
    'Construcción y mantenimiento', 'Desde España (difusión, eventos, gestión)', 'Otra',
];

header('Content-Type: application/json; charset=utf-8');

function responder(int $codigo, array $datos) {
    http_response_code($codigo);
    exit(json_encode($datos, JSON_UNESCAPED_UNICODE));
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    responder(405, ['ok' => false]);
}

// Trampa para bots: este campo está oculto y debe llegar vacío. Se responde "ok" para no dar pistas.
if (!empty($_POST['web'])) {
    responder(200, ['ok' => true]);
}

// Un bot rellena el formulario al instante; una persona tarda unos segundos.
$abierto = (int) ($_POST['t'] ?? 0) / 1000;
if ($abierto <= 0 || time() - $abierto < SEGUNDOS_MINIMOS) {
    responder(200, ['ok' => true]);
}

// Límite de envíos por IP. Se guarda solo un resumen (hash) de la IP, en la carpeta temporal del servidor,
// y se borra al pasar una hora.
$registro = sys_get_temp_dir() . '/pfl-voluntariado-' . hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . __FILE__) . '.json';
$envios = is_file($registro) ? (json_decode((string) file_get_contents($registro), true) ?: []) : [];
$envios = array_values(array_filter($envios, fn($t) => $t > time() - 3600));
if (count($envios) >= MAX_ENVIOS_POR_HORA) {
    responder(429, ['ok' => false, 'error' => 'Has enviado varias solicitudes seguidas. Espera un rato o escríbenos a ' . DESTINO . '.']);
}

$limpia = fn($v, $max) => mb_substr(trim(str_replace(["\r", "\n"], ' ', (string) ($v ?? ''))), 0, $max);
$nombre   = $limpia($_POST['nombre'] ?? '', 120);
$email    = filter_var(trim((string) ($_POST['email'] ?? '')), FILTER_VALIDATE_EMAIL);
$telefono = $limpia($_POST['telefono'] ?? '', 30);
$area     = $limpia($_POST['area'] ?? '', 80);
$mensaje  = mb_substr(trim((string) ($_POST['mensaje'] ?? '')), 0, 2000);

$errores = [];
if (mb_strlen($nombre) < 2) $errores[] = 'tu nombre';
if (!$email || strlen($email) > 160) $errores[] = 'un email válido';
if ($telefono !== '' && !preg_match('/^[0-9 +()\-]{6,30}$/', $telefono)) $errores[] = 'un teléfono válido (o déjalo en blanco)';
if (!in_array($area, AREAS, true)) $errores[] = 'en qué te gustaría ayudar';
if (empty($_POST['privacidad'])) $errores[] = 'que aceptas la política de privacidad';
if ($errores) {
    responder(422, ['ok' => false, 'error' => 'Falta indicar ' . implode(', ', $errores) . '.']);
}

$cuerpo = "Nueva solicitud de voluntariado desde la web\n\n"
        . "Nombre: $nombre\n"
        . "Email: $email\n"
        . "Teléfono: " . ($telefono ?: '-') . "\n"
        . "Área: $area\n\n"
        . "Mensaje:\n" . ($mensaje ?: '-') . "\n";

$cabeceras = [
    'From: Web Pamango Fair Life <web@pamangofairlife.com>',
    'Reply-To: ' . $email,
    'Content-Type: text/plain; charset=UTF-8',
];

$enviado = mail(DESTINO, '=?UTF-8?B?' . base64_encode("Voluntariado: $nombre") . '?=', $cuerpo, implode("\r\n", $cabeceras));

if ($enviado) {
    $envios[] = time();
    @file_put_contents($registro, json_encode($envios), LOCK_EX);
}
responder($enviado ? 200 : 500, ['ok' => $enviado]);
