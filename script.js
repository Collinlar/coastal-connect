document.addEventListener('DOMContentLoaded', () => {
    
    // Custom Cursor
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Add a slight delay for drag effect on outline
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Audio Toggle
    const audioBtn = document.getElementById('audio-toggle');
    const bgAudio = document.getElementById('bg-audio');
    const iconPlay = document.querySelector('.icon-play');
    const iconMute = document.querySelector('.icon-mute');
    const audioLabel = document.querySelector('.audio-label');

    audioBtn.addEventListener('click', () => {
        if (bgAudio.paused) {
            bgAudio.play();
            iconPlay.classList.add('hidden');
            iconMute.classList.remove('hidden');
            audioLabel.textContent = "Sound Off";
        } else {
            bgAudio.pause();
            iconPlay.classList.remove('hidden');
            iconMute.classList.add('hidden');
            audioLabel.textContent = "Sound On";
        }
    });

    // Carousel Mockup (Basic)
    const items = document.querySelectorAll('.carousel-item');
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    let currentIndex = 0;

    function updateCarousel() {
        items.forEach((item, index) => {
            if (index === currentIndex) {
                item.classList.add('active');
                item.style.display = 'block';
            } else {
                item.classList.remove('active');
                item.style.display = 'none'; // Simple swap for now
            }
        });
    }

    // Initialize display
    updateCarousel();

    if(nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % items.length;
            updateCarousel();
        });

        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + items.length) % items.length;
            updateCarousel();
        });
    }

    // Scroll Reveal (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section-title, .section-desc, .about-visual').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add class for revealed items
    const style = document.createElement('style');
    style.innerHTML = `
        .revealed { opacity: 1 !important; transform: translateY(0) !important; }
    `;
    document.head.appendChild(style);
});
