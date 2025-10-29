-- ================================================
-- QuizMaster - Datos de Prueba
-- Autor: Agustin Luciano Barreyro
-- Archivo: alb_datos.sql
-- Descripción: Inserción de datos de prueba para el sistema
-- ================================================

USE alb_parcial_plp3;

-- ================================================
-- INSERTAR CATEGORÍAS (5 categorías)
-- ================================================
INSERT INTO alb_categorias (nombre, descripcion, icono, dificultad) VALUES
('Ciencias', 'Preguntas sobre biología, química, física y astronomía', '🔬', 'medium'),
('Historia', 'Eventos históricos, personajes y fechas importantes', '📜', 'hard'),
('Geografía', 'Países, capitales, continentes y datos geográficos', '🌍', 'easy'),
('Tecnología', 'Informática, programación, gadgets y avances tecnológicos', '💻', 'medium'),
('Entretenimiento', 'Cine, música, series, deportes y cultura pop', '🎬', 'easy');

-- ================================================
-- INSERTAR PREGUNTAS - CIENCIAS (5 preguntas)
-- ================================================
INSERT INTO alb_preguntas (categoria_id, pregunta, opcion_a, opcion_b, opcion_c, opcion_d, respuesta_correcta, nivel_dificultad) VALUES
(1, '¿Cuál es el planeta más grande del sistema solar?', 'Marte', 'Júpiter', 'Saturno', 'Neptuno', 'B', 1),
(1, '¿Qué elemento químico tiene el símbolo "Au"?', 'Plata', 'Oro', 'Aluminio', 'Argón', 'B', 2),
(1, '¿Cuántos huesos tiene el cuerpo humano adulto?', '206', '185', '256', '312', 'A', 2),
(1, '¿Cuál es la velocidad de la luz en el vacío?', '300,000 km/s', '150,000 km/s', '450,000 km/s', '200,000 km/s', 'A', 2),
(1, '¿Qué científico propuso la teoría de la relatividad?', 'Isaac Newton', 'Nikola Tesla', 'Albert Einstein', 'Stephen Hawking', 'C', 1);

-- ================================================
-- INSERTAR PREGUNTAS - HISTORIA (5 preguntas)
-- ================================================
INSERT INTO alb_preguntas (categoria_id, pregunta, opcion_a, opcion_b, opcion_c, opcion_d, respuesta_correcta, nivel_dificultad) VALUES
(2, '¿En qué año comenzó la Segunda Guerra Mundial?', '1935', '1939', '1941', '1945', 'B', 2),
(2, '¿Quién fue el primer presidente de Argentina?', 'Bernardino Rivadavia', 'Juan Manuel de Rosas', 'Domingo Faustino Sarmiento', 'Bartolomé Mitre', 'A', 3),
(2, '¿En qué año llegó Cristóbal Colón a América?', '1490', '1492', '1500', '1502', 'B', 1),
(2, '¿Cuál fue la civilización que construyó Machu Picchu?', 'Aztecas', 'Mayas', 'Incas', 'Olmecas', 'C', 2),
(2, '¿En qué año cayó el Muro de Berlín?', '1985', '1987', '1989', '1991', 'C', 2);

-- ================================================
-- INSERTAR PREGUNTAS - GEOGRAFÍA (5 preguntas)
-- ================================================
INSERT INTO alb_preguntas (categoria_id, pregunta, opcion_a, opcion_b, opcion_c, opcion_d, respuesta_correcta, nivel_dificultad) VALUES
(3, '¿Cuál es la capital de Argentina?', 'Córdoba', 'Rosario', 'Buenos Aires', 'Mendoza', 'C', 1),
(3, '¿Cuál es el río más largo del mundo?', 'Nilo', 'Amazonas', 'Yangtsé', 'Misisipi', 'B', 2),
(3, '¿En qué continente se encuentra Egipto?', 'Asia', 'Europa', 'África', 'Oceanía', 'C', 1),
(3, '¿Cuál es el océano más grande del planeta?', 'Atlántico', 'Índico', 'Ártico', 'Pacífico', 'D', 1),
(3, '¿Cuál es la montaña más alta del mundo?', 'K2', 'Monte Everest', 'Kilimanjaro', 'Aconcagua', 'B', 1);

-- ================================================
-- INSERTAR PREGUNTAS - TECNOLOGÍA (5 preguntas)
-- ================================================
INSERT INTO alb_preguntas (categoria_id, pregunta, opcion_a, opcion_b, opcion_c, opcion_d, respuesta_correcta, nivel_dificultad) VALUES
(4, '¿Qué significa "HTML"?', 'High Text Markup Language', 'HyperText Markup Language', 'Home Tool Markup Language', 'Hyperlinks and Text Markup Language', 'B', 2),
(4, '¿Quién fundó Microsoft?', 'Steve Jobs', 'Mark Zuckerberg', 'Bill Gates', 'Elon Musk', 'C', 1),
(4, '¿Qué lenguaje de programación se utiliza principalmente para desarrollo web del lado del cliente?', 'Python', 'Java', 'JavaScript', 'C++', 'C', 2),
(4, '¿En qué año se fundó Google?', '1995', '1998', '2000', '2002', 'B', 2),
(4, '¿Qué significa "CPU"?', 'Central Processing Unit', 'Computer Personal Unit', 'Central Program Utility', 'Core Processing Utility', 'A', 1);

-- ================================================
-- INSERTAR PREGUNTAS - ENTRETENIMIENTO (5 preguntas)
-- ================================================
INSERT INTO alb_preguntas (categoria_id, pregunta, opcion_a, opcion_b, opcion_c, opcion_d, respuesta_correcta, nivel_dificultad) VALUES
(5, '¿Quién dirigió la película "Titanic"?', 'Steven Spielberg', 'James Cameron', 'Christopher Nolan', 'Ridley Scott', 'B', 2),
(5, '¿Cuántos jugadores tiene un equipo de fútbol en el campo?', '9', '10', '11', '12', 'C', 1),
(5, '¿Qué banda británica compuso "Bohemian Rhapsody"?', 'The Beatles', 'Led Zeppelin', 'Queen', 'Pink Floyd', 'C', 1),
(5, '¿En qué año se estrenó la primera película de Harry Potter?', '1999', '2001', '2003', '2005', 'B', 2),
(5, '¿Cuál es el deporte más popular del mundo?', 'Baloncesto', 'Tenis', 'Fútbol', 'Béisbol', 'C', 1);

-- ================================================
-- INSERTAR PARTIDAS DE EJEMPLO (15 registros)
-- ================================================
INSERT INTO alb_partidas (nombre_jugador, categoria_id, puntuacion, respuestas_correctas, respuestas_incorrectas, tiempo_total, fecha_jugada) VALUES
('Juan Pérez', 1, 85, 8, 2, 145, NOW() - INTERVAL 5 DAY),
('María González', 2, 92, 9, 1, 120, NOW() - INTERVAL 4 DAY),
('Carlos Rodríguez', 3, 78, 7, 3, 165, NOW() - INTERVAL 3 DAY),
('Ana Martínez', 4, 95, 10, 0, 110, NOW() - INTERVAL 3 DAY),
('Luis López', 5, 88, 8, 2, 138, NOW() - INTERVAL 2 DAY),
('Laura Sánchez', 1, 72, 6, 4, 180, NOW() - INTERVAL 2 DAY),
('Pedro Fernández', 2, 65, 5, 5, 195, NOW() - INTERVAL 1 DAY),
('Sofía Ramírez', 3, 90, 9, 1, 125, NOW() - INTERVAL 1 DAY),
('Diego Torres', 4, 82, 8, 2, 148, NOW() - INTERVAL 1 DAY),
('Valentina Cruz', 5, 96, 10, 0, 105, NOW()),
('Mateo Silva', 1, 75, 7, 3, 172, NOW()),
('Camila Morales', 2, 80, 8, 2, 155, NOW()),
('Lucas Herrera', 3, 68, 6, 4, 188, NOW()),
('Emma Ruiz', 4, 93, 9, 1, 118, NOW()),
('Thiago Mendoza', 5, 87, 8, 2, 142, NOW());

-- ================================================
-- CONSULTAS DE VERIFICACIÓN
-- ================================================

-- Verificar categorías insertadas
SELECT 'Categorías:', COUNT(*) as total FROM alb_categorias;

-- Verificar preguntas por categoría
SELECT 
    c.nombre as categoria,
    COUNT(p.id) as total_preguntas
FROM alb_categorias c
LEFT JOIN alb_preguntas p ON c.id = p.categoria_id
GROUP BY c.id, c.nombre;

-- Verificar partidas registradas
SELECT 'Partidas jugadas:', COUNT(*) as total FROM alb_partidas;

-- Top 5 mejores puntuaciones
SELECT 
    nombre_jugador,
    puntuacion,
    c.nombre as categoria
FROM alb_partidas p
JOIN alb_categorias c ON p.categoria_id = c.id
ORDER BY puntuacion DESC
LIMIT 5;

-- ================================================
-- FIN DE DATOS DE PRUEBA
-- ================================================