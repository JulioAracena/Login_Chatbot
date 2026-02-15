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

    // Mostrar el nombre de usuario en la página
    document.getElementById('welcomeUsername').textContent = username;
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
document.addEventListener('DOMContentLoaded', displayWelcome);
