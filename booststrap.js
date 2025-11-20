
class HistoriaSlider {
    constructor() {
        this.slides = document.querySelectorAll('.historia-slide');
        this.dots = document.querySelectorAll('.dot');
        this.prevBtn = document.querySelector('.nav-btn.prev');
        this.nextBtn = document.querySelector('.nav-btn.next');
        this.fundo = document.querySelector('.historia-fundo');
        this.curiosidades = document.querySelectorAll('.curiosidade-card');
        this.currentSlide = 0;
        this.isTransitioning = false;
        
        this.init();
    }

    init() {
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());

        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prevSlide();
            if (e.key === 'ArrowRight') this.nextSlide();
        });

        this.addTouchSupport();

        this.updateSlide(0);
    }

    prevSlide() {
        if (this.isTransitioning) return;
        
        const newIndex = this.currentSlide === 0 
            ? this.slides.length - 1 
            : this.currentSlide - 1;
        
        this.goToSlide(newIndex);
    }

    nextSlide() {
        if (this.isTransitioning) return;
        
        const newIndex = this.currentSlide === this.slides.length - 1 
            ? 0 
            : this.currentSlide + 1;
        
        this.goToSlide(newIndex);
    }

    goToSlide(index) {
        if (this.isTransitioning || index === this.currentSlide) return;
        
        this.isTransitioning = true;
        
        this.slides[this.currentSlide].classList.remove('active');
        this.dots[this.currentSlide].classList.remove('active');
        if (this.curiosidades[this.currentSlide]) {
            this.curiosidades[this.currentSlide].classList.remove('active');
        }
        
        this.currentSlide = index;
        
        this.slides[this.currentSlide].classList.add('active');
        this.dots[this.currentSlide].classList.add('active');
        if (this.curiosidades[this.currentSlide]) {
            this.curiosidades[this.currentSlide].classList.add('active');
        }
        
        this.updateBackground();
        
        setTimeout(() => {
            this.isTransitioning = false;
        }, 1000);
    }

    updateSlide(index) {
        this.slides.forEach((slide, i) => {
            if (i === index) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });

        this.dots.forEach((dot, i) => {
            if (i === index) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });

        this.curiosidades.forEach((curiosidade, i) => {
            if (i === index) {
                curiosidade.classList.add('active');
            } else {
                curiosidade.classList.remove('active');
            }
        });

        this.updateBackground();
    }

    updateBackground() {
        const currentSlideElement = this.slides[this.currentSlide];
        const bgImage = currentSlideElement.getAttribute('data-bg');
        
        if (bgImage) {
            this.fundo.style.backgroundImage = `url('${bgImage}')`;
        }
    }

    addTouchSupport() {
        let startX = 0;
        let endX = 0;

        this.fundo.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        }, { passive: true });

        this.fundo.addEventListener('touchmove', (e) => {
            endX = e.touches[0].clientX;
        }, { passive: true });

        this.fundo.addEventListener('touchend', () => {
            const diff = startX - endX;
            const threshold = 50; 

            if (Math.abs(diff) > threshold) {
                if (diff > 0) {
                    
                    this.nextSlide();
                } else {
                    
                    this.prevSlide();
                }
            }

            
            startX = 0;
            endX = 0;
        });
    }
}


document.addEventListener('DOMContentLoaded', () => {
    new HistoriaSlider();
});


const preloadImages = () => {
    const slides = document.querySelectorAll('.historia-slide');
    slides.forEach(slide => {
        const bgImage = slide.getAttribute('data-bg');
        if (bgImage) {
            const img = new Image();
            img.src = bgImage;
        }
    });
};

preloadImages();