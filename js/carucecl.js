    let currentIndex = 0;

    function moveSlide(direction) {
        const track = document.querySelector('.carousel-track');
        const slides = document.querySelectorAll('.carousel-track .img-placeholder');
        const totalSlides = slides.length;

        currentIndex += direction;

        // Reiniciar al inicio o final si se sale del rango
        if (currentIndex >= totalSlides) {
            currentIndex = 0;
        } else if (currentIndex < 0) {
            currentIndex = totalSlides - 1;
        }

        // Mover el carrusel
        const offset = -currentIndex * 100;
        track.style.transform = `translateX(${offset}%)`;
    }

    // Opcional: Auto-reproducción cada 5 segundos
    setInterval(() => moveSlide(1), 5000);