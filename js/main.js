// Apple Global Navigation Mega Menu & Cinema Carousel Controllers

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initCarousel();
    initFooterAccordion();
});

// --- Mega Menu Navigation ---
function initNavigation() {
    const globalNav = document.getElementById('global-nav');
    const dropdownPanel = document.getElementById('nav-dropdown-panel');
    const dropdownContent = document.getElementById('dropdown-content');
    const navOverlay = document.getElementById('nav-overlay');
    const menuTrigger = document.getElementById('menu-trigger');
    
    // Dropdown Data Database
    const menuData = {
        store: {
            title: "探索商店",
            links: ["选购最新产品", "Mac", "iPad", "iPhone", "Apple Watch", "Apple Vision Pro", "配件"],
            secTitle: "快速链接",
            secLinks: ["查找零售店", "订单状态", "分期付款", "折抵换购"]
        },
        mac: {
            title: "探索 Mac",
            links: ["选购 Mac", "MacBook Air", "MacBook Pro", "MacBook Neo", "iMac", "Mac mini", "Mac Studio", "显示器"],
            secTitle: "Mac 相关",
            secLinks: ["Mac 支持", "macOS Sequoia", "商务选购", "高校选购"]
        },
        ipad: {
            title: "探索 iPad",
            links: ["选购 iPad", "iPad Pro", "iPad Air", "iPad", "iPad mini", "Apple Pencil", "键盘"],
            secTitle: "iPad 相关",
            secLinks: ["iPad 支持", "iPadOS 18", "教育专区"]
        },
        iphone: {
            title: "探索 iPhone",
            links: ["选购 iPhone", "iPhone 16 Pro", "iPhone 16", "iPhone 15", "iPhone SE"],
            secTitle: "iPhone 相关",
            secLinks: ["折抵换购", "Apple Intelligence", "iOS 18", "iPhone 支持"]
        },
        watch: {
            title: "探索 Watch",
            links: ["选购 Apple Watch", "Apple Watch Series 11", "Apple Watch Ultra 2", "Apple Watch SE", "表带"],
            secTitle: "Watch 相关",
            secLinks: ["Apple Watch 支持", "watchOS 11", "健身与健康"]
        },
        vision: {
            title: "探索 Vision",
            links: ["选购 Apple Vision Pro", "预约演示会", "配件", "技术规格"],
            secTitle: "Vision 相关",
            secLinks: ["Vision 支持", "visionOS 2", "开发者平台"]
        },
        airpods: {
            title: "探索 AirPods",
            links: ["选购 AirPods", "AirPods 4", "AirPods Pro 3", "AirPods Max", "对比所有型号"],
            secTitle: "AirPods 相关",
            secLinks: ["AirPods 支持", "聆听体验", "Apple Music"]
        },
        entertainment: {
            title: "探索娱乐",
            links: ["Apple TV+", "Apple Music", "Apple Arcade", "Apple Podcasts", "Apple Store", "App Store"],
            secTitle: "娱乐支持",
            secLinks: ["Apple ID 账户", "充值礼品卡", "家庭共享"]
        },
        support: {
            title: "技术支持与服务",
            links: ["iPhone 支持", "Mac 支持", "iPad 支持", "Apple ID 密码", "维修与服务"],
            secTitle: "自助工具",
            secLinks: ["查找零售店 Genius", "Apple Support App", "保修状态查询"]
        }
    };

    let activeTimeout = null;

    // Hover detection for desktop
    const navItems = document.querySelectorAll('.nav-item a[data-dropdown]');
    
    navItems.forEach(item => {
        item.addEventListener('mouseenter', (e) => {
            if (window.innerWidth <= 734) return; // Ignore on mobile
            
            clearTimeout(activeTimeout);
            const key = e.target.getAttribute('data-dropdown');
            renderDropdown(key);
            
            globalNav.classList.add('dropdown-active');
        });
    });

    // Close panel on mouse leave global-nav area
    globalNav.addEventListener('mouseleave', () => {
        if (window.innerWidth <= 734) return;
        activeTimeout = setTimeout(() => {
            globalNav.classList.remove('dropdown-active');
        }, 300);
    });

    dropdownPanel.addEventListener('mouseenter', () => {
        clearTimeout(activeTimeout);
    });

    dropdownPanel.addEventListener('mouseleave', () => {
        if (window.innerWidth <= 734) return;
        activeTimeout = setTimeout(() => {
            globalNav.classList.remove('dropdown-active');
        }, 300);
    });

    // Close on overlay click
    navOverlay.addEventListener('click', () => {
        globalNav.classList.remove('dropdown-active');
        globalNav.classList.remove('menu-open');
    });

    // Mobile Hamburger Toggle
    menuTrigger.addEventListener('click', () => {
        globalNav.classList.toggle('menu-open');
        globalNav.classList.remove('dropdown-active');
    });

    // Render Dropdown Content Dynamically
    function renderDropdown(key) {
        const data = menuData[key];
        if (!data) return;

        let primaryLinksHtml = '';
        data.links.forEach(link => {
            primaryLinksHtml += `<li><a href="#">${link}</a></li>`;
        });

        let secondaryLinksHtml = '';
        data.secLinks.forEach(link => {
            secondaryLinksHtml += `<li><a href="#">${link}</a></li>`;
        });

        dropdownContent.innerHTML = `
            <div class="dropdown-col">
                <h4>${data.title}</h4>
                <ul class="dropdown-links">${primaryLinksHtml}</ul>
            </div>
            <div class="dropdown-col">
                <h4>${data.secTitle}</h4>
                <ul class="dropdown-links secondary">${secondaryLinksHtml}</ul>
            </div>
            <div class="dropdown-col">
                <h4>更多探索</h4>
                <ul class="dropdown-links secondary">
                    <li><a href="#">查找 Apple 授权专营店</a></li>
                    <li><a href="#">获取选购协助</a></li>
                </ul>
            </div>
        `;
    }
}

// --- Apple TV+ Cinema Sliding Carousel ---
function initCarousel() {
    const track = document.getElementById('carousel-track');
    const slides = Array.from(document.querySelectorAll('.carousel-slide'));
    const dots = Array.from(document.querySelectorAll('.carousel-dot'));
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    
    let currentIndex = 0;
    let autoPlayInterval = null;
    
    const slideWidth = 740;
    const gap = 24;

    function updateCarousel(index) {
        // Handle boundary wrap-around
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        
        currentIndex = index;

        // Shift Track
        const shiftX = -(currentIndex * (slideWidth + gap));
        track.style.transform = `translateX(${shiftX}px)`;

        // Update active class on slides
        slides.forEach((slide, i) => {
            if (i === currentIndex) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });

        // Update dots active state
        dots.forEach((dot, i) => {
            if (i === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    // Nav arrows
    prevBtn.addEventListener('click', () => {
        resetAutoPlay();
        updateCarousel(currentIndex - 1);
    });

    nextBtn.addEventListener('click', () => {
        resetAutoPlay();
        updateCarousel(currentIndex + 1);
    });

    // Nav Dots
    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            resetAutoPlay();
            updateCarousel(i);
        });
    });

    // Auto-Play Feature
    function startAutoPlay() {
        autoPlayInterval = setInterval(() => {
            updateCarousel(currentIndex + 1);
        }, 5000); // Shift every 5s
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    function resetAutoPlay() {
        stopAutoPlay();
        startAutoPlay();
    }

    // Pause on Hover (Cinema experience)
    const viewport = document.querySelector('.carousel-viewport');
    viewport.addEventListener('mouseenter', stopAutoPlay);
    viewport.addEventListener('mouseleave', startAutoPlay);

    // Init
    updateCarousel(0);
    startAutoPlay();
}

// --- Mobile Footer Accordion ---
function initFooterAccordion() {
    const titles = document.querySelectorAll('.footer-col-title');
    
    titles.forEach(title => {
        title.addEventListener('click', () => {
            if (window.innerWidth > 734) return; // Desktop uses hover-grid, skip click
            
            const parent = title.parentElement;
            parent.classList.toggle('active');
        });
    });
}
