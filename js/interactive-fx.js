// Apple Clone Master-Level Interactive Visual Effects Engine

document.addEventListener('DOMContentLoaded', () => {
    initNavIndicator();
    initSiriCanvas();
    init3DTilt();
    initTextReveal();
    initSpaceParticles();
    initInteractiveParallax();
    initSiriCockpit();
});

// --- 升级 1: 导航栏平滑滑轨光影指示器 ---
function initNavIndicator() {
    const navActiveLine = document.getElementById('nav-active-line');
    const navItems = document.querySelectorAll('.nav-item a[data-dropdown]');
    const navContainer = document.querySelector('.nav-container');
    const globalNav = document.getElementById('global-nav');
    
    if (!navActiveLine || !navContainer) return;

    navItems.forEach(item => {
        item.addEventListener('mouseenter', (e) => {
            if (window.innerWidth <= 734) return; // 移动端跳过
            
            const rect = e.target.getBoundingClientRect();
            const containerRect = navContainer.getBoundingClientRect();
            const relativeLeft = rect.left - containerRect.left;
            
            navActiveLine.style.left = `${relativeLeft}px`;
            navActiveLine.style.width = `${rect.width}px`;
            navActiveLine.style.transform = 'scaleX(1)';
            navActiveLine.style.opacity = '1';
        });
    });

    globalNav.addEventListener('mouseleave', () => {
        navActiveLine.style.transform = 'scaleX(0)';
        navActiveLine.style.opacity = '0';
    });
}

// --- 升级 2: Siri 有机流体波形 Canvas 动画 ---
function initSiriCanvas() {
    const canvas = document.getElementById('siri-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const aiSection = document.getElementById('ai-section');

    let width = canvas.width = 320;
    let height = canvas.height = 320;

    let phase = 0;
    let hoverIntensity = 0;
    let targetHoverIntensity = 0;

    // Siri 奢华多层光影配置 (香槟金、星云银、暖白、金沙)
    const waveLayers = [
        { color: 'rgba(238, 203, 140, 0.5)', speed: 0.05, freqMult: 3, ampMult: 15, offset: 0 },
        { color: 'rgba(227, 228, 230, 0.45)', speed: 0.03, freqMult: 4, ampMult: 12, offset: Math.PI / 2 },
        { color: 'rgba(255, 255, 255, 0.4)', speed: 0.07, freqMult: 5, ampMult: 10, offset: Math.PI },
        { color: 'rgba(230, 207, 182, 0.35)', speed: 0.02, freqMult: 2, ampMult: 8, offset: Math.PI * 1.5 }
    ];

    // 监听鼠标在 AI 区块移动，根据距离感应增强 Siri 波动活性
    aiSection.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        
        const dx = mouseX - width / 2;
        const dy = mouseY - height / 2;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        // 350px 范围内产生磁性活性扰动
        const maxDist = 350;
        if (distance < maxDist) {
            targetHoverIntensity = (1 - distance / maxDist) * 1.6;
        } else {
            targetHoverIntensity = 0;
        }
    });

    aiSection.addEventListener('mouseleave', () => {
        targetHoverIntensity = 0;
    });

    function draw() {
        ctx.clearRect(0, 0, width, height);
        ctx.globalCompositeOperation = 'screen';
        
        // 缓动平滑 hover 强度
        hoverIntensity += (targetHoverIntensity - hoverIntensity) * 0.1;
        
        phase += 0.025 + hoverIntensity * 0.015;
        
        const centerX = width / 2;
        const centerY = height / 2;
        const baseRadius = 75 + hoverIntensity * 22 + Math.sin(phase * 0.5) * 6;

        waveLayers.forEach(wave => {
            ctx.beginPath();
            ctx.strokeStyle = wave.color;
            ctx.lineWidth = 2.5 + hoverIntensity * 2;
            
            // 极坐标绘制环形正弦干涉图样 (Siri 炫彩呼吸球)
            for (let angle = 0; angle <= Math.PI * 2 + 0.1; angle += 0.04) {
                const sineComponent = Math.sin(angle * wave.freqMult + phase * wave.speed * 20 + wave.offset);
                const noise = sineComponent * wave.ampMult * (0.4 + hoverIntensity * 1.2);
                
                const r = baseRadius + noise;
                const x = centerX + Math.cos(angle) * r;
                const y = centerY + Math.sin(angle) * r;
                
                if (angle === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            
            ctx.closePath();
            ctx.stroke();
            
            // 极细彩色内发光
            const grad = ctx.createRadialGradient(centerX, centerY, baseRadius * 0.2, centerX, centerY, baseRadius * 1.4);
            grad.addColorStop(0, wave.color.replace(/[\d.]+\)$/, '0.04)'));
            grad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = grad;
            ctx.fill();
        });
        
        requestAnimationFrame(draw);
    }
    
    draw();
}

// --- 升级 3: 3D Tilt 卡片三维重力感倾斜与随动高光 ---
function init3DTilt() {
    const tiltCards = document.querySelectorAll('.carousel-slide, .promo-grid .tile-wrapper');
    
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            if (window.innerWidth <= 734) {
                card.style.transform = '';
                return; 
            }
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; 
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // 倾斜角度：在横纵方向最大倾斜 8.5 度
            const tiltY = ((x - centerX) / centerX) * 8.5; 
            const tiltX = -((y - centerY) / centerY) * 8.5;
            
            card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.025)`;
            
            // 创建并更新反光膜 (specular gloss)
            let specular = card.querySelector('.card-specular');
            if (!specular) {
                specular = document.createElement('div');
                specular.className = 'card-specular';
                specular.style.position = 'absolute';
                specular.style.top = '0';
                specular.style.left = '0';
                specular.style.width = '100%';
                specular.style.height = '100%';
                specular.style.pointerEvents = 'none';
                specular.style.zIndex = '4';
                specular.style.mixBlendMode = 'overlay';
                specular.style.borderRadius = 'inherit';
                card.appendChild(specular);
            }
            
            specular.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0) 70%)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
            const specular = card.querySelector('.card-specular');
            if (specular) {
                specular.style.background = 'none';
            }
        });
    });
}

// --- 升级 5: 滚动驱动文本字级发光卷轴显现 ---
function initTextReveal() {
    const revealBlock = document.querySelector('.ai-desc-block');
    
    function revealOnScroll() {
        if (!revealBlock) return;
        
        const rect = revealBlock.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        
        if (rect.top < viewportHeight && rect.bottom > 0) {
            // 当文本块处于屏幕中下段时激活字级渐亮
            const startScrollY = viewportHeight * 0.9;
            const endScrollY = viewportHeight * 0.45;
            
            const progress = (startScrollY - rect.top) / (startScrollY - endScrollY);
            const percentage = Math.min(Math.max(progress * 100, 0), 100);
            
            revealBlock.style.setProperty('--text-reveal', `${percentage}%`);
        }
    }
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // 触发首帧
}

// --- 升级 6: 太空量子丝绸流线与引力场物理引擎 ---
function initSpaceParticles() {
    const canvas = document.getElementById('space-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    let mouse = { x: -1000, y: -1000 };

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = -1000;
        mouse.y = -1000;
    });

    // Quantum Silk thread model
    class SilkThread {
        constructor(yRatio, color, speed, amplitude, segmentCount) {
            this.yRatio = yRatio;
            this.color = color;
            this.speed = speed;
            this.amplitude = amplitude;
            this.segmentCount = segmentCount;
            this.points = [];
            this.initPoints();
        }

        initPoints() {
            this.points = [];
            for (let i = 0; i <= this.segmentCount; i++) {
                const px = (width / this.segmentCount) * i;
                const py = height * this.yRatio;
                this.points.push({
                    x: px,
                    y: py,
                    baseX: px,
                    baseY: py,
                    vx: 0,
                    vy: 0,
                    phase: Math.random() * Math.PI * 2
                });
            }
        }

        resize() {
            this.points.forEach((p, i) => {
                p.baseX = (width / this.segmentCount) * i;
                p.baseY = height * this.yRatio;
                if (p.x === 0 || p.x > width) p.x = p.baseX;
                p.y = p.baseY;
            });
        }

        update() {
            this.points.forEach((p, idx) => {
                p.phase += this.speed;
                // Base harmonic sine movement
                const currentBaseY = p.baseY + Math.sin(p.phase + idx * 0.4) * this.amplitude;

                // Mouse spatial distortion
                let targetX = p.baseX;
                let targetY = currentBaseY;

                if (mouse.x > 0) {
                    const dx = mouse.x - p.x;
                    const dy = mouse.y - p.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 260) {
                        // Elastic warp force
                        const force = (1 - dist / 260) * 90;
                        const angle = Math.atan2(dy, dx);
                        targetY -= Math.sin(angle) * force;
                        targetX -= Math.cos(angle) * force * 0.4;
                    }
                }

                // Spring back physics
                const stiffness = 0.06;
                const damping = 0.88;

                const ax = (targetX - p.x) * stiffness;
                const ay = (targetY - p.y) * stiffness;

                p.vx = (p.vx + ax) * damping;
                p.vy = (p.vy + ay) * damping;

                p.x += p.vx;
                p.y += p.vy;
            });
        }

        draw() {
            ctx.beginPath();
            ctx.strokeStyle = this.color;
            ctx.lineWidth = 1.2;

            ctx.moveTo(this.points[0].x, this.points[0].y);
            for (let i = 0; i < this.points.length - 1; i++) {
                const p1 = this.points[i];
                const p2 = this.points[i + 1];
                const xc = (p1.x + p2.x) / 2;
                const yc = (p1.y + p2.y) / 2;
                ctx.quadraticCurveTo(p1.x, p1.y, xc, yc);
            }
            ctx.lineTo(this.points[this.points.length - 1].x, this.points[this.points.length - 1].y);
            ctx.stroke();
        }
    }

    // Slow stars drifting for background depth
    class Star {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 1.2 + 0.3;
            this.speed = Math.random() * 0.15 + 0.05;
            this.alpha = Math.random() * 0.4 + 0.1;
        }

        update() {
            this.y -= this.speed;
            if (this.y < 0) {
                this.y = height;
                this.x = Math.random() * width;
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
            ctx.fill();
        }
    }

    const threads = [
        new SilkThread(0.2, 'rgba(238, 203, 140, 0.08)', 0.008, 40, 14),
        new SilkThread(0.4, 'rgba(255, 255, 255, 0.06)', 0.006, 50, 12),
        new SilkThread(0.6, 'rgba(230, 207, 182, 0.07)', 0.007, 45, 14),
        new SilkThread(0.8, 'rgba(200, 200, 210, 0.05)', 0.005, 35, 12)
    ];

    const stars = [];
    const starCount = window.innerWidth <= 734 ? 20 : 50; // Fewer stars on mobile
    for (let i = 0; i < starCount; i++) {
        stars.push(new Star());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        // Draw slow starry background
        stars.forEach(s => {
            s.update();
            s.draw();
        });

        // Draw flowing elastic threads
        threads.forEach(t => {
            t.update();
            t.draw();
        });

        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        threads.forEach(t => t.resize());
    });
}

// --- 升级 7: 多维视差景深 (Multi-Plane Parallax Depth) ---
function initInteractiveParallax() {
    const sections = document.querySelectorAll('.section-hero');
    if (window.innerWidth <= 734) return; // 移动端跳过

    sections.forEach(section => {
        const content = section.querySelector('.tile-content');
        const imgWrapper = section.querySelector('.tile-image-wrapper');
        const bgGlow = section.querySelector('.tile-image-bg-glow');

        section.addEventListener('mousemove', (e) => {
            const rect = section.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // 位移偏差计算
            const dx = (x - centerX) / centerX;
            const dy = (y - centerY) / centerY;

            // 前景文案：向鼠标方向移动
            if (content) {
                content.style.transform = `translateX(${dx * 20}px) translateY(${dy * 20}px) translateZ(35px)`;
            }

            // 中景设备：朝鼠标相反方向轻微移动
            if (imgWrapper) {
                imgWrapper.style.transform = `translateX(${-dx * 12}px) translateY(${-dy * 12}px) translateZ(15px)`;
            }

            // 背景极光发光层：朝相反方向微弱漂移
            if (bgGlow) {
                bgGlow.style.transform = `translate(calc(-50% + ${-dx * 8}px), calc(-50% + ${-dy * 8}px)) scale(1.05)`;
            }
        });

        section.addEventListener('mouseleave', () => {
            if (content) content.style.transform = '';
            if (imgWrapper) imgWrapper.style.transform = '';
            if (bgGlow) bgGlow.style.transform = '';
        });
    });
}

// --- 升级 8: Siri 未来智能全息控制舱 ---
function initSiriCockpit() {
    const trigger = document.getElementById('siri-cockpit-trigger');
    const cockpit = document.getElementById('siri-ai-cockpit');
    const closeBtn = document.getElementById('hud-panel-close');
    const chatHistory = document.getElementById('hud-chat-history');
    const actionBtns = document.querySelectorAll('.hud-btn');
    const canvas = document.getElementById('siri-cockpit-orb');

    if (!trigger || !cockpit || !canvas) return;

    // Siri 智慧球 Canvas 动画
    const ctx = canvas.getContext('2d');
    let width = canvas.width = 65;
    let height = canvas.height = 65;
    let time = 0;

    function drawOrb() {
        ctx.clearRect(0, 0, width, height);
        time += 0.05;

        const cx = width / 2;
        const cy = height / 2;

        ctx.globalCompositeOperation = 'screen';

        // 绘制三层彩色流体层 (红橙、紫蓝、青绿)
        const layers = [
            { r: 20 + Math.sin(time) * 3, c: 'rgba(238, 203, 140, 0.65)', speed: 1 },
            { r: 18 + Math.cos(time * 0.8) * 3, c: 'rgba(227, 228, 230, 0.55)', speed: -1.2 },
            { r: 16 + Math.sin(time * 1.5) * 2, c: 'rgba(255, 255, 255, 0.45)', speed: 1.5 }
        ];

        layers.forEach((l, idx) => {
            ctx.beginPath();
            const angleOffset = time * l.speed;
            
            for (let a = 0; a < Math.PI * 2; a += 0.1) {
                const radiusDistortion = Math.sin(a * 4 + time * 2) * 2.5;
                const r = l.r + radiusDistortion;
                const x = cx + Math.cos(a + angleOffset) * r;
                const y = cy + Math.sin(a + angleOffset) * r;
                
                if (a === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            
            ctx.closePath();
            ctx.fillStyle = l.c;
            ctx.fill();

            // 内发光晕染
            const gradient = ctx.createRadialGradient(cx, cy, 2, cx, cy, l.r * 1.5);
            gradient.addColorStop(0, l.c.replace(/[\d.]+\)$/, '0.3)'));
            gradient.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = gradient;
            ctx.fill();
        });

        requestAnimationFrame(drawOrb);
    }
    drawOrb();

    // 控制舱面板切换
    trigger.addEventListener('click', (e) => {
        cockpit.classList.toggle('panel-active');
        e.stopPropagation();
    });

    closeBtn.addEventListener('click', (e) => {
        cockpit.classList.remove('panel-active');
        e.stopPropagation();
    });

    document.addEventListener('click', (e) => {
        if (!cockpit.contains(e.target)) {
            cockpit.classList.remove('panel-active');
        }
    });

    // 辅助对话系统
    function appendChat(prefix, prefixClass, text, type) {
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble ${type}`;
        bubble.innerHTML = `<span class="${prefixClass}">${prefix} : </span>${text}`;
        chatHistory.appendChild(bubble);
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }

    // 按钮动作分发
    actionBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const action = btn.getAttribute('data-action');
            const actionName = btn.textContent;
            
            appendChat('[ USER_HUD ]', 'chat-prefix user-prefix', actionName, 'user');

            setTimeout(() => {
                if (action === 'scanning') {
                    appendChat('[ SIRI_HUD ]', 'chat-prefix', '正在初始化全息诊断扫描...', 'assistant');
                    const scanLines = [
                        '正在检查 A20 Ultra 神经突触处理器核心... [ 3800 亿晶体管 - OK ]',
                        '正在读取光子固态电池电化学状态... [ 6500mAh - 100% 寿命 ]',
                        '已激活空间全息投影镜头微振镜... [ Lidar Scan - 240Hz 稳定 ]',
                        '已连接近地轨道量子卫星网络组网... [ WAN: 10000 Mbps - CONNECTED ]',
                        '物理层量子纠缠验证盾... [ ENCRYPTED KEYS GENERATED ]',
                        '诊断完成：iPhone 18 Ultra 处于极致超视距工作就绪态。'
                    ];

                    scanLines.forEach((line, index) => {
                        setTimeout(() => {
                            appendChat('[ DIAGNOSTIC ]', 'chat-prefix', line, 'assistant');
                        }, (index + 1) * 600);
                    });
                } else if (action === 'blueprint') {
                    const isBlueprint = document.body.classList.toggle('blueprint-mode');
                    const customizerImg = document.getElementById('iphone-preview');
                    if (customizerImg) {
                        if (isBlueprint) {
                            customizerImg.src = 'images/iphone_18_disassembly.png';
                            customizerImg.style.filter = 'drop-shadow(0 0 15px rgba(255, 255, 255, 0.25)) grayscale(100%) brightness(0.9) contrast(1.05)';
                            btn.innerHTML = '恢复实体渲染';
                            appendChat('[ SIRI_HUD ]', 'chat-prefix', '全息蓝图线框模式已激活。所有产品实体已渲染为透视向量框架。', 'assistant');
                        } else {
                            customizerImg.src = 'images/iphone_18_ultra_hero.png';
                            const activeDot = document.querySelector('.color-dot.active');
                            const activeColor = activeDot ? activeDot.getAttribute('data-color') : 'cyan';
                            const filters = {
                                cyan: 'drop-shadow(0 0 15px rgba(0, 195, 255, 0.12)) saturate(0.6) hue-rotate(190deg) brightness(0.95) contrast(1.02)',
                                obsidian: 'drop-shadow(0 0 15px rgba(255, 255, 255, 0.05)) grayscale(100%) brightness(0.35) contrast(1.02)',
                                gold: 'drop-shadow(0 0 15px rgba(238, 203, 140, 0.15)) sepia(45%) saturate(1.1) hue-rotate(345deg) brightness(0.98) contrast(1.02)',
                                silver: 'drop-shadow(0 0 15px rgba(255, 255, 255, 0.1)) grayscale(100%) brightness(1.0) contrast(1.02)'
                            };
                            customizerImg.style.filter = filters[activeColor] || filters.cyan;
                            btn.innerHTML = '显示框架蓝图';
                            appendChat('[ SIRI_HUD ]', 'chat-prefix', '已退出线框模式，实体渲染已恢复。', 'assistant');
                        }
                    }
                } else if (action === 'assemble') {
                    appendChat('[ SIRI_HUD ]', 'chat-prefix', '正在向 iPhone 18 Ultra 选配器发送空间拆解重组指令...', 'assistant');
                    
                    // Exit blueprint mode if active
                    if (document.body.classList.contains('blueprint-mode')) {
                        document.body.classList.remove('blueprint-mode');
                        const blueprintBtn = document.querySelector('[data-action="blueprint"]');
                        if (blueprintBtn) blueprintBtn.innerHTML = '显示框架蓝图';
                    }

                    const customizerImg = document.getElementById('iphone-preview');
                    if (customizerImg) {
                        customizerImg.src = 'images/iphone_18_ultra_hero.png';
                        const activeDot = document.querySelector('.color-dot.active');
                        const activeColor = activeDot ? activeDot.getAttribute('data-color') : 'cyan';
                        const filters = {
                            cyan: 'drop-shadow(0 0 15px rgba(0, 195, 255, 0.12)) saturate(0.6) hue-rotate(190deg) brightness(0.95) contrast(1.02)',
                            obsidian: 'drop-shadow(0 0 15px rgba(255, 255, 255, 0.05)) grayscale(100%) brightness(0.35) contrast(1.02)',
                            gold: 'drop-shadow(0 0 15px rgba(238, 203, 140, 0.15)) sepia(45%) saturate(1.1) hue-rotate(345deg) brightness(0.98) contrast(1.02)',
                            silver: 'drop-shadow(0 0 15px rgba(255, 255, 255, 0.1)) grayscale(100%) brightness(1.0) contrast(1.02)'
                        };
                        customizerImg.style.filter = filters[activeColor] || filters.cyan;
                    }

                    const container = document.querySelector('.iphone-img-container');
                    if (container) {
                        container.classList.remove('disassembling');
                        void container.offsetWidth; // 触发 reflow
                        container.classList.add('disassembling');
                    }

                    const shine = document.getElementById('specular-shine');
                    if (shine) {
                        shine.classList.remove('animate-shine');
                        void shine.offsetWidth;
                        shine.classList.add('animate-shine');
                    }

                    setTimeout(() => {
                        appendChat('[ CONFIGURATOR ]', 'chat-prefix', '重组完成。钛金属外壳与空间芯片组已无缝闭合。', 'assistant');
                    }, 1600);
                }
            }, 500);

            e.stopPropagation();
        });
    });
}
