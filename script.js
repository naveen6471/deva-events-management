/* -------------------------------------------------------------
   DEVA EVENTS MANAGEMENT - INTERACTIVE COMPONENT BEHAVIORS (JS)
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 0. CINEMATIC WEDDING INTRO REVEAL SYSTEM
    // ==========================================
    const introOverlay = document.getElementById('intro-overlay');
    const skipBtn = document.getElementById('skip-intro-btn');
    const petalsContainer = document.getElementById('petals-container');

    // Disable page scrolling while intro is active
    document.body.style.overflow = 'hidden';

    // Helper to generate a falling petal (Rose or Marigold)
    const createPetal = () => {
        if (!petalsContainer) return;
        const petal = document.createElement('div');
        petal.classList.add('petal');

        // Randomize petal type (Rose or Marigold)
        const isRose = Math.random() > 0.45;
        if (isRose) {
            petal.style.background = 'radial-gradient(circle, #ff6b8b, #ff4757)';
            petal.style.width = `${Math.random() * 12 + 8}px`;
            petal.style.height = `${Math.random() * 16 + 10}px`;
        } else {
            // Marigold yellow/orange
            petal.style.background = Math.random() > 0.5 
                ? 'radial-gradient(circle, #f3cf59, #e59b12)' 
                : 'radial-gradient(circle, #ff9f43, #ee5253)';
            petal.style.width = `${Math.random() * 8 + 6}px`;
            petal.style.height = `${Math.random() * 10 + 8}px`;
        }

        // Random positioning & animation properties
        petal.style.left = `${Math.random() * 100}vw`;
        petal.style.top = `-${Math.random() * 20 + 20}px`;
        
        const duration = Math.random() * 1.5 + 2.5; // between 2.5s and 4.0s
        petal.style.animationDuration = `${duration}s`;
        petal.style.opacity = Math.random() * 0.4 + 0.6;
        
        // Random starting orientation
        petal.style.transform = `rotate(${Math.random() * 360}deg)`;

        petalsContainer.appendChild(petal);

        // Remove petal from DOM after animation completes
        setTimeout(() => {
            petal.remove();
        }, duration * 1000);
    };

    // Trigger flower petal rain starting when they meet (around 3.0s)
    let petalInterval;
    const startPetalRain = () => {
        petalInterval = setInterval(createPetal, 60); // spawn rate
    };

    // Delay start of petal shower to align with the meeting point (3.0s)
    const petalRainTimeout = setTimeout(startPetalRain, 3000);

    // Function to execute the curtain split transition
    let isIntroFinished = false;
    const finishIntro = () => {
        if (isIntroFinished) return;
        isIntroFinished = true;

        // Clear timers and intervals
        clearTimeout(petalRainTimeout);
        clearInterval(petalInterval);
        
        if (introOverlay) {
            // Trigger curtains splitting open
            introOverlay.classList.add('split-active');
            
            // Re-enable scrolling just as the split starts so user can navigate
            document.body.style.overflow = '';
            
            // Remove intro elements from DOM once curtains are fully open (1.5s transition)
            setTimeout(() => {
                introOverlay.remove();
            }, 1500);
        }
    };

    // Auto-finish/split after the full sequence runs (5.3 seconds total)
    const autoFinishTimeout = setTimeout(finishIntro, 5300);

    // Skip intro event listener
    if (skipBtn) {
        skipBtn.addEventListener('click', () => {
            clearTimeout(autoFinishTimeout);
            finishIntro();
        });
    }
    // ==========================================
    // 1. STICKY HEADER & SCROLL SPY NAVIGATION
    // ==========================================
    const header = document.getElementById('main-header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    const handleHeaderScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    const handleScrollSpy = () => {
        let currentSectionId = 'hero';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', () => {
        handleHeaderScroll();
        handleScrollSpy();
    });
    
    // Run once at start in case page is refreshed already scrolled down
    handleHeaderScroll();
    handleScrollSpy();


    // ==========================================
    // 2. MOBILE MENU NAVIGATION
    // ==========================================
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    mobileNavToggle.addEventListener('click', () => {
        mobileNavToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
    });

    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNavToggle.classList.remove('open');
            navMenu.classList.remove('open');
        });
    });


    // ==========================================
    // 3. SCROLL TRIGGER ANIMATION SYSTEM
    // ==========================================
    const animElements = document.querySelectorAll('.scroll-anim');

    if ('IntersectionObserver' in window) {
        const animObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const delay = el.getAttribute('data-delay') || 0;
                    
                    setTimeout(() => {
                        el.classList.add('animated');
                    }, delay);
                    
                    observer.unobserve(el); // Animate once
                }
            });
        }, {
            root: null, // Viewport
            rootMargin: '0px 0px -8% 0px', // Trigger slightly before element is fully in view
            threshold: 0.05
        });

        animElements.forEach(el => animObserver.observe(el));
    } else {
        // Fallback for older browsers
        animElements.forEach(el => el.classList.add('animated'));
    }


    // ==========================================
    // 4. FILTERABLE GALLERY & LIGHTBOX
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    // Filter click handler
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(button => button.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // Lightbox modal logic
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    
    let currentImageIndex = 0;
    let visibleItems = [];

    // Helper to update visible list of images based on active filter
    const updateVisibleItems = () => {
        visibleItems = Array.from(galleryItems).filter(item => !item.classList.contains('hidden'));
    };

    // Open lightbox
    const openLightbox = (index) => {
        updateVisibleItems();
        currentImageIndex = index;
        
        const currentItem = visibleItems[currentImageIndex];
        const img = currentItem.querySelector('img');
        const captionTitle = currentItem.querySelector('.gallery-hover-overlay h3').innerText;
        const captionSub = currentItem.querySelector('.gallery-hover-overlay span').innerText;

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.innerHTML = `<strong>${captionTitle}</strong> - ${captionSub}`;
        
        lightbox.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent page scroll
    };

    // Add click listeners to gallery elements
    galleryItems.forEach((item, index) => {
        // Support click on view icon
        const viewBtn = item.querySelector('.view-btn');
        viewBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Avoid double triggers
            updateVisibleItems();
            const visibleIndex = visibleItems.indexOf(item);
            openLightbox(visibleIndex);
        });

        // Also support click anywhere on the container card for quick view
        item.addEventListener('click', () => {
            updateVisibleItems();
            const visibleIndex = visibleItems.indexOf(item);
            openLightbox(visibleIndex);
        });
    });

    // Navigation triggers
    const showNextImage = () => {
        currentImageIndex = (currentImageIndex + 1) % visibleItems.length;
        const currentItem = visibleItems[currentImageIndex];
        const img = currentItem.querySelector('img');
        const captionTitle = currentItem.querySelector('.gallery-hover-overlay h3').innerText;
        const captionSub = currentItem.querySelector('.gallery-hover-overlay span').innerText;

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.innerHTML = `<strong>${captionTitle}</strong> - ${captionSub}`;
    };

    const showPrevImage = () => {
        currentImageIndex = (currentImageIndex - 1 + visibleItems.length) % visibleItems.length;
        const currentItem = visibleItems[currentImageIndex];
        const img = currentItem.querySelector('img');
        const captionTitle = currentItem.querySelector('.gallery-hover-overlay h3').innerText;
        const captionSub = currentItem.querySelector('.gallery-hover-overlay span').innerText;

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.innerHTML = `<strong>${captionTitle}</strong> - ${captionSub}`;
    };

    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showNextImage();
    });

    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showPrevImage();
    });

    // Close lightbox
    const closeLightbox = () => {
        lightbox.style.display = 'none';
        document.body.style.overflow = ''; // Re-enable scroll
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target === lightbox.querySelector('.lightbox-content-container')) {
            closeLightbox();
        }
    });

    // Keyboard controls for Lightbox
    document.addEventListener('keydown', (e) => {
        if (lightbox.style.display === 'block') {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') showNextImage();
            if (e.key === 'ArrowLeft') showPrevImage();
        }
    });


    // ==========================================
    // 5. INTERACTIVE FORM & WHATSAPP GENERATOR
    // ==========================================
    const bookingForm = document.getElementById('booking-form');

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('client-name').value.trim();
        const phone = document.getElementById('client-phone').value.trim();
        const eventType = document.getElementById('event-type').value;
        const dateVal = document.getElementById('event-date').value;
        const guests = document.getElementById('event-guests').value.trim() || 'Not Specified';
        const details = document.getElementById('client-message').value.trim() || 'No additional details provided.';
        
        // Format Date nicely
        let formattedDate = dateVal;
        try {
            if (dateVal) {
                const dateObj = new Date(dateVal);
                formattedDate = dateObj.toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                });
            }
        } catch (err) {
            formattedDate = dateVal;
        }

        // WhatsApp Phone Number (Primary: 9843297262)
        const waNumber = '919843297262'; 

        // Formatted message structure
        const waText = 
`Hello Deva Events Management,

I would like to inquire about booking an event. Here are my details:

✨ *Event Booking Details* ✨
• *Name:* ${name}
• *Phone:* ${phone}
• *Event Type:* ${eventType}
• *Event Date:* ${formattedDate}
• *Guests Count:* ${guests}

📝 *Special Requests / Message:*
${details}

Please let me know your availability and estimated package rates. Thank you!`;

        // Encode message for URL
        const encodedText = encodeURIComponent(waText);
        const waUrl = `https://wa.me/${waNumber}?text=${encodedText}`;
        
        // Open WhatsApp in a new tab
        window.open(waUrl, '_blank');
    });
});

// Expose playHighlightVideo globally for the onclick handler
window.playHighlightVideo = function() {
    const cover = document.getElementById('video-cover');
    const container = document.getElementById('video-frame-container');
    if (cover && container) {
        cover.style.display = 'none';
        container.style.display = 'block';
        container.innerHTML = `
            <iframe
                src="https://www.youtube.com/embed/JN_3I2WW3cc?autoplay=1"
                title="Deva Events Wedding Video Highlights"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
                referrerpolicy="strict-origin-when-cross-origin">
            </iframe>
        `;
    }
};

/* ====================================================
   ✨ GOLDEN PARTICLE CANVAS — HERO SECTION
   ==================================================== */
(function initHeroParticles() {
    const canvas = document.getElementById('hero-particles');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animFrame;

    const resize = () => {
        canvas.width  = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const GOLD_COLORS = [
        'rgba(212,175,55,',
        'rgba(243,207,89,',
        'rgba(184,134,11,',
        'rgba(255,215,0,',
    ];

    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x       = Math.random() * canvas.width;
            this.y       = Math.random() * canvas.height;
            this.size    = Math.random() * 2.2 + 0.5;
            this.speedY  = -(Math.random() * 0.5 + 0.2);
            this.speedX  = (Math.random() - 0.5) * 0.4;
            this.opacity = Math.random() * 0.6 + 0.2;
            this.color   = GOLD_COLORS[Math.floor(Math.random() * GOLD_COLORS.length)];
            this.twinkleSpeed = Math.random() * 0.02 + 0.005;
            this.twinkleDir   = Math.random() > 0.5 ? 1 : -1;
            // Some particles are diamond/star shaped
            this.isStar  = Math.random() > 0.75;
            this.rotation = Math.random() * Math.PI * 2;
            this.rotSpeed = (Math.random() - 0.5) * 0.04;
        }
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.opacity += this.twinkleDir * this.twinkleSpeed;
            if (this.opacity >= 0.8 || this.opacity <= 0.1) this.twinkleDir *= -1;
            this.rotation += this.rotSpeed;
            if (this.y < -10 || this.x < -10 || this.x > canvas.width + 10) this.reset();
        }
        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            if (this.isStar) {
                ctx.translate(this.x, this.y);
                ctx.rotate(this.rotation);
                ctx.beginPath();
                const s = this.size * 1.6;
                for (let i = 0; i < 4; i++) {
                    const a = (i / 4) * Math.PI * 2;
                    const r = i % 2 === 0 ? s : s * 0.4;
                    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
                }
                ctx.closePath();
                ctx.fillStyle = this.color + '0.9)';
                ctx.fill();
            } else {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color + this.opacity + ')';
                // small glow
                ctx.shadowColor = this.color + '1)';
                ctx.shadowBlur  = this.size * 3;
                ctx.fill();
            }
            ctx.restore();
        }
    }

    const COUNT = window.innerWidth < 600 ? 40 : 80;
    for (let i = 0; i < COUNT; i++) {
        const p = new Particle();
        p.y = Math.random() * canvas.height; // distribute initially
        particles.push(p);
    }

    const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        animFrame = requestAnimationFrame(animate);
    };
    animate();

    // Pause when the hero section leaves view
    const heroSection = document.getElementById('hero');
    if (heroSection && 'IntersectionObserver' in window) {
        const obs = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                if (!animFrame) animate();
            } else {
                cancelAnimationFrame(animFrame);
                animFrame = null;
            }
        }, { threshold: 0 });
        obs.observe(heroSection);
    }
})();

/* ====================================================
   🔢 ANIMATED COUNTER — STATS SECTION
   ==================================================== */
(function initCounters() {
    const counterEls = document.querySelectorAll('[data-counter]');
    if (!counterEls.length) return;

    const easeOut = (t) => 1 - Math.pow(1 - t, 3);

    const animateCounter = (el) => {
        const target   = parseInt(el.getAttribute('data-counter'), 10);
        const suffix   = el.getAttribute('data-suffix') || '';
        const duration = 1800; // ms
        const start    = performance.now();

        el.classList.add('counting');
        setTimeout(() => el.classList.remove('counting'), 350);

        const tick = (now) => {
            const elapsed  = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const value    = Math.floor(easeOut(progress) * target);
            el.textContent = value + suffix;
            if (progress < 1) {
                requestAnimationFrame(tick);
            } else {
                el.textContent = target + suffix;
            }
        };
        requestAnimationFrame(tick);
    };

    if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        counterEls.forEach(el => obs.observe(el));
    } else {
        counterEls.forEach(el => {
            const target = el.getAttribute('data-counter');
            const suffix = el.getAttribute('data-suffix') || '';
            el.textContent = target + suffix;
        });
    }
})();

/* ====================================================
   🎴 3D TILT EFFECT — SERVICE & TESTIMONIAL CARDS
   ==================================================== */
(function initTiltEffect() {
    const tiltCards = document.querySelectorAll('.service-card, .testimonial-card');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect   = card.getBoundingClientRect();
            const cx     = rect.left + rect.width  / 2;
            const cy     = rect.top  + rect.height / 2;
            const dx     = (e.clientX - cx) / (rect.width  / 2); // -1 to 1
            const dy     = (e.clientY - cy) / (rect.height / 2); // -1 to 1
            const tiltX  = dy * -6;   // max 6 deg
            const tiltY  = dx * 6;
            card.style.transform    = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-8px) scale(1.01)`;
            card.style.transition   = 'transform 0.1s linear';
            // Dynamic highlight
            card.style.boxShadow    = `${-dx * 10}px ${-dy * 10}px 30px rgba(212,175,55,0.12)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform  = '';
            card.style.boxShadow  = '';
            card.style.transition = 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
        });
    });
})();

