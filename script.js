document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const formResponse = document.getElementById('formResponse');

    contactForm.addEventListener('submit', (e) => {
        // Prevenir que la página se recargue automáticamente
        e.preventDefault();

        // Capturar los valores de los inputs
        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;
        const telefono = document.getElementById('telefono').value;
        const mensaje = document.getElementById('mensaje').value;

        // Aquí se procesarían los datos (por ejemplo, enviándolos a un servidor)
        // Por ahora simularemos una respuesta exitosa.

        // Mostrar mensaje de éxito personalizado
        formResponse.textContent = `¡Gracias, ${nombre}! Tus datos se enviaron correctamente. Un asesor te llamará pronto al ${telefono}.`;
        formResponse.classList.remove('hidden');
        formResponse.classList.add('success');

        // Limpiar el formulario
        contactForm.reset();

        // Ocultar el mensaje después de 5 segundos de forma elegante
        setTimeout(() => {
            formResponse.classList.add('hidden');
            formResponse.classList.remove('success');
        }, 6000);
    });
});