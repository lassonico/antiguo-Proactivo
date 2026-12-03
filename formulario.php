<?php

header('Content-Type: application/json; charset=utf-8');

/**
 * Devuelve la respuesta JSON y termina la ejecución.
 */
function responder($error, $campo)
{
    echo json_encode(array(
        'error' => $error,
        'campo' => $campo
    ), JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * Limpia un valor de texto para mostrarlo de forma segura en el correo.
 */
function limpiar_texto($valor)
{
    return htmlspecialchars(trim((string) $valor), ENT_QUOTES, 'UTF-8');
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    responder(true, 'post');
}

$nombre          = isset($_POST['nombre']) ? trim($_POST['nombre']) : '';
$apellido        = isset($_POST['apellido']) ? trim($_POST['apellido']) : '';
$edad            = isset($_POST['edad']) ? trim($_POST['edad']) : '';
$telefono        = isset($_POST['telefono']) ? trim($_POST['telefono']) : '';
$email           = isset($_POST['email']) ? trim($_POST['email']) : '';
$actividad       = isset($_POST['actividad']) ? trim($_POST['actividad']) : '';
$fondo           = isset($_POST['selecciona__fondo']) ? trim($_POST['selecciona__fondo']) : '';
$institucion     = isset($_POST['institucion']) ? trim($_POST['institucion']) : '';
$acepta_terminos = isset($_POST['terminos']);

// Sólo letras (con tildes y ñ) y espacios.
$patron_texto = '/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ ]+$/u';

if ($nombre === '' || !preg_match($patron_texto, $nombre)) {
    responder(true, 'nombre');
}

if ($apellido === '' || !preg_match($patron_texto, $apellido)) {
    responder(true, 'apellido');
}

if ($edad === '' || !ctype_digit($edad) || (int) $edad < 18 || (int) $edad > 100) {
    responder(true, 'edad');
}

if (!preg_match('/^\d{10}$/', $telefono)) {
    responder(true, 'telefono');
}

if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    responder(true, 'email');
}

if (!in_array($actividad, array('pensionado', 'empleado'), true)) {
    responder(true, 'actividad');
}

if ($actividad === 'pensionado' && ($fondo === '' || $fondo === 'ninguno')) {
    responder(true, 'fondo');
}

if ($actividad === 'empleado' && $institucion === '') {
    responder(true, 'institucion');
}

if (!$acepta_terminos) {
    responder(true, 'terminos');
}

// CUERPO DEL MENSAJE
$cuerpo  = 'Nombre: ' . limpiar_texto($nombre) . '<br>';
$cuerpo .= 'Apellido: ' . limpiar_texto($apellido) . '<br>';
$cuerpo .= 'Edad: ' . limpiar_texto($edad) . '<br>';
$cuerpo .= 'WhatsApp: ' . limpiar_texto($telefono) . '<br>';
$cuerpo .= 'Email: ' . limpiar_texto($email) . '<br>';
$cuerpo .= 'Actividad: ' . limpiar_texto($actividad) . '<br>';
$cuerpo .= 'Fondo: ' . limpiar_texto($fondo) . '<br>';
$cuerpo .= 'Empresa: ' . limpiar_texto($institucion) . '<br>';
$cuerpo .= 'Acepta términos: ' . ($acepta_terminos ? 'Sí' : 'No');

// DIRECCIÓN DE CORREO
$destinatario = 'proactivosolucionesfinancieras@gmail.com';
$asunto       = 'Tienes un nuevo formulario en Proactivo';

$headers  = 'MIME-Version: 1.0' . "\r\n";
$headers .= 'Content-Type: text/html; charset=UTF-8' . "\r\n";
$headers .= 'From: Proactivo Soluciones <contacto@proactivosoluciones.com>' . "\r\n";
$headers .= 'Reply-To: ' . $email . "\r\n";

if (mail($destinatario, $asunto, $cuerpo, $headers)) {
    responder(false, 'éxito');
}

responder(true, 'mail');
