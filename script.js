/**
 * SUNRISE FROZEN DRINKS - SCRIPT PRINCIPAL
 * Desarrollado para gestión de navegación y marketing (WhatsApp Redirects)
 */

// ==========================================
// 1. CONFIGURACIÓN GENERAL
// ==========================================
// IMPORTANTE: Coloca aquí el número de WhatsApp del negocio con código de país (sin +)
// Ejemplo Colombia: 573001234567
const CONFIG = {
    phoneNumber: "573000000000", 
    defaultMessage: "Hola Sunrise, quisiera más información sobre sus servicios."
};

// ==========================================
// 2. MÓDULO DE WHATSAPP (MARKETING)
// ==========================================

/**
 * Función genérica para abrir WhatsApp
 * @param {string} text - El mensaje predefinido para enviar
 */
function openWhatsApp(text) {
    // Codificar el texto para URL (espacios, tildes, etc.)
    const encodedText = encodeURIComponent(text);
    const url = `https://wa.me/${CONFIG.phoneNumber}?text=${encodedText}`;
    
    // Abrir en nueva pestaña
    window.open(url, '_blank');
}

/**
 * Función para cotizar un PRODUCTO específico (Máquinas)
 * Se conecta a los botones de "Alquilar esta máquina"
 * @param {string} productName - Nombre de la máquina
 */
function contactProduct(productName) {
    const message = `Hola Sunrise 🌅, estoy muy interesado en alquilar la *${productName}* para un evento. ¿Me podrían dar precios y disponibilidad?`;
    openWhatsApp(message);
}

/**
 * Función para cotizar un SERVICIO específico
 * @param {string} serviceName - Nombre del servicio (ej: Coctelería)
 */
function contactService(serviceName) {
    const message = `Hola! Vi su web y me interesa el servicio de *${serviceName}*. Quisiera asesoría personalizada.`;
    openWhatsApp(message);
}

/**
 * Función de contacto general (Botón del Navbar/Hero)
 */
function contactGeneral() {
    const message = "Hola Sunrise Frozen Drinks 🍹, quisiera cotizar una máquina para mi evento/negocio.";
    openWhatsApp(message);
}


// ==========================================
// 3. MÓDULO DE UI/UX (ANIMACIONES)
// ==========================================

// Cambiar color del navbar al hacer scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-sm');
    } else {
        navbar.classList.remove('shadow-sm');
    }
});

// Inicialización de Tooltips de Bootstrap (si se llegaran a usar)
document.addEventListener("DOMContentLoaded", function() {
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    console.log("Sunrise App Iniciada Correctamente 🚀");
});