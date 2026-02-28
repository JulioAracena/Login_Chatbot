/**
 * Script de la página de bienvenida
 * Obtiene el nombre de usuario y lo muestra
 */

/**
 * Obtiene el nombre de usuario del sessionStorage y lo muestra
 */
function displayWelcome() {
    const username = sessionStorage.getItem('username');

    // Si no hay usuario, redirigir al login
    if (!username) {
        window.location.href = 'index.html';
        return;
    }

    // Ya no hay un elemento visible para el nombre de usuario,
    // lo usamos únicamente en el saludo del chat.
}

/**
 * Cierra la sesión y redirige al login
 */
function logout() {
    // Limpiar el sessionStorage
    sessionStorage.removeItem('username');

    // Redirigir al login
    window.location.href = 'index.html';
}

// Ejecutar al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    displayWelcome();
    initChat();
});

// ---------------- Chat básico ----------------
const CHAT_TIMEOUT = 30000; // 30 segundos de inactividad
let inactivityTimer = null;

/**
 * Inicializa el chat con los manejadores y mensaje de bienvenida.
 */
function initChat() {
    const username = sessionStorage.getItem('username') || '';
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');

    chatSend.addEventListener('click', sendUserMessage);
    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            sendUserMessage();
        }
    });

    appendBotMessage(`Bienvenido, ${username}, en que puedo ayudarte`);
    resetInactivityTimer();
}

/**
 * Envía el mensaje del usuario si hay texto.
 */
function sendUserMessage() {
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if (!text) {
        return;
    }

    appendUserMessage(text);
    input.value = '';

    // respuesta de "IA básica" (aquí sólo un mensaje fijo o echo)
    setTimeout(() => {
        appendBotMessage('Disculpa, soy una IA básica y aún estoy aprendiendo. ¿Podrías reformular tu pregunta?');
    }, 500);
    resetInactivityTimer();
}

/**
 * Agrega un mensaje del usuario al contenedor.
 */
function appendUserMessage(text) {
    const container = document.getElementById('chatMessages');
    const msg = document.createElement('div');
    msg.className = 'chat-message user';
    msg.textContent = text;
    container.appendChild(msg);
    scrollChatToBottom(container);
}

/**
 * Agrega un mensaje del bot al contenedor.
 */
function appendBotMessage(text) {
    const container = document.getElementById('chatMessages');
    const msg = document.createElement('div');
    msg.className = 'chat-message bot';
    msg.textContent = text;
    container.appendChild(msg);
    scrollChatToBottom(container);
}

/**
 * Asegura que el scroll esté al final tras añadir un mensaje.
 */
function scrollChatToBottom(container) {
    container.scrollTop = container.scrollHeight;
}

/**
 * Reinicia el temporizador que dispara el recordatorio de ayuda.
 */
function resetInactivityTimer() {
    if (inactivityTimer) {
        clearTimeout(inactivityTimer);
    }
    inactivityTimer = setTimeout(() => {
        appendBotMessage('Indicame en que puedo ayudarte');
        resetInactivityTimer();
    }, CHAT_TIMEOUT);
}

// ------------------------------------------------

