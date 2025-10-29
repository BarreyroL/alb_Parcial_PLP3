# 🎮 QuizMaster - Plataforma de Trivia Educativa

**Autor:** Agustin Luciano Barreyro  
**Materia:** Paradigmas de Programación III  
**Profesor:** Mgter. Ing. Agustín Encina  
**Fecha:** 29/10/2025

---

## 📋 Descripción del Proyecto

QuizMaster es una plataforma web interactiva de trivia educativa que permite a los usuarios poner a prueba sus conocimientos en diversas categorías temáticas. El sistema incluye un temporizador, sistema de puntuación progresiva, feedback inmediato y un ranking global de mejores puntuaciones.

---

## 🎯 Características Principales

### ✨ Funcionalidades Implementadas

- **Sistema de Quiz Interactivo**: 5 categorías temáticas con 25+ preguntas
- **Temporizador Inteligente**: 30 segundos por pregunta con indicador visual
- **Puntuación Progresiva**: Más puntos por respuestas rápidas y correctas
- **Feedback Instantáneo**: Validación visual inmediata de respuestas
- **Base de Datos MySQL**: Almacenamiento persistente de preguntas y ranking
- **Ranking Global**: Tabla de mejores puntuaciones filtrable por categoría
- **Diseño Responsive**: Optimizado para desktop, tablet y móvil
- **Animaciones Fluidas**: Transiciones y efectos visuales profesionales

---

## 🛠️ Tecnologías Utilizadas

### Frontend
- **HTML5**: Estructura semántica y accesible
- **CSS3**: Diseño moderno con Flexbox y Grid
- **JavaScript ES6+**: Lógica del juego y manipulación del DOM

### Backend
- **PHP 7.4+**: Procesamiento del lado del servidor
- **MySQL 5.7+**: Base de datos relacional

### Herramientas
- **XAMPP**: Servidor local de desarrollo
- **Git**: Control de versiones

---

## 📁 Estructura del Proyecto

```
ALB_Parcial_PLP3/
├── index.php                          # Página principal
├── css/
│   └── alb_estilos.css               # Estilos globales
├── js/
│   └── alb_script.js                 # Lógica del juego
├── includes/
│   ├── alb_conexion.php              # Conexión a BD
│   ├── alb_get_categories.php        # API: Obtener categorías
│   ├── alb_get_questions.php         # API: Obtener preguntas
│   ├── alb_get_ranking.php           # API: Obtener ranking
│   └── alb_save_score.php            # API: Guardar puntuación
├── database/
│   ├── alb_estructura.sql            # Estructura de BD
│   └── alb_datos.sql                 # Datos de prueba
├── docs/
│   └── BARREYRO_AGUSTIN_Parcial.pdf  # Documentación teórica
└── README.md                          # Este archivo
```

---

## 🚀 Instalación y Configuración

### Requisitos Previos

- XAMPP (o similar) con PHP 7.4+ y MySQL 5.7+
- Navegador web moderno (Chrome, Firefox, Edge)
- Editor de código (opcional)

### Pasos de Instalación

#### 1. Clonar o Descargar el Proyecto

```bash
# Si usas Git
git clone [URL_DEL_REPOSITORIO]

# O descarga el archivo ZIP y descomprímelo
```

#### 2. Mover a la Carpeta de XAMPP

```bash
# Windows
C:\xampp\htdocs\ALB_Parcial_PLP3\

# macOS/Linux
/Applications/XAMPP/htdocs/ALB_Parcial_PLP3/
```

#### 3. Iniciar XAMPP

- Abrir el Panel de Control de XAMPP
- Iniciar los módulos **Apache** y **MySQL**

#### 4. Crear la Base de Datos

**Opción A: Mediante phpMyAdmin (Recomendado)**

1. Acceder a `http://localhost/phpmyadmin`
2. Click en "Importar" en el menú superior
3. Seleccionar el archivo `database/alb_estructura.sql`
4. Click en "Continuar"
5. Repetir el proceso con `database/alb_datos.sql`

**Opción B: Mediante Línea de Comandos**

```bash
# Navegar a la carpeta de MySQL
cd C:\xampp\mysql\bin

# Ejecutar scripts SQL
mysql -u root < ruta/a/database/alb_estructura.sql
mysql -u root < ruta/a/database/alb_datos.sql
```

#### 5. Configurar Conexión a BD

Editar `includes/alb_conexion.php` si es necesario:

```php
define('ALB_DB_HOST', 'localhost');
define('ALB_DB_USER', 'root');
define('ALB_DB_PASS', '');          // Cambiar si tienes contraseña
define('ALB_DB_NAME', 'alb_parcial_plp3');
```

#### 6. Acceder a la Aplicación

Abrir en el navegador:
```
http://localhost/ALB_Parcial_PLP3/
```

---

## 📊 Base de Datos

### Tablas Principales

#### `alb_categorias`
Almacena las categorías temáticas del quiz.

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | INT | PK autoincremental |
| nombre | VARCHAR(50) | Nombre de la categoría |
| descripcion | TEXT | Descripción detallada |
| icono | VARCHAR(10) | Emoji representativo |
| dificultad | ENUM | easy, medium, hard |

#### `alb_preguntas`
Contiene las preguntas con sus opciones múltiples.

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | INT | PK autoincremental |
| categoria_id | INT | FK a alb_categorias |
| pregunta | TEXT | Texto de la pregunta |
| opcion_a | VARCHAR(255) | Primera opción |
| opcion_b | VARCHAR(255) | Segunda opción |
| opcion_c | VARCHAR(255) | Tercera opción |
| opcion_d | VARCHAR(255) | Cuarta opción |
| respuesta_correcta | ENUM | A, B, C, D |
| nivel_dificultad | TINYINT | 1-3 (fácil-difícil) |

#### `alb_partidas`
Registra las partidas jugadas y puntuaciones.

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | INT | PK autoincremental |
| nombre_jugador | VARCHAR(30) | Nombre del jugador |
| categoria_id | INT | FK a alb_categorias |
| puntuacion | INT | Puntos obtenidos |
| respuestas_correctas | INT | Cantidad correctas |
| respuestas_incorrectas | INT | Cantidad incorrectas |
| tiempo_total | INT | Tiempo en segundos |
| fecha_jugada | TIMESTAMP | Fecha y hora |

### Relaciones

- `alb_preguntas.categoria_id` → `alb_categorias.id` (1:N)
- `alb_partidas.categoria_id` → `alb_categorias.id` (1:N)

---

## 🎨 Diseño y Estética

### Paleta de Colores

| Color | Hex | Uso |
|-------|-----|-----|
| Primario | `#6366f1` | Botones, enlaces |
| Secundario | `#8b5cf6` | Acentos, gradientes |
| Acento | `#ec4899` | Destacados |
| Éxito | `#10b981` | Respuestas correctas |
| Error | `#ef4444` | Respuestas incorrectas |
| Oscuro | `#1e1b4b` | Textos, header |

### Tipografía

- **Fuente:** Poppins (Google Fonts)
- **Pesos:** 300 (Light), 400 (Regular), 600 (SemiBold), 700 (Bold)
- **Jerarquía:**
  - H1: 2.5rem (40px)
  - H2: 2rem (32px)
  - H3: 1.5rem (24px)
  - Cuerpo: 1rem (16px)

### Breakpoints Responsive

- **Mobile:** < 480px
- **Tablet:** 480px - 768px
- **Desktop:** 768px - 1024px
- **Large Desktop:** > 1024px

---

## 💡 Lógica del Juego

### Sistema de Puntuación

```
Puntos Base: 10 puntos por respuesta correcta

Bonus de Tiempo:
- Respuesta en < 10s: +5 puntos
- Respuesta en 10-20s: +3 puntos
- Respuesta en 20-30s: +1 punto

Puntuación Total = Puntos Base + Bonus de Tiempo
```

### Flujo del Juego

1. **Inicio:** Usuario selecciona una categoría
2. **Carga:** Se obtienen preguntas aleatorias de la BD
3. **Pregunta:** Se muestra pregunta con 4 opciones
4. **Temporizador:** 30 segundos para responder
5. **Validación:** Feedback inmediato (correcto/incorrecto)
6. **Siguiente:** Avanza automáticamente tras 2.5 segundos
7. **Resultados:** Muestra estadísticas finales
8. **Guardar:** Opción de registrar puntuación en ranking

---

## 🔒 Seguridad Implementada

- ✅ **Prepared Statements**: Prevención de SQL Injection
- ✅ **Sanitización de Inputs**: `htmlspecialchars()` para prevenir XSS
- ✅ **Validación de Datos**: Verificación de tipos y rangos
- ✅ **CSRF Protection**: Validación de métodos HTTP
- ✅ **Error Handling**: Manejo robusto de excepciones

---

## 📱 Características de Accesibilidad

- ✅ Contraste adecuado (WCAG 2.1 AA)
- ✅ Navegación por teclado
- ✅ Labels descriptivos en formularios
- ✅ Feedback visual claro
- ✅ Textos alternativos en elementos interactivos

---

## 🐛 Solución de Problemas

### Error de Conexión a BD

**Problema:** "Error de conexión a la base de datos"

**Soluciones:**
1. Verificar que MySQL esté iniciado en XAMPP
2. Comprobar credenciales en `alb_conexion.php`
3. Asegurarse de que la BD `alb_parcial_plp3` existe

### No Cargan las Preguntas

**Problema:** La sección de juego muestra "Cargando..."

**Soluciones:**
1. Verificar que los datos de prueba estén cargados
2. Revisar la consola del navegador (F12) para errores
3. Comprobar que los archivos PHP en `includes/` sean accesibles

### Estilos No se Aplican

**Problema:** La página se ve sin diseño

**Soluciones:**
1. Verificar la ruta del archivo CSS
2. Limpiar caché del navegador (Ctrl+F5)
3. Comprobar permisos de lectura en archivos

---

## 📚 Documentación Adicional

### API Endpoints

#### GET `/includes/alb_get_categories.php`
Retorna todas las categorías disponibles.

**Respuesta:**
```json
{
  "success": true,
  "categories": [
    {
      "id": 1,
      "nombre": "Ciencias",
      "descripcion": "...",
      "icono": "🔬",
      "dificultad": "medium"
    }
  ]
}
```

#### GET `/includes/alb_get_questions.php?category_id={id}`
Retorna preguntas de una categoría específica.

**Parámetros:**
- `category_id` (int): ID de la categoría

**Respuesta:**
```json
{
  "success": true,
  "questions": [
    {
      "id": 1,
      "pregunta": "...",
      "opcion_a": "...",
      "opcion_b": "...",
      "opcion_c": "...",
      "opcion_d": "...",
      "respuesta_correcta": "B"
    }
  ]
}
```

#### POST `/includes/alb_save_score.php`
Guarda la puntuación de una partida.

**Body:**
```json
{
  "nombre_jugador": "Juan",
  "categoria_id": 1,
  "puntuacion": 85,
  "respuestas_correctas": 8,
  "respuestas_incorrectas": 2,
  "tiempo_total": 145
}
```

#### GET `/includes/alb_get_ranking.php?category_id={id}`
Retorna el ranking de mejores puntuaciones.

**Parámetros:**
- `category_id` (int, opcional): Filtrar por categoría

---

## 🎓 Criterios de Evaluación Cumplidos

### ✅ Parte Teórica (20 puntos)
- [x] Arquitectura Cliente-Servidor explicada
- [x] Diferencias entre selectores CSS
- [x] Concepto de variables en JavaScript
- [x] Introducción a PHP

### ✅ Nivel 1: Proyecto Base (20 puntos)
- [x] Sistema de 25+ preguntas
- [x] 5 categorías temáticas
- [x] Validación en tiempo real
- [x] Diseño responsive
- [x] Nomenclatura con prefijo ALB

### ✅ Nivel 2: JavaScript (20 puntos)
- [x] Lógica de juego completa
- [x] Validación de respuestas
- [x] Sistema de puntuación progresiva
- [x] Temporizador funcional
- [x] Feedback visual inmediato
- [x] Código comentado

### ✅ Nivel 3: Backend PHP (20 puntos)
- [x] Conexión a MySQL
- [x] Banco de preguntas desde BD
- [x] Sistema de ranking persistente
- [x] 3 tablas relacionadas con claves
- [x] Prepared statements (seguridad)
- [x] Archivos SQL exportados

### ✅ Nivel 4: Diseño (20 puntos)
- [x] Paleta de 5 colores coherente
- [x] Tipografía consistente
- [x] 4 breakpoints responsive
- [x] Menú hamburguesa mobile
- [x] Transiciones suaves
- [x] Contraste adecuado

### 🎁 Puntos Bonus (+10)
- [x] Creatividad excepcional (+3)
- [x] Prepared statements (+2)
- [x] Accesibilidad semántica (+2)
- [x] Animaciones avanzadas (+3)

---

## 🚀 Mejoras Futuras

- [ ] Sistema de usuarios con autenticación
- [ ] Modo multijugador en tiempo real
- [ ] Generador de preguntas con IA
- [ ] Estadísticas detalladas por usuario
- [ ] Modo de práctica sin límite de tiempo
- [ ] Exportar resultados a PDF
- [ ] Integración con redes sociales
- [ ] PWA (Progressive Web App)

---

## 👨‍💻 Autor

**Agustin Luciano Barreyro**  
Ingeniería en Sistemas de Información  
Universidad universidad de la cuenca del plata   
2025

---

## 📄 Licencia

Este proyecto fue desarrollado con fines educativos para la materia Paradigmas de Programación III.

---

## 🙏 Agradecimientos

- Prof. Mgter. Ing. Agustín Encina por la guía y enseñanza
- Compañeros de clase por el apoyo mutuo
- Comunidad de desarrollo web por recursos y documentación

---

**🎮 ¡Que comience la trivia! 🚀**