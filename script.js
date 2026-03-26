// Referencia a los elementos del DOM
const formulario = document.getElementById('formulario');
const contrasena = document.getElementById('contrasena');
const nivelSeguridad = document.getElementById('nivel-seguridad');
const nombreUsuario = document.getElementById('nombreUsuario');
const correo = document.getElementById('correo');

// Medidor de nivel de fortaleza de la contraseña en tiempo real
contrasena.addEventListener('input', () => {
    const value = contrasena.value;
    let fortaleza = 0;

    // Reglas de puntuación
    if (value.length >= 8)         fortaleza += 30;
    if (value.match(/[A-Z]/))      fortaleza += 20;
    if (value.match(/[a-z]/))      fortaleza += 20;
    if (value.match(/[0-9]/))      fortaleza += 20;
    if (value.match(/[^A-Za-z0-9]/)) fortaleza += 10;

    // Actualizar ancho de la barra
    nivelSeguridad.style.width = fortaleza + '%';

    // Cambiar color según nivel
    if (fortaleza < 40) {
        nivelSeguridad.style.background = '#f44444';     // rojo
    } else if (fortaleza < 70) {
        nivelSeguridad.style.background = '#f59e0b';     // naranja/ámbar
    } else {
        nivelSeguridad.style.background = '#22c55e';     // verde
    }
});

// Validación en tiempo real con visualización de errores
nombreUsuario.addEventListener('blur', () => {
    validarCampo(nombreUsuario);
});

correo.addEventListener('blur', () => {
    validarCampo(correo);
});

contrasena.addEventListener('blur', () => {
    validarCampo(contrasena);
});

// Función para validar campos individuales
function validarCampo(campo) {
    const mensajeError = campo.nextElementSibling;
    
    if (!campo.checkValidity()) {
        campo.classList.add('error');
        if (mensajeError && mensajeError.classList.contains('mensajeError')) {
            mensajeError.style.display = 'block';
        }
    } else {
        campo.classList.remove('error');
        if (mensajeError && mensajeError.classList.contains('mensajeError')) {
            mensajeError.style.display = 'none';
        }
    }
}

// Validación al enviar el formulario
formulario.addEventListener('submit', (e) => {
    e.preventDefault();  // Evita que la página se recargue

    // Validar todos los campos
    validarCampo(nombreUsuario);
    validarCampo(correo);
    validarCampo(contrasena);

    // Esta función revisa internamente si se cumplen todos los required, email y pattern.
    // Devuelve true si todo está perfecto o false si falta algo.
    if (formulario.checkValidity()) {
        alert('🚀 ¡Registro exitoso! Tus datos han sido guardados correctamente.');
        
        formulario.reset();           // Limpia todos los campos del formulario
        nivelSeguridad.style.width = '0%'; // Reinicia la barra de seguridad
        nombreUsuario.classList.remove('error');
        correo.classList.remove('error');
        contrasena.classList.remove('error');
        
        // Ocultar mensajes de error después del reset
        const mensajesError = document.querySelectorAll('.mensajeError');
        mensajesError.forEach(msg => msg.style.display = 'none');
    } else {
        alert('❌ Por favor, corrige los errores en el formulario.');
    }
});

