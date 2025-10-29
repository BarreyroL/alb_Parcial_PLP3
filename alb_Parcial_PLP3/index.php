<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="QuizMaster - Plataforma de trivia educativa interactiva">
    <meta name="author" content="Agustin Luciano Barreyro">
    <title>QuizMaster - Aprende Jugando</title>
    <link rel="stylesheet" href="css/alb_estilos.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">
</head>
<body>
    <!-- Header Principal -->
    <header class="alb-header" id="alb-header-principal">
        <div class="alb-container">
            <div class="alb-logo">
                <span class="alb-logo-icon">🧠</span>
                <h1>QuizMaster</h1>
            </div>
            <nav class="alb-nav" id="alb-nav-menu">
                <ul class="alb-nav-list">
                    <li><a href="#inicio" class="alb-nav-link active">Inicio</a></li>
                    <li><a href="#categorias" class="alb-nav-link">Categorías</a></li>
                    <li><a href="#ranking" class="alb-nav-link">Ranking</a></li>
                    <li><a href="#about" class="alb-nav-link">Acerca de</a></li>
                </ul>
            </nav>
            <button class="alb-hamburger" id="alb-menu-toggle" aria-label="Abrir menú">
                <span></span>
                <span></span>
                <span></span>
            </button>
        </div>
    </header>

    <!-- Sección Hero/Inicio -->
    <section id="inicio" class="alb-hero">
        <div class="alb-hero-background"></div>
        <div class="alb-container">
            <div class="alb-hero-content">
                <h2 class="alb-hero-title">Desafía tu Conocimiento</h2>
                <p class="alb-hero-subtitle">Aprende mientras te diviertes con trivia de diferentes categorías</p>
                <div class="alb-hero-stats">
                    <div class="alb-stat-card">
                        <span class="alb-stat-number">25+</span>
                        <span class="alb-stat-label">Preguntas</span>
                    </div>
                    <div class="alb-stat-card">
                        <span class="alb-stat-number">5</span>
                        <span class="alb-stat-label">Categorías</span>
                    </div>
                    <div class="alb-stat-card">
                        <span class="alb-stat-number">∞</span>
                        <span class="alb-stat-label">Diversión</span>
                    </div>
                </div>
                <button class="alb-btn alb-btn-primary alb-btn-large" id="alb-start-game">
                    Comenzar Quiz 🚀
                </button>
            </div>
        </div>
    </section>

    <!-- Sección de Categorías -->
    <section id="categorias" class="alb-categories">
        <div class="alb-container">
            <h2 class="alb-section-title">Elige tu Categoría</h2>
            <p class="alb-section-subtitle">Selecciona el tema que más te apasiona</p>
            <div class="alb-categories-grid" id="alb-categories-container">
                <!-- Categorías cargadas dinámicamente desde JavaScript -->
                <div class="alb-loading-categories">
                    <div class="alb-spinner-small"></div>
                    <p>Cargando categorías...</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Sección de Juego -->
    <section id="juego" class="alb-game-section" style="display: none;">
        <div class="alb-container">
            <!-- Panel de información del juego -->
            <div class="alb-game-header">
                <div class="alb-game-info">
                    <span class="alb-category-badge" id="alb-current-category">Categoría</span>
                    <div class="alb-progress-bar">
                        <div class="alb-progress-fill" id="alb-progress" style="width: 0%;"></div>
                    </div>
                    <span class="alb-question-counter" id="alb-question-counter">Pregunta 1 de 10</span>
                </div>
                <div class="alb-game-stats">
                    <div class="alb-stat-item">
                        <span class="alb-stat-icon">⏱️</span>
                        <span id="alb-timer" class="alb-timer-value">30</span>
                    </div>
                    <div class="alb-stat-item">
                        <span class="alb-stat-icon">⭐</span>
                        <span id="alb-score" class="alb-score-value">0</span>
                    </div>
                </div>
            </div>

            <!-- Contenedor de preguntas -->
            <div class="alb-question-container">
                <div class="alb-question-card" id="alb-question-card">
                    <h3 class="alb-question-text" id="alb-question-text">Cargando pregunta...</h3>
                    <div class="alb-options-container" id="alb-options-container">
                        <!-- Opciones cargadas dinámicamente -->
                    </div>
                </div>
                <div class="alb-feedback" id="alb-feedback" style="display: none;"></div>
            </div>

            <button class="alb-btn alb-btn-secondary" id="alb-quit-game">
                ← Abandonar Quiz
            </button>
        </div>
    </section>

    <!-- Sección de Resultados -->
    <section id="resultados" class="alb-results-section" style="display: none;">
        <div class="alb-container">
            <div class="alb-results-card">
                <div class="alb-results-icon" id="alb-results-icon">🏆</div>
                <h2 class="alb-results-title" id="alb-results-title">¡Felicitaciones!</h2>
                <div class="alb-results-score">
                    <span class="alb-score-label">Tu Puntuación</span>
                    <span class="alb-score-value" id="alb-final-score">0</span>
                    <span class="alb-score-max">de <span id="alb-max-score">100</span> puntos</span>
                </div>
                <div class="alb-results-stats">
                    <div class="alb-result-stat">
                        <span class="alb-result-icon">✅</span>
                        <span class="alb-result-label">Correctas</span>
                        <span class="alb-result-value" id="alb-correct-answers">0</span>
                    </div>
                    <div class="alb-result-stat">
                        <span class="alb-result-icon">❌</span>
                        <span class="alb-result-label">Incorrectas</span>
                        <span class="alb-result-value" id="alb-incorrect-answers">0</span>
                    </div>
                    <div class="alb-result-stat">
                        <span class="alb-result-icon">⏱️</span>
                        <span class="alb-result-label">Tiempo</span>
                        <span class="alb-result-value" id="alb-total-time">0s</span>
                    </div>
                </div>

                <!-- Formulario para guardar puntuación -->
                <div class="alb-save-score" id="alb-save-score-form">
                    <h3>Guarda tu Puntuación en el Ranking</h3>
                    <form id="alb-score-form">
                        <input type="text" 
                               id="alb-player-name" 
                               class="alb-input" 
                               placeholder="Ingresa tu nombre" 
                               maxlength="30"
                               required>
                        <button type="submit" class="alb-btn alb-btn-primary">
                            💾 Guardar en Ranking
                        </button>
                    </form>
                </div>

                <div class="alb-results-actions">
                    <button class="alb-btn alb-btn-primary" id="alb-play-again">
                        🔄 Jugar de Nuevo
                    </button>
                    <button class="alb-btn alb-btn-secondary" id="alb-view-ranking">
                        🏆 Ver Ranking
                    </button>
                </div>
            </div>
        </div>
    </section>

    <!-- Sección de Ranking -->
    <section id="ranking" class="alb-ranking-section">
        <div class="alb-container">
            <h2 class="alb-section-title">🏆 Mejores Puntuaciones</h2>
            <p class="alb-section-subtitle">Los mejores jugadores de QuizMaster</p>
            <div class="alb-ranking-filters">
                <button class="alb-filter-btn active" data-filter="all">Todas</button>
                <button class="alb-filter-btn" data-filter="1">🔬 Ciencias</button>
                <button class="alb-filter-btn" data-filter="2">📜 Historia</button>
                <button class="alb-filter-btn" data-filter="3">🌍 Geografía</button>
                <button class="alb-filter-btn" data-filter="4">💻 Tecnología</button>
                <button class="alb-filter-btn" data-filter="5">🎬 Entretenimiento</button>
            </div>
            <div class="alb-ranking-container" id="alb-ranking-list">
                <!-- Ranking cargado dinámicamente -->
                <div class="alb-loading-ranking">
                    <div class="alb-spinner-small"></div>
                    <p>Cargando ranking...</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Sección About -->
    <section id="about" class="alb-about-section">
        <div class="alb-container">
            <h2 class="alb-section-title">Acerca de QuizMaster</h2>
            <div class="alb-about-content">
                <p>QuizMaster es una plataforma educativa interactiva diseñada para hacer el aprendizaje más divertido y efectivo. A través de quizzes dinámicos y competitivos, los usuarios pueden poner a prueba sus conocimientos en diversas áreas mientras compiten por las mejores puntuaciones.</p>
                <div class="alb-features-grid">
                    <div class="alb-feature-card">
                        <span class="alb-feature-icon">🎯</span>
                        <h3>Aprendizaje Activo</h3>
                        <p>Refuerza conocimientos de manera práctica y entretenida</p>
                    </div>
                    <div class="alb-feature-card">
                        <span class="alb-feature-icon">⚡</span>
                        <h3>Feedback Inmediato</h3>
                        <p>Aprende de tus errores al instante con validación en tiempo real</p>
                    </div>
                    <div class="alb-feature-card">
                        <span class="alb-feature-icon">🏅</span>
                        <h3>Sistema de Ranking</h3>
                        <p>Compite con otros jugadores y alcanza el top del ranking</p>
                    </div>
                    <div class="alb-feature-card">
                        <span class="alb-feature-icon">📚</span>
                        <h3>Múltiples Categorías</h3>
                        <p>Variedad de temas para explorar y dominar</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="alb-footer">
        <div class="alb-container">
            <div class="alb-footer-content">
                <div class="alb-footer-section">
                    <h4>QuizMaster</h4>
                    <p>Plataforma educativa de trivia interactiva</p>
                </div>
                <div class="alb-footer-section">
                    <h4>Desarrollo</h4>
                    <p>Paradigmas de Programación III</p>
                    <p>Ingeniería en Sistemas de Información</p>
                </div>
                <div class="alb-footer-section">
                    <h4>Autor</h4>
                    <p>Agustin Luciano Barreyro</p>
                    <p>Prof. Mgter. Ing. Agustín Encina</p>
                </div>
            </div>
            <div class="alb-footer-bottom">
                <p>&copy; 2025 QuizMaster | Todos los derechos reservados</p>
            </div>
        </div>
    </footer>

    <!-- Loading Overlay -->
    <div class="alb-loading-overlay" id="alb-loading" style="display: none;">
        <div class="alb-spinner"></div>
        <p>Cargando...</p>
    </div>

    <!-- Script principal -->
    <script src="js/alb_script.js"></script>
</body>
</html>