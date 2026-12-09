<?php
// Recibe el formulario "Hazte voluntario" y lo envía por email a la ONG.
// Requiere que el alojamiento tenga PHP con mail() configurado.

const DESTINO = 'info@pamangofairlife.com'; // PENDIENTE: confirmar con la ONG

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit(json_encode(['ok' => false]));
}

// Trampa para bots: este campo está oculto y debe llegar vacío
if (!empty($_POST['web'])) {
    exit(json_encode(['ok' => true]));
}

$limpia = fn($v) => trim(str_replace(["\r", "\n"], ' ', (string)($v ?? '')));
$nombre   = $limpia($_POST['nombre'] ?? '');
$email    = filter_var($_POST['email'] ?? '', FILTER_VALIDATE_EMAIL);
$telefono = $limpia($_POST['telefono'] ?? '');
$area     = $limpia($_POST['area'] ?? '');
$mensaje  = trim((string)($_POST['mensaje'] ?? ''));

if ($nombre === '' || !$email || $area === '' || empty($_POST['privacidad'])) {
    http_response_code(422);
    exit(json_encode(['ok' => false, 'error' => 'Faltan campos obligatorios']));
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

http_response_code($enviado ? 200 : 500);
echo json_encode(['ok' => $enviado]);
