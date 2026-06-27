// Apple Scroll Reveal & Scroll-Driven Parallax Engine

document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initParallaxScroll();
    initSiriGlowScroll();
});

// --- Fade-in & Slide-up Reveal on Scroll ---
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const observerOptions = {
        root: null, // Viewport
        threshold: 0.15, // Trigger when 15% visible
        rootMargin: "0px 0px -50px 0px" // Slight delay offset
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        observer.observe(el);
    });
}

// --- Parallax Zoom on Flagship Hero Product Images ---
function initParallaxScroll() {
    const heroSections = document.querySelectorAll('.section-hero');
    let ticking = false;

    function updateParallax() {
        heroSections.forEach(section => {
            const img = section.querySelector('.tile-image-wrapper img');
            if (!img) return;

            const rect = section.getBoundingClientRect();
            const sectionHeight = rect.height;
            const viewportHeight = window.innerHeight;

            // Check if section is visible in viewport
            if (rect.top < viewportHeight && rect.bottom > 0) {
                // Calculate percentage of section scrolled (0.0 to 1.0)
                const scrollPercent = (viewportHeight - rect.top) / (viewportHeight + sectionHeight);
                
                // Parallax scaling effect (ranges from scale 1.0 to 1.04)
                const scale = 1.0 + (scrollPercent * 0.04);
                
                // Parallax translate offset
                const translate = (scrollPercent - 0.5) * -30;

                img.style.transform = `scale(${scale}) translateY(${translate}px)`;
            }
        });
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
        }
    });
}

// --- Siri Glow Apple Intelligence Scroll-Driven Effect ---
function initSiriGlowScroll() {
    const aiSection = document.getElementById('ai-section');
    const glowBall = aiSection ? aiSection.querySelector('.ai-siri-canvas-wrapper') : null;
    
    if (!aiSection || !glowBall) return;

    const observerOptions = {
        root: null,
        threshold: 0.25 // Trigger active glow when 25% of section is visible
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                aiSection.classList.add('glow-active');
            } else {
                aiSection.classList.remove('glow-active');
            }
        });
    }, observerOptions);

    observer.observe(aiSection);

    // Scroll-driven Siri glow scale and rotation
    window.addEventListener('scroll', () => {
        const rect = aiSection.getBoundingClientRect();
        const viewportHeight = window.innerHeight;

        if (rect.top < viewportHeight && rect.bottom > 0) {
            // Scroll progression within the AI section (0.0 to 1.0)
            const progress = (viewportHeight - rect.top) / (viewportHeight + rect.height);
            
            // Adjust siri glow ball scale, rotation based on progress
            const scale = 0.8 + (progress * 0.4);
            const rotate = progress * 360;

            glowBall.style.transform = `scale(${scale}) rotate(${rotate}deg)`;
        }
    });
}

