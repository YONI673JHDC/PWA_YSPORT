<?php
header("Content-Type: application/json");

// CONEXIÓN A LA BD
$mysqli = new mysqli("localhost", "root", "", "johnnySport");

if ($mysqli->connect_errno) {
    echo json_encode(["success" => false, "error" => "Error al conectar"]);
    exit;
}

$producto = $_POST["producto"] ?? "";
$precio = $_POST["precio"] ?? 0;

// GUARDAR EN LA TABLA "pedidos"
$mysqli->query("INSERT INTO pedidos (producto, precio, fecha) VALUES ('$producto', '$precio', NOW())");

echo json_encode(["success" => true]);
?>
