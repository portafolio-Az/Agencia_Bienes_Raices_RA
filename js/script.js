// ===== MENÚ HAMBURGUESA =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer clic en enlaces
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===== SCROLL REVEAL =====
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

reveals.forEach(reveal => revealObserver.observe(reveal));

// ===== FILTROS DE PROPIEDADES =====
const filterButtons = document.querySelectorAll('.filter-btn');
const propertyCards = document.querySelectorAll('.property-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remover clase active de todos
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const filter = button.getAttribute('data-filter');
        
        propertyCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
                // Animación fade in
                card.style.animation = 'fadeInUp 0.5s ease';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ===== SLIDER DE PROPIEDADES PREMIUM =====
const sliderTrack = document.getElementById('sliderTrack');
const sliderPrev = document.getElementById('sliderPrev');
const sliderNext = document.getElementById('sliderNext');
let sliderIndex = 0;
const sliderItems = document.querySelectorAll('.slider-item');
const itemWidth = sliderItems[0].offsetWidth + 30; // incluye gap
const visibleItems = 3;
const totalSliderItems = sliderItems.length;

function updateSlider() {
    sliderTrack.style.transform = `translateX(-${sliderIndex * itemWidth}px)`;
}

sliderNext.addEventListener('click', () => {
    if (sliderIndex < totalSliderItems - visibleItems) {
        sliderIndex++;
    } else {
        sliderIndex = 0; // loop
    }
    updateSlider();
});

sliderPrev.addEventListener('click', () => {
    if (sliderIndex > 0) {
        sliderIndex--;
    } else {
        sliderIndex = totalSliderItems - visibleItems;
    }
    updateSlider();
});

// ===== TESTIMONIALS CAROUSEL =====
const testimonialTrack = document.getElementById('testimonialTrack');
const testimonialDots = document.querySelectorAll('#testimonialDots .dot');
let testimonialIndex = 0;
const testimonialSlides = document.querySelectorAll('.testimonial-card').length / 2; // duplicados

function updateTestimonial(index) {
    if (index >= testimonialSlides) index = 0;
    if (index < 0) index = testimonialSlides - 1;
    testimonialTrack.style.transform = `translateX(-${index * 100}%)`;
    
    testimonialDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    
    testimonialIndex = index;
}

let testimonialAuto = setInterval(() => {
    testimonialIndex = (testimonialIndex + 1) % testimonialSlides;
    updateTestimonial(testimonialIndex);
}, 5000);

testimonialDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        clearInterval(testimonialAuto);
        updateTestimonial(index);
        testimonialAuto = setInterval(() => {
            testimonialIndex = (testimonialIndex + 1) % testimonialSlides;
            updateTestimonial(testimonialIndex);
        }, 5000);
    });
});

// ===== BÚSQUEDA DE PROPIEDADES (simulada) =====
const searchForm = document.getElementById('propertySearch');

searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const city = document.getElementById('city').value;
    const type = document.getElementById('propertyType').value;
    const price = document.getElementById('priceRange').value;
    
    // Aquí se conectaría con una API real
    alert(`Buscando propiedades en ${city || 'todas las ciudades'}...`);
});

// ===== SCROLL SUAVE PARA ANCLAS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});