-- ================================================
-- QuizMaster - Estructura de Base de Datos
-- Autor: Agustin Luciano Barreyro
-- Archivo: alb_estructura.sql
-- Descripción: Creación de tablas y relaciones para el sistema de trivia
-- ================================================

-- Crear base de datos
CREATE DATABASE IF NOT EXISTS alb_parcial_plp3
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE alb_parcial_plp3;

-- ================================================
-- TABLA: alb_categorias
-- Descripción: Almacena las categorías temáticas del quiz
-- ================================================
CREATE TABLE IF NOT EXISTS alb_categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    descripcion TEXT NOT NULL,
    icono VARCHAR(10) NOT NULL,
    dificultad ENUM('easy', 'medium', 'hard') NOT NULL DEFAULT 'medium',
    activo TINYINT(1) NOT NULL DEFAULT 1,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_activo (activo),
    INDEX idx_dificultad (dificultad)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ================================================
-- TABLA: alb_preguntas
-- Descripción: Almacena las preguntas del quiz con sus opciones
-- ================================================
CREATE TABLE IF NOT EXISTS alb_preguntas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    categoria_id INT NOT NULL,
    pregunta TEXT NOT NULL,
    opcion_a VARCHAR(255) NOT NULL,
    opcion_b VARCHAR(255) NOT NULL,
    opcion_c VARCHAR(255) NOT NULL,
    opcion_d VARCHAR(255) NOT NULL,
    respuesta_correcta ENUM('A', 'B', 'C', 'D') NOT NULL,
    nivel_dificultad TINYINT(1) NOT NULL DEFAULT 1 COMMENT '1=Fácil, 2=Medio, 3=Difícil',
    activo TINYINT(1) NOT NULL DEFAULT 1,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (categoria_id) REFERENCES alb_categorias(id) ON DELETE CASCADE,
    INDEX idx_categoria (categoria_id),
    INDEX idx_activo (activo),
    INDEX idx_dificultad (nivel_dificultad)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ================================================
-- TABLA: alb_partidas
-- Descripción: Registra las partidas jugadas y puntuaciones
-- ================================================
CREATE TABLE IF NOT EXISTS alb_partidas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_jugador VARCHAR(30) NOT NULL,
    categoria_id INT NOT NULL,
    puntuacion INT NOT NULL DEFAULT 0,
    respuestas_correctas INT NOT NULL DEFAULT 0,
    respuestas_incorrectas INT NOT NULL DEFAULT 0,
    tiempo_total INT NOT NULL DEFAULT 0 COMMENT 'Tiempo en segundos',
    fecha_jugada TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (categoria_id) REFERENCES alb_categorias(id) ON DELETE CASCADE,
    INDEX idx_categoria (categoria_id),
    INDEX idx_puntuacion (puntuacion DESC),
    INDEX idx_fecha (fecha_jugada DESC),
    INDEX idx_jugador (nombre_jugador)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ================================================
-- VISTAS (OPCIONAL - Para consultas optimizadas)
-- ================================================

-- Vista: Ranking global
CREATE OR REPLACE VIEW alb_ranking_global AS
SELECT 
    p.id,
    p.nombre_jugador,
    p.puntuacion,
    p.respuestas_correctas,
    p.respuestas_incorrectas,
    p.tiempo_total,
    p.fecha_jugada,
    c.nombre AS categoria_nombre,
    c.icono AS categoria_icono
FROM alb_partidas p
INNER JOIN alb_categorias c ON p.categoria_id = c.id
ORDER BY p.puntuacion DESC, p.tiempo_total ASC;

-- Vista: Estadísticas por categoría
CREATE OR REPLACE VIEW alb_estadisticas_categorias AS
SELECT 
    c.id,
    c.nombre,
    c.icono,
    COUNT(DISTINCT p.id) AS total_partidas,
    COUNT(DISTINCT pr.id) AS total_preguntas,
    AVG(p.puntuacion) AS puntuacion_promedio,
    MAX(p.puntuacion) AS puntuacion_maxima
FROM alb_categorias c
LEFT JOIN alb_partidas p ON c.id = p.categoria_id
LEFT JOIN alb_preguntas pr ON c.id = pr.categoria_id
GROUP BY c.id, c.nombre, c.icono;

-- ================================================
-- ÍNDICES ADICIONALES PARA OPTIMIZACIÓN
-- ================================================

-- Índice compuesto para consultas de ranking por categoría
CREATE INDEX idx_ranking_categoria ON alb_partidas(categoria_id, puntuacion DESC, tiempo_total ASC);

-- Índice para búsqueda de mejores puntajes por jugador
CREATE INDEX idx_jugador_puntuacion ON alb_partidas(nombre_jugador, puntuacion DESC);

-- ================================================
-- TRIGGERS (OPCIONAL - Para mantener integridad)
-- ================================================

DELIMITER $$

-- Trigger: Validar puntuación antes de insertar
CREATE TRIGGER alb_validar_partida_before_insert
BEFORE INSERT ON alb_partidas
FOR EACH ROW
BEGIN
    -- Validar que las respuestas sumen correctamente
    IF (NEW.respuestas_correctas + NEW.respuestas_incorrectas) <= 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'El total de respuestas debe ser mayor a 0';
    END IF;
    
    -- Validar que la puntuación sea positiva
    IF NEW.puntuacion < 0 THEN
        SET NEW.puntuacion = 0;
    END IF;
    
    -- Validar que el tiempo sea positivo
    IF NEW.tiempo_total < 0 THEN
        SET NEW.tiempo_total = 0;
    END IF;
END$$

DELIMITER ;

-- ================================================
-- COMENTARIOS DE DOCUMENTACIÓN
-- ================================================

ALTER TABLE alb_categorias 
    COMMENT = 'Tabla de categorías temáticas para el sistema de trivia';

ALTER TABLE alb_preguntas 
    COMMENT = 'Tabla de preguntas con múltiples opciones de respuesta';

ALTER TABLE alb_partidas 
    COMMENT = 'Registro histórico de partidas jugadas y puntuaciones';

-- ================================================
-- FIN DE ESTRUCTURA
-- ================================================