<?php
/**
 * QuizMaster - Conexión a Base de Datos
 * Autor: Agustin Luciano Barreyro
 * Archivo: alb_conexion.php
 * 
 * FUNCIONALIDAD:
 * - Establece conexión segura con MySQL usando MySQLi
 * - Configuración de charset UTF-8 para caracteres especiales
 * - Manejo de errores de conexión
 * - Prepared statements para prevenir SQL Injection
 */

// Configuración de la base de datos
define('ALB_DB_HOST', 'localhost');
define('ALB_DB_USER', 'root');
define('ALB_DB_PASS', '');
define('ALB_DB_NAME', 'alb_parcial_plp3');

// Crear conexión
$alb_conexion = new mysqli(ALB_DB_HOST, ALB_DB_USER, ALB_DB_PASS, ALB_DB_NAME);

// Verificar conexión
if ($alb_conexion->connect_error) {
    die(json_encode([
        'success' => false,
        'message' => 'Error de conexión a la base de datos: ' . $alb_conexion->connect_error
    ]));
}

// Establecer charset UTF-8
$alb_conexion->set_charset("utf8mb4");

/**
 * Función para cerrar la conexión de forma segura
 */
function alb_cerrar_conexion() {
    global $alb_conexion;
    if ($alb_conexion) {
        $alb_conexion->close();
    }
}

/**
 * Función para ejecutar consultas preparadas de forma segura
 * @param string $query - Consulta SQL con placeholders
 * @param string $types - Tipos de datos (s=string, i=integer, d=double)
 * @param array $params - Parámetros a vincular
 * @return mysqli_result|bool
 */
function alb_ejecutar_consulta($query, $types = '', $params = []) {
    global $alb_conexion;
    
    $stmt = $alb_conexion->prepare($query);
    
    if (!$stmt) {
        error_log("Error preparando consulta: " . $alb_conexion->error);
        return false;
    }
    
    if (!empty($types) && !empty($params)) {
        $stmt->bind_param($types, ...$params);
    }
    
    $stmt->execute();
    
    $result = $stmt->get_result();
    $stmt->close();
    
    return $result;
}

// Registrar que la conexión fue exitosa (opcional, para debugging)
error_log("QuizMaster: Conexión a BD establecida correctamente");
?>