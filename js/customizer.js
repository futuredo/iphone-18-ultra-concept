// Apple iPhone 16 Pro Interactive Configurator Controller

document.addEventListener('DOMContentLoaded', () => {
    initCustomizer();
});

function initCustomizer() {
    const previewImg = document.getElementById('iphone-preview');
    const previewGlow = document.getElementById('preview-glow');
    const colorDots = document.querySelectorAll('.color-dot');
    const specCards = document.querySelectorAll('.spec-card');
    const priceValue = document.getElementById('price-value');
    const buyBtn = document.getElementById('buy-action-btn');
    const cartBadge = document.getElementById('cart-badge');
    
    let cartCount = 0;
    
    // Angle tracking variables for concentric dial micro-interaction
    let currentAngle = 0;
    let targetAngle = 0;
    let displayAngle = 0;
    let angleAnimationId = null;

    function animateAngle(newAngle) {
        targetAngle = newAngle;
        
        if (angleAnimationId) {
            cancelAnimationFrame(angleAnimationId);
        }
        
        const angleText = document.querySelector('.metric-angle');
        if (!angleText) return;
        
        const duration = 1200; // Synchronize with the 1.2s CSS transition on .customizer-platform
        const startTime = performance.now();
        const startAngle = displayAngle;
        
        function update(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Premium smooth cubic ease-out curve
            const ease = 1 - Math.pow(1 - progress, 3);
            displayAngle = startAngle + (targetAngle - startAngle) * ease;
            
            angleText.textContent = `${displayAngle.toFixed(2)}°`;
            
            if (progress < 1) {
                angleAnimationId = requestAnimationFrame(update);
            } else {
                displayAngle = targetAngle;
                angleText.textContent = `${targetAngle.toFixed(2)}°`;
            }
        }
        
        angleAnimationId = requestAnimationFrame(update);
    }
    
    // Generate 72 precision ticks inside the mechanical dial platform
    const ticksContainer = document.querySelector('.platform-ticks');
    if (ticksContainer) {
        ticksContainer.innerHTML = '';
        for (let i = 0; i < 72; i++) {
            const tick = document.createElement('div');
            tick.className = 'tick';
            tick.style.transform = `rotate(${i * 5}deg) translateY(-148px) rotateX(90deg)`;
            ticksContainer.appendChild(tick);
        }
    }
    
    // Premium, realistic metallic tints instead of extreme shifts
    const colorConfigs = {
        cyan: {
            img: 'images/iphone_18_ultra_hero.png',
            filter: 'drop-shadow(0 0 15px rgba(0, 195, 255, 0.12)) saturate(0.6) hue-rotate(190deg) brightness(0.95) contrast(1.02)',
            glow: 'radial-gradient(circle, rgba(0, 195, 255, 0.15) 0%, rgba(0,0,0,0) 70%)'
        },
        obsidian: {
            img: 'images/iphone_18_ultra_hero.png',
            filter: 'drop-shadow(0 0 15px rgba(255, 255, 255, 0.05)) grayscale(100%) brightness(0.35) contrast(1.02)',
            glow: 'radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, rgba(0,0,0,0) 70%)'
        },
        gold: {
            img: 'images/iphone_18_ultra_hero.png',
            filter: 'drop-shadow(0 0 15px rgba(238, 203, 140, 0.15)) sepia(45%) saturate(1.1) hue-rotate(345deg) brightness(0.98) contrast(1.02)',
            glow: 'radial-gradient(circle, rgba(238, 203, 140, 0.18) 0%, rgba(0,0,0,0) 70%)'
        },
        silver: {
            img: 'images/iphone_18_ultra_hero.png',
            filter: 'drop-shadow(0 0 15px rgba(255, 255, 255, 0.1)) grayscale(100%) brightness(1.0) contrast(1.02)',
            glow: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, rgba(0,0,0,0) 70%)'
        }
    };

    // Initialize default specular shine mask & filter
    const shine = document.getElementById('specular-shine');
    if (shine) {
        shine.style.webkitMaskImage = `url('images/iphone_18_ultra_hero.png')`;
        shine.style.maskImage = `url('images/iphone_18_ultra_hero.png')`;
    }
    if (previewImg && colorConfigs.cyan) {
        previewImg.style.filter = colorConfigs.cyan.filter;
    }

    // Color Pick Trigger
    colorDots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            // Remove active class from all dots
            colorDots.forEach(d => d.classList.remove('active'));
            
            // Add active class to clicked dot
            dot.classList.add('active');
            
            const color = dot.getAttribute('data-color');
            const config = colorConfigs[color];
            
            if (config) {
                // Rotate the customizer platform base dial dynamically by an extra 90°
                currentAngle += 90;
                const platform = document.querySelector('.customizer-platform');
                if (platform) {
                    platform.style.transform = `rotateX(72deg) translateZ(-50px) rotateZ(${currentAngle}deg)`;
                }
                animateAngle(currentAngle);

                // Apply spatial disassembly effect
                const container = document.querySelector('.iphone-img-container');
                if (container) {
                    container.classList.remove('disassembling');
                    void container.offsetWidth; // Force reflow
                    container.classList.add('disassembling');
                }

                // Apply smooth transitional animation
                previewImg.style.opacity = '0.3';
                previewImg.style.transform = 'scale(0.98)';
                
                // Trigger specular metallic sweep flare
                if (shine) {
                    shine.style.webkitMaskImage = `url('${config.img}')`;
                    shine.style.maskImage = `url('${config.img}')`;
                    shine.classList.remove('animate-shine');
                    void shine.offsetWidth; // Force reflow
                    shine.classList.add('animate-shine');
                }
                
                setTimeout(() => {
                    previewImg.src = config.img;
                    previewImg.style.filter = config.filter;
                    previewGlow.style.background = config.glow;
                    previewImg.style.opacity = '1';
                    previewImg.style.transform = 'scale(1)';
                }, 200);
            }
        });
    });

    // Storage pick trigger
    specCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove active class from all storage options
            specCards.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked storage option
            card.classList.add('active');
            
            const price = card.getAttribute('data-price');
            
            // Animate price update
            priceValue.style.transform = 'translateY(-5px)';
            priceValue.style.opacity = '0.7';
            
            setTimeout(() => {
                priceValue.textContent = `RMB ${parseInt(price).toLocaleString()}`;
                priceValue.style.transform = 'translateY(0)';
                priceValue.style.opacity = '1';
            }, 150);
        });
    });

    // "Add to Bag" click animation & cart badge updates
    buyBtn.addEventListener('click', () => {
        // Increment cart count
        cartCount++;
        cartBadge.textContent = cartCount;
        
        // Show badge
        cartBadge.style.display = 'flex';
        
        // Button Micro-animation feedback
        buyBtn.textContent = '已加入购物袋 ✓';
        buyBtn.style.backgroundColor = '#34c759'; // Apple success green
        buyBtn.style.transform = 'scale(1.05)';
        
        // Ripple effect on cart icon
        const cartIcon = document.getElementById('cart-icon');
        cartIcon.style.transform = 'scale(1.3)';
        cartIcon.style.color = '#0066cc';
        
        setTimeout(() => {
            cartIcon.style.transform = 'scale(1)';
            cartIcon.style.color = '';
        }, 300);

        setTimeout(() => {
            buyBtn.textContent = '加入购物袋';
            buyBtn.style.backgroundColor = '';
            buyBtn.style.transform = '';
        }, 1800);
    });
}
