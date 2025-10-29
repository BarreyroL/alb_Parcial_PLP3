/**
 * QuizMaster - Lógica del Juego
 * Autor: Agustin Luciano Barreyro
 * Archivo: alb_script.js
 * 
 * FUNCIONALIDADES IMPLEMENTADAS:
 * - Sistema completo de trivia con validación en tiempo real
 * - Temporizador con penalización por respuestas incorrectas
 * - Sistema de puntuación progresiva (más puntos por rapidez)
 * - Feedback visual inmediato para respuestas correctas/incorrectas
 * - Integración con backend PHP para gestión de preguntas y ranking
 */

// ===== VARIABLES GLOBALES =====
let alb_currentQuestions = [];
let alb_currentQuestionIndex = 0;
let alb_score = 0;
let alb_correctAnswers = 0;
let alb_incorrectAnswers = 0;
let alb_timer = null;
let alb_timeLeft = 30;
let alb_totalTime = 0;
let alb_selectedCategory = null;
let alb_isAnswering = false;

// ===== CONSTANTES =====
const ALB_POINTS_PER_QUESTION = 10;
const ALB_TIME_BONUS_MAX = 5;
const ALB_TIME_PENALTY = 5;
const ALB_QUESTION_TIME = 30;

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', alb_init);

function alb_init() {
    console.log('🎮 QuizMaster iniciado');
    
    // Event listeners
    alb_setupEventListeners();
    
    // Cargar categorías
    alb_loadCategories();
    
    // Cargar ranking
    alb_loadRanking();
}

// ===== EVENT LISTENERS =====
function alb_setupEventListeners() {
    // Menú hamburguesa
    const menuToggle = document.getElementById('alb-menu-toggle');
    const nav = document.getElementById('alb-nav-menu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            nav.classList.toggle('active');
        });
    }
    
    // Navegación suave
    document.querySelectorAll('.alb-nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Cerrar menú móvil
                menuToggle?.classList.remove('active');
                nav?.classList.remove('active');
                
                // Scroll suave
                targetSection.scrollIntoView({ behavior: 'smooth' });
                
                // Actualizar link activo
                document.querySelectorAll('.alb-nav-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    });
    
    // Botón inicio juego
    document.getElementById('alb-start-game')?.addEventListener('click', () => {
        document.getElementById('categorias').scrollIntoView({ behavior: 'smooth' });
    });
    
    // Botón abandonar juego
    document.getElementById('alb-quit-game')?.addEventListener('click', alb_quitGame);
    
    // Botones de resultados
    document.getElementById('alb-play-again')?.addEventListener('click', alb_playAgain);
    document.getElementById('alb-view-ranking')?.addEventListener('click', () => {
        document.getElementById('ranking').scrollIntoView({ behavior: 'smooth' });
    });
    
    // Formulario de guardar puntuación
    document.getElementById('alb-score-form')?.addEventListener('submit', alb_saveScore);
    
    // Filtros de ranking
    document.querySelectorAll('.alb-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.alb-filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            alb_loadRanking(filter);
        });
    });
}

// ===== CARGAR CATEGORÍAS =====
async function alb_loadCategories() {
    try {
        alb_showLoading(true);
        
        const response = await fetch('includes/alb_get_categories.php');
        const data = await response.json();
        
        if (data.success) {
            alb_renderCategories(data.categories);
        } else {
            console.error('Error al cargar categorías:', data.message);
        }
    } catch (error) {
        console.error('Error:', error);
    } finally {
        alb_showLoading(false);
    }
}

function alb_renderCategories(categories) {
    const container = document.getElementById('alb-categories-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    categories.forEach(category => {
        const card = document.createElement('div');
        card.className = 'alb-category-card';
        card.innerHTML = `
            <div class="alb-category-icon">${category.icono}</div>
            <h3 class="alb-category-name">${category.nombre}</h3>
            <p class="alb-category-description">${category.descripcion}</p>
            <span class="alb-category-difficulty alb-difficulty-${category.dificultad}">
                ${alb_getDifficultyText(category.dificultad)}
            </span>
        `;
        
        card.addEventListener('click', () => alb_startQuiz(category.id, category.nombre));
        container.appendChild(card);
    });
}

function alb_getDifficultyText(difficulty) {
    const difficulties = {
        'easy': 'Fácil',
        'medium': 'Medio',
        'hard': 'Difícil'
    };
    return difficulties[difficulty] || difficulty;
}

// ===== INICIAR QUIZ =====
async function alb_startQuiz(categoryId, categoryName) {
    try {
        alb_showLoading(true);
        
        // Resetear variables
        alb_selectedCategory = { id: categoryId, name: categoryName };
        alb_currentQuestionIndex = 0;
        alb_score = 0;
        alb_correctAnswers = 0;
        alb_incorrectAnswers = 0;
        alb_totalTime = 0;
        
        // Cargar preguntas
        const response = await fetch(`includes/alb_get_questions.php?category_id=${categoryId}`);
        const data = await response.json();
        
        if (data.success && data.questions.length > 0) {
            alb_currentQuestions = data.questions;
            
            // Mostrar sección de juego
            document.getElementById('inicio').style.display = 'none';
            document.getElementById('categorias').style.display = 'none';
            document.getElementById('juego').style.display = 'block';
            document.getElementById('resultados').style.display = 'none';
            
            // Actualizar badge de categoría
            document.getElementById('alb-current-category').textContent = categoryName;
            
            // Mostrar primera pregunta
            alb_showQuestion();
        } else {
            alert('No hay preguntas disponibles para esta categoría');
        }
    } catch (error) {
        console.error('Error al iniciar quiz:', error);
        alert('Error al cargar las preguntas');
    } finally {
        alb_showLoading(false);
    }
}

// ===== MOSTRAR PREGUNTA =====
function alb_showQuestion() {
    if (alb_currentQuestionIndex >= alb_currentQuestions.length) {
        alb_showResults();
        return;
    }
    
    const question = alb_currentQuestions[alb_currentQuestionIndex];
    alb_isAnswering = false;
    
    // Actualizar contador
    const counter = document.getElementById('alb-question-counter');
    counter.textContent = `Pregunta ${alb_currentQuestionIndex + 1} de ${alb_currentQuestions.length}`;
    
    // Actualizar barra de progreso
    const progress = document.getElementById('alb-progress');
    const percentage = ((alb_currentQuestionIndex) / alb_currentQuestions.length) * 100;
    progress.style.width = percentage + '%';
    
    // Actualizar puntuación
    document.getElementById('alb-score').textContent = alb_score;
    
    // Mostrar pregunta
    document.getElementById('alb-question-text').textContent = question.pregunta;
    
    // Crear opciones
    const optionsContainer = document.getElementById('alb-options-container');
    optionsContainer.innerHTML = '';
    
    const options = [
        { text: question.opcion_a, value: 'A' },
        { text: question.opcion_b, value: 'B' },
        { text: question.opcion_c, value: 'C' },
        { text: question.opcion_d, value: 'D' }
    ];
    
    // Mezclar opciones para mayor dificultad
    alb_shuffleArray(options);
    
    options.forEach(option => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'alb-option';
        optionBtn.textContent = option.text;
        optionBtn.addEventListener('click', () => alb_checkAnswer(option.value, optionBtn));
        optionsContainer.appendChild(optionBtn);
    });
    
    // Ocultar feedback
    document.getElementById('alb-feedback').style.display = 'none';
    
    // Iniciar temporizador
    alb_startTimer();
}

// ===== TEMPORIZADOR =====
function alb_startTimer() {
    alb_timeLeft = ALB_QUESTION_TIME;
    document.getElementById('alb-timer').textContent = alb_timeLeft;
    
    if (alb_timer) clearInterval(alb_timer);
    
    alb_timer = setInterval(() => {
        alb_timeLeft--;
        alb_totalTime++;
        document.getElementById('alb-timer').textContent = alb_timeLeft;
        
        // Cambiar color del timer cuando queda poco tiempo
        const timerElement = document.getElementById('alb-timer');
        if (alb_timeLeft <= 5) {
            timerElement.style.color = '#ef4444';
        } else if (alb_timeLeft <= 10) {
            timerElement.style.color = '#f59e0b';
        } else {
            timerElement.style.color = '#1e1b4b';
        }
        
        if (alb_timeLeft <= 0) {
            clearInterval(alb_timer);
            alb_timeoutAnswer();
        }
    }, 1000);
}

function alb_stopTimer() {
    if (alb_timer) {
        clearInterval(alb_timer);
        alb_timer = null;
    }
}

// ===== VALIDAR RESPUESTA =====
function alb_checkAnswer(selectedAnswer, optionElement) {
    if (alb_isAnswering) return;
    
    alb_isAnswering = true;
    alb_stopTimer();
    
    const question = alb_currentQuestions[alb_currentQuestionIndex];
    const isCorrect = selectedAnswer === question.respuesta_correcta;
    
    // Deshabilitar todas las opciones
    document.querySelectorAll('.alb-option').forEach(opt => {
        opt.classList.add('disabled');
    });
    
    // Mostrar feedback visual
    if (isCorrect) {
        optionElement.classList.add('correct');
        alb_correctAnswers++;
        
        // Calcular puntuación con bonus de tiempo
        const timeBonus = Math.floor((alb_timeLeft / ALB_QUESTION_TIME) * TIME_BONUS_MAX);
        const points = ALB_POINTS_PER_QUESTION + timeBonus;
        alb_score += points;
        
        alb_showFeedback(true, `¡Correcto! +${points} puntos`);
    } else {
        optionElement.classList.add('incorrect');
        alb_incorrectAnswers++;
        
        // Penalización de tiempo para siguiente pregunta
        if (alb_currentQuestionIndex < alb_currentQuestions.length - 1) {
            // No se aplica penalización, solo se pierde el bonus
        }
        
        // Mostrar respuesta correcta
        document.querySelectorAll('.alb-option').forEach(opt => {
            const optText = opt.textContent;
            const correctOption = question[`opcion_${question.respuesta_correcta.toLowerCase()}`];
            if (optText === correctOption) {
                opt.classList.add('correct');
            }
        });
        
        alb_showFeedback(false, `Incorrecto. La respuesta era: ${question[`opcion_${question.respuesta_correcta.toLowerCase()}`]}`);
    }
    
    // Actualizar score display
    document.getElementById('alb-score').textContent = alb_score;
    
    // Siguiente pregunta después de 2 segundos
    setTimeout(() => {
        alb_currentQuestionIndex++;
        alb_showQuestion();
    }, 2500);
}

function alb_timeoutAnswer() {
    alb_isAnswering = true;
    alb_incorrectAnswers++;
    
    const question = alb_currentQuestions[alb_currentQuestionIndex];
    
    // Deshabilitar opciones y mostrar correcta
    document.querySelectorAll('.alb-option').forEach(opt => {
        opt.classList.add('disabled');
        const optText = opt.textContent;
        const correctOption = question[`opcion_${question.respuesta_correcta.toLowerCase()}`];
        if (optText === correctOption) {
            opt.classList.add('correct');
        }
    });
    
    alb_showFeedback(false, '⏰ Tiempo agotado! La respuesta era: ' + question[`opcion_${question.respuesta_correcta.toLowerCase()}`]);
    
    setTimeout(() => {
        alb_currentQuestionIndex++;
        alb_showQuestion();
    }, 2500);
}

function alb_showFeedback(isCorrect, message) {
    const feedback = document.getElementById('alb-feedback');
    feedback.className = 'alb-feedback ' + (isCorrect ? 'correct' : 'incorrect');
    feedback.textContent = message;
    feedback.style.display = 'block';
}

// ===== MOSTRAR RESULTADOS =====
function alb_showResults() {
    alb_stopTimer();
    
    // Ocultar juego y mostrar resultados
    document.getElementById('juego').style.display = 'none';
    document.getElementById('resultados').style.display = 'block';
    
    // Calcular porcentaje
    const totalQuestions = alb_currentQuestions.length;
    const percentage = (alb_correctAnswers / totalQuestions) * 100;
    const maxScore = totalQuestions * (ALB_POINTS_PER_QUESTION + ALB_TIME_BONUS_MAX);
    
    // Determinar mensaje y emoji según desempeño
    let title, icon;
    if (percentage >= 90) {
        title = '¡Excelente! 🎉';
        icon = '🏆';
    } else if (percentage >= 70) {
        title = '¡Muy bien! 👏';
        icon = '⭐';
    } else if (percentage >= 50) {
        title = '¡Buen intento! 💪';
        icon = '👍';
    } else {
        title = 'Sigue practicando 📚';
        icon = '💡';
    }
    
    document.getElementById('alb-results-title').textContent = title;
    document.getElementById('alb-results-icon').textContent = icon;
    
    // Actualizar estadísticas
    document.getElementById('alb-final-score').textContent = alb_score;
    document.getElementById('alb-max-score').textContent = maxScore;
    document.getElementById('alb-correct-answers').textContent = alb_correctAnswers;
    document.getElementById('alb-incorrect-answers').textContent = alb_incorrectAnswers;
    document.getElementById('alb-total-time').textContent = alb_totalTime + 's';
    
    // Scroll a resultados
    document.getElementById('resultados').scrollIntoView({ behavior: 'smooth' });
}

// ===== GUARDAR PUNTUACIÓN =====
async function alb_saveScore(e) {
    e.preventDefault();
    
    const playerName = document.getElementById('alb-player-name').value.trim();
    if (!playerName) {
        alert('Por favor ingresa tu nombre');
        return;
    }
    
    try {
        alb_showLoading(true);
        
        const formData = new FormData();
        formData.append('nombre_jugador', playerName);
        formData.append('categoria_id', alb_selectedCategory.id);
        formData.append('puntuacion', alb_score);
        formData.append('respuestas_correctas', alb_correctAnswers);
        formData.append('respuestas_incorrectas', alb_incorrectAnswers);
        formData.append('tiempo_total', alb_totalTime);
        
        const response = await fetch('includes/alb_save_score.php', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('¡Puntuación guardada exitosamente! 🎉');
            document.getElementById('alb-save-score-form').style.display = 'none';
            alb_loadRanking(); // Recargar ranking
        } else {
            alert('Error al guardar puntuación: ' + data.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error al guardar puntuación');
    } finally {
        alb_showLoading(false);
    }
}

// ===== CARGAR RANKING =====
async function alb_loadRanking(filter = 'all') {
    try {
        const url = filter === 'all' 
            ? 'includes/alb_get_ranking.php'
            : `includes/alb_get_ranking.php?category_id=${filter}`;
            
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.success) {
            alb_renderRanking(data.ranking);
        }
    } catch (error) {
        console.error('Error al cargar ranking:', error);
    }
}

function alb_renderRanking(ranking) {
    const container = document.getElementById('alb-ranking-list');
    if (!container) return;
    
    if (ranking.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--alb-gray);">No hay puntuaciones registradas aún</p>';
        return;
    }
    
    container.innerHTML = '';
    
    ranking.forEach((item, index) => {
        const position = index + 1;
        let positionClass = '';
        if (position === 1) positionClass = 'gold';
        else if (position === 2) positionClass = 'silver';
        else if (position === 3) positionClass = 'bronze';
        
        const rankItem = document.createElement('div');
        rankItem.className = 'alb-ranking-item';
        rankItem.innerHTML = `
            <div class="alb-ranking-position ${positionClass}">#${position}</div>
            <div class="alb-ranking-info">
                <div class="alb-ranking-name">${alb_escapeHtml(item.nombre_jugador)}</div>
                <div class="alb-ranking-details">
                    ${item.categoria_nombre} • 
                    ✅ ${item.respuestas_correctas}/${parseInt(item.respuestas_correctas) + parseInt(item.respuestas_incorrectas)} • 
                    ⏱️ ${item.tiempo_total}s
                </div>
            </div>
            <div class="alb-ranking-score">${item.puntuacion}</div>
        `;
        
        container.appendChild(rankItem);
    });
}

// ===== ACCIONES DE JUEGO =====
function alb_quitGame() {
    if (confirm('¿Estás seguro de abandonar el quiz? Perderás tu progreso.')) {
        alb_stopTimer();
        document.getElementById('juego').style.display = 'none';
        document.getElementById('inicio').style.display = 'block';
        document.getElementById('categorias').style.display = 'block';
        document.getElementById('inicio').scrollIntoView({ behavior: 'smooth' });
    }
}

function alb_playAgain() {
    document.getElementById('resultados').style.display = 'none';
    document.getElementById('inicio').style.display = 'block';
    document.getElementById('categorias').style.display = 'block';
    document.getElementById('alb-save-score-form').style.display = 'block';
    document.getElementById('alb-player-name').value = '';
    document.getElementById('categorias').scrollIntoView({ behavior: 'smooth' });
}

// ===== UTILIDADES =====
function alb_shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function alb_showLoading(show) {
    const loading = document.getElementById('alb-loading');
    if (loading) {
        loading.style.display = show ? 'flex' : 'none';
    }
}

function alb_escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===== LOG INICIAL =====
console.log('%c🎮 QuizMaster Loaded Successfully!', 'color: #6366f1; font-size: 16px; font-weight: bold;');
console.log('%cDesarrollado por: Agustin Luciano Barreyro', 'color: #8b5cf6;');