<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *'); // SOLO PARA DESARROLLO en LOCALHOST

// 1. Establecer la conexión con la base de datos (MySQLi o PDO)
$servername = "localhost";
$username = "root"; // Usuario por defecto de XAMPP
$password = "";     // Contraseña por defecto de XAMPP
$dbname = "senderismo_db"; // ¡Usa el nombre de tu BD!

// Crear conexión
$conn = new mysqli($servername, $username, $password, $dbname);

// Verificar conexión
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => "Error de conexión: " . $conn->connect_error]);
    exit();
}

// 2. Recibir y decodificar los datos JSON enviados desde JavaScript
$json_data = file_get_contents('php://input');
$data = json_decode($json_data, true);

// Verificar si se recibieron los datos correctamente
if (!$data || !isset($data['items']) || !is_array($data['items'])) {
    echo json_encode(['success' => false, 'message' => 'No se recibieron datos de reserva válidos.']);
    $conn->close();
    exit();
}

$reservas_guardadas = 0;
$error = false;
$mensaje_error = '';

// 3. Preparar la sentencia SQL para insertar los datos
$stmt = $conn->prepare("INSERT INTO reservas (id_tour, nombre_tour, cantidad, precio_total, fecha_tour) VALUES (?, ?, ?, ?, ?)");

// Verificar si la preparación de la sentencia fue exitosa
if ($stmt === false) {
    echo json_encode(['success' => false, 'message' => "Error al preparar la consulta: " . $conn->error]);
    $conn->close();
    exit();
}

// 4. Recorrer los ítems del carrito e insertar cada uno
foreach ($data['items'] as $item) {
    // Validar y sanear los datos (¡IMPORTANTE para la seguridad!)
    $id_tour = $item['id'];
    $nombre_tour = $item['nombre'];
    $cantidad = $item['cantidad'];
    $precio_total = $item['precio_total'];
    $fecha_tour = $item['fecha_tour'];

    // Vincular parámetros y ejecutar
    // 'isids' significa: entero, string, entero, decimal (string), string
    // Ajusta si usaste otro tipo para precio_total (ej. 'iisis')
    if ($stmt->bind_param("isids", $id_tour, $nombre_tour, $cantidad, $precio_total, $fecha_tour)) {
        if ($stmt->execute()) {
            $reservas_guardadas++;
        } else {
            $error = true;
            $mensaje_error .= "Error al guardar el tour '{$nombre_tour}': " . $stmt->error . " | ";
        }
    } else {
        $error = true;
        $mensaje_error .= "Error al vincular parámetros para '{$nombre_tour}'. | ";
    }
}

// 5. Cerrar la sentencia y la conexión
$stmt->close();
$conn->close();

// 6. Enviar la respuesta a JavaScript
if ($reservas_guardadas > 0 && !$error) {
    echo json_encode(['success' => true, 'message' => "Se guardaron {$reservas_guardadas} reserva(s) correctamente."]);
} else if ($error) {
    // En caso de errores parciales o totales
    echo json_encode(['success' => false, 'message' => "Se guardaron {$reservas_guardadas} reserva(s), pero hubo errores: {$mensaje_error}"]);
} else {
    // Si no se guardó nada (aunque ya se validó antes)
    echo json_encode(['success' => false, 'message' => 'El carrito estaba vacío o no se pudo guardar ninguna reserva.']);
}
?>