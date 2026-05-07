/* ===========================
   BUILDCORE — SCRIPT.JS
=========================== */

document.addEventListener('DOMContentLoaded', () => {

    // ---- LOADER ----
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => loader.classList.add('hidden'), 1600);
    });

    // ---- NAV SCROLL ----
    const header = document.getElementById('header');
    const stickyBar = document.getElementById('stickyBar');
    const floatWa = document.querySelector('.float-wa');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            header.classList.add('scrolled');
            stickyBar.classList.add('visible');
            if (floatWa) floatWa.classList.add('wa-up');
        } else {
            header.classList.remove('scrolled');
            stickyBar.classList.remove('visible');
            if (floatWa) floatWa.classList.remove('wa-up');
        }
    });

    // ---- MOBILE MENU ----
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    navToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });

    // ---- HERO SLIDER ----
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    let current = 0;
    let slideInterval;

    function goToSlide(n) {
        slides[current].classList.remove('active');
        dots[current].classList.remove('active');
        current = (n + slides.length) % slides.length;
        slides[current].classList.add('active');
        dots[current].classList.add('active');
    }

    function startSlider() {
        slideInterval = setInterval(() => goToSlide(current + 1), 5000);
    }

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            clearInterval(slideInterval);
            goToSlide(i);
            startSlider();
        });
    });
    startSlider();

    // ---- HERO REVEALS ----
    const heroReveals = document.querySelectorAll('.hero .reveal');
    setTimeout(() => {
        heroReveals.forEach((el, i) => {
            el.style.setProperty('--i', i);
            setTimeout(() => el.classList.add('visible'), 200 + i * 150);
        });
    }, 1700);

    // ---- SCROLL REVEAL ----
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal:not(.hero .reveal), .reveal-card').forEach(el => {
        revealObserver.observe(el);
    });

    // ---- PRODUCTS ----
    const products = [
        { cat: 'cement', name: 'Portland Cement', desc: 'Standard OPC 50kg bag. Ideal for all structural concrete work.', price: 'Rp 68.000', unit: '/bag', badge: 'Bestseller', img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&q=80' },
        { cat: 'steel', name: 'Steel Rebar D13', desc: 'Deformed steel bar 13mm, 12m length. High tensile strength.', price: 'Rp 185.000', unit: '/batang', badge: 'Bestseller', img: 'https://images.unsplash.com/photo-1590859808308-3d2d9c515b1a?w=400&q=80' },
        { cat: 'paint', name: 'Interior Wall Paint 5L', desc: 'Premium washable interior paint. 50+ color options available.', price: 'Rp 320.000', unit: '/galon', badge: 'New', img: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&q=80' },
        { cat: 'tiles', name: 'Ceramic Floor Tile 60x60', desc: 'Glossy ceramic tile, heavy-duty slip-resistant. Per box (4 pcs).', price: 'Rp 145.000', unit: '/box', badge: '', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80' },
        { cat: 'plumbing', name: 'PVC Pipe 4" x 4m', desc: 'AW class PVC pipe for drainage and sanitation systems.', price: 'Rp 92.000', unit: '/batang', badge: 'Bestseller', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80' },
        { cat: 'tools', name: 'Angle Grinder 4"', desc: 'Professional 720W electric angle grinder with cutting disc.', price: 'Rp 450.000', unit: '/unit', badge: 'New', img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=80' },
        { cat: 'cement', name: 'White Cement 40kg', desc: 'Premium white cement for decorative and finishing work.', price: 'Rp 95.000', unit: '/bag', badge: '', img: 'assets/cement.jpg' },
        { cat: 'tiles', name: 'Granite Tile 60x120', desc: 'Polished granite tile for premium flooring. Frost-resistant.', price: 'Rp 285.000', unit: '/box', badge: 'New', img: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&q=80' },
        { cat: 'steel', name: 'Hollow Galvanized 4x4', desc: '4x4cm galvanized square hollow section. 6m length.', price: 'Rp 215.000', unit: '/batang', badge: '', img: 'https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?w=400&q=80' },
    ];

    const productGrid = document.getElementById('productGrid');

    function renderProducts(cat) {
        const filtered = cat === 'all' ? products : products.filter(p => p.cat === cat);
        productGrid.innerHTML = filtered.map(p => `
      <div class="product-card">
        <div class="product-img">
          <img src="${p.img}" alt="${p.name}" loading="lazy"/>
          ${p.badge ? `<div class="product-badge ${p.badge === 'New' ? 'new' : ''}">${p.badge}</div>` : ''}
          <a href="#quote" class="product-inquiry" title="Quick Inquiry">💬</a>
        </div>
        <div class="product-info">
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <div class="product-price">${p.price} <span>${p.unit}</span></div>
        </div>
      </div>
    `).join('');
    }

    renderProducts('all');

    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            productGrid.style.opacity = '0';
            productGrid.style.transform = 'translateY(12px)';
            setTimeout(() => {
                renderProducts(tab.dataset.cat);
                productGrid.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                productGrid.style.opacity = '1';
                productGrid.style.transform = 'translateY(0)';
            }, 200);
        });
    });

    // ---- TESTIMONIALS ----
    const testimonials = document.querySelectorAll('.testimonial');
    const tDots = document.getElementById('tDots');
    let tCurrent = 0;

    testimonials.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = 't-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToTestimonial(i));
        tDots.appendChild(dot);
    });

    function goToTestimonial(n) {
        testimonials[tCurrent].classList.remove('active');
        document.querySelectorAll('.t-dot')[tCurrent].classList.remove('active');
        tCurrent = (n + testimonials.length) % testimonials.length;
        testimonials[tCurrent].classList.add('active');
        document.querySelectorAll('.t-dot')[tCurrent].classList.add('active');
    }

    document.getElementById('tPrev').addEventListener('click', () => goToTestimonial(tCurrent - 1));
    document.getElementById('tNext').addEventListener('click', () => goToTestimonial(tCurrent + 1));
    setInterval(() => goToTestimonial(tCurrent + 1), 5000);

    // ---- DEAL TIMER ----
    function startTimer(elementId, totalSeconds) {
        const el = document.getElementById(elementId);
        if (!el) return;
        let remaining = totalSeconds;
        function update() {
            const h = Math.floor(remaining / 3600);
            const m = Math.floor((remaining % 3600) / 60);
            const s = remaining % 60;
            el.textContent = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
            if (remaining > 0) { remaining--; setTimeout(update, 1000); }
            else { el.textContent = 'EXPIRED'; }
        }
        update();
    }
    startTimer('timer1', 47 * 3600 + 23 * 60 + 59);

    // ---- FAQ ----
    document.querySelectorAll('.faq-q').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const isOpen = item.classList.contains('open');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
            if (!isOpen) item.classList.add('open');
        });
    });

    // ---- QUOTE FORM ----
    const quoteForm = document.getElementById('quoteForm');
    const thankYouModal = document.getElementById('thankYouModal');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');

    quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        thankYouModal.classList.add('open');
        modalOverlay.classList.add('open');
        quoteForm.reset();
    });

    function closeModal() {
        thankYouModal.classList.remove('open');
        modalOverlay.classList.remove('open');
    }
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);

    // ---- EXIT INTENT POPUP ----
    const exitPopup = document.getElementById('exitPopup');
    const exitOverlay = document.getElementById('exitOverlay');
    const exitClose = document.getElementById('exitClose');
    const exitSubmit = document.getElementById('exitSubmit');
    let exitShown = false;

    document.addEventListener('mouseleave', (e) => {
        if (e.clientY < 20 && !exitShown && window.scrollY > 400) {
            exitShown = true;
            exitPopup.classList.add('open');
            exitOverlay.classList.add('open');
        }
    });

    function closeExit() {
        exitPopup.classList.remove('open');
        exitOverlay.classList.remove('open');
    }

    exitClose.addEventListener('click', closeExit);
    exitOverlay.addEventListener('click', closeExit);
    exitSubmit.addEventListener('click', () => {
        const phone = document.getElementById('exitPhone').value.trim();
        if (phone.length > 6) {
            closeExit();
            thankYouModal.classList.add('open');
            modalOverlay.classList.add('open');
        }
    });

    // ---- SMOOTH ANCHOR SCROLL ----
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const target = document.querySelector(a.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = 70;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

});