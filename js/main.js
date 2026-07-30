document.addEventListener('DOMContentLoaded', () => {
    // 1. Animaciones Scroll Reveal
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        reveals.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 120;
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Disparar una vez al cargar

    // 2. Envío directo al WhatsApp del Ingeniero
    const whatsappForm = document.getElementById('whatsappForm');

    whatsappForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Número provisto (+54 9 388 435-3220) sin guiones ni espacios
        const phoneNumber = "5493884353220";

        const nombre = document.getElementById('nombre').value;
        const ubicacion = document.getElementById('ubicacion').value;
        const mensaje = document.getElementById('mensaje').value;

        // Construir el mensaje de texto encodeado
        const text = `Hola ABC NOA Consultora,%0A%0AMi nombre es *${encodeURIComponent(nombre)}* (Finca/Zona: ${encodeURIComponent(ubicacion)}).%0A%0A*Consulta:* ${encodeURIComponent(mensaje)}`;

        // Abrir WhatsApp Web o App
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;
        window.open(whatsappUrl, '_blank');
    });
});
