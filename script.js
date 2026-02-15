/**
 * Script de validación de login
 * Valida credenciales y muestra mensajes apropiados
 */

// Credenciales válidas
const VALID_USERNAME = 'Admin';
const VALID_PASSWORD = '1234';

// Elementos del DOM
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const messageDiv = document.getElementById('message');

/**
 * Valida si los campos están vacíos
 * @returns {boolean} true si algún campo está vacío
 */
function areFieldsEmpty() {
    return usernameInput.value.trim() === '' || passwordInput.value.trim() === '';
}

/**
 * Valida las credenciales del usuario
 * @returns {boolean} true si las credenciales son correctas
 */
function validateCredentials() {
    return usernameInput.value === VALID_USERNAME && passwordInput.value === VALID_PASSWORD;
}

/**
 * Muestra un mensaje en la interfaz
 * @param {string} text - Texto del mensaje
 * @param {string} type - Tipo de mensaje: 'error' o 'success'
 */
function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message show ${type}`;
}

/**
 * Limpia el mensaje de la pantalla
 */
function clearMessage() {
    messageDiv.textContent = '';
    messageDiv.className = 'message';
}

/**
 * Maneja el envío del formulario
 * @param {Event} e - Evento del formulario
 */
function handleLogin(e) {
    e.preventDefault();
    clearMessage();

    // Validar que los campos no estén vacíos
    if (areFieldsEmpty()) {
        showMessage('Debe ingresar Usuario y Contraseña', 'error');
        return;
    }

    // Validar credenciales
    if (!validateCredentials()) {
        showMessage('Usuario o Contraseña Incorrectos', 'error');
        return;
    }

    // Credenciales correctas
    showMessage('Acceso Correcto', 'success');

    // Guardar el nombre de usuario en sessionStorage
    sessionStorage.setItem('username', usernameInput.value);

    // Redirigir a la página de bienvenida después de 1.5 segundos
    setTimeout(() => {
        window.location.href = 'welcome.html';
    }, 1500);
}

// Event listener para el formulario
loginForm.addEventListener('submit', handleLogin);

// Limpiar mensaje cuando el usuario empieza a escribir
usernameInput.addEventListener('input', clearMessage);
passwordInput.addEventListener('input', clearMessage);
