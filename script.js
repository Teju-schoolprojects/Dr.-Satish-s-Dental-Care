/* ==========================================
   Dr. Satish's Dental Care — JavaScript
   ========================================== */

// ── DATA ──────────────────────────────────────────────────────────────
const GALLERY_PHOTOS = [
  {
    // 1. Truly Painless Root Canal Treatment Banner
    url: "images/root_canal_painless.png",
    thumb: "images/root_canal_painless.png",
    alt: "Truly Painless Root Canal Treatment Banner"
  },
  {
    // 2. Dr. Satish's Dental Care Visiting Card
    url: "images/business_card.png",
    thumb: "images/business_card.png",
    alt: "Dr. Satish's Dental Care Visiting Card"
  },
  {
    // 3. Clinic Entrance and Signboard
    url: "images/clinic_entrance.png",
    thumb: "images/clinic_entrance.png",
    alt: "Clinic Entrance and Signboard"
  },
  {
    // 4. Dental treatment room
    url: "https://images.jdmagicbox.com/comp/visakhapatnam/w5/0891px891.x891.140506124735.m1w5/catalogue/dr-satish-s-dental-care-multispeciality-dental-and-implant-centre-ram-nagar-visakhapatnam-dentists-vr73w.jpg",
    thumb: "https://images.jdmagicbox.com/comp/visakhapatnam/w5/0891px891.x891.140506124735.m1w5/catalogue/dr-satish-s-dental-care-multispeciality-dental-and-implant-centre-ram-nagar-visakhapatnam-dentists-vr73w-250.jpg",
    alt: "Dental treatment room"
  },
  {
    // 5. Waiting area
    url: "https://images.jdmagicbox.com/comp/visakhapatnam/w5/0891px891.x891.140506124735.m1w5/catalogue/dr-satish-s-dental-care-multispeciality-dental-and-implant-centre-ram-nagar-visakhapatnam-dentists-rdmpz.jpg",
    thumb: "https://images.jdmagicbox.com/comp/visakhapatnam/w5/0891px891.x891.140506124735.m1w5/catalogue/dr-satish-s-dental-care-multispeciality-dental-and-implant-centre-ram-nagar-visakhapatnam-dentists-rdmpz-250.jpg",
    alt: "Waiting area"
  },
  {
    // 6. Teeth Pain and Disturbed Sleep Information
    url: "images/teeth_pain_sleep.png",
    thumb: "images/teeth_pain_sleep.png",
    alt: "Teeth Pain and Disturbed Sleep Information"
  },
  {
    // 7. Before and after teeth repair and whitening
    url: "https://images.jdmagicbox.com/comp/visakhapatnam/w5/0891px891.x891.140506124735.m1w5/catalogue/dr-satish-s-dental-care-multispeciality-dental-and-implant-centre-ram-nagar-visakhapatnam-hospitals-w4uzhgaqfl.jpg",
    thumb: "https://images.jdmagicbox.com/comp/visakhapatnam/w5/0891px891.x891.140506124735.m1w5/catalogue/dr-satish-s-dental-care-multispeciality-dental-and-implant-centre-ram-nagar-visakhapatnam-hospitals-w4uzhgaqfl-250.jpg",
    alt: "Before and after teeth repair and whitening"
  },
  {
    // 8. Full set of natural-looking dentures
    url: "https://images.jdmagicbox.com/comp/visakhapatnam/w5/0891px891.x891.140506124735.m1w5/catalogue/dr-satish-s-dental-care-multispeciality-dental-and-implant-centre-ram-nagar-visakhapatnam-hospitals-qwi8jb566z.jpg",
    thumb: "https://images.jdmagicbox.com/comp/visakhapatnam/w5/0891px891.x891.140506124735.m1w5/catalogue/dr-satish-s-dental-care-multispeciality-dental-and-implant-centre-ram-nagar-visakhapatnam-hospitals-qwi8jb566z-250.jpg",
    alt: "Full set of natural-looking dentures"
  }
];

// ── INIT ──────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHamburger();
  buildGallery();
  initGalleryTabs();
  initLightbox();
  initScrollAnimations();
  initSmoothScroll();
  initFloatingCTA();
});

// ── NAVBAR scroll effect ──────────────────────────────────────────────
function initNavbar() {
  const navbar = document.getElementById('navbar');
  function onScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ── HAMBURGER ─────────────────────────────────────────────────────────
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const links = document.getElementById('nav-links');
  btn.addEventListener('click', () => {
    links.classList.toggle('open');
    const isOpen = links.classList.contains('open');
    btn.setAttribute('aria-expanded', isOpen);
  });
  // Close on link click
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
}

// ── BUILD GALLERY ─────────────────────────────────────────────────────
function buildGallery() {
  const marquee = document.getElementById('gallery-marquee');
  if (!marquee) return;
  
  marquee.innerHTML = '';

  // Create first track
  const track1 = document.createElement('div');
  track1.className = 'gallery-marquee-track';
  
  GALLERY_PHOTOS.forEach((photo, index) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.setAttribute('data-index', index);
    
    item.innerHTML = `
      <img
        src="${photo.thumb}"
        data-full="${photo.url}"
        alt="${photo.alt || 'Dental clinic photo'}"
        loading="lazy"
        onerror="this.style.display='none'"
      />
      <div class="gallery-overlay">
        <span class="gallery-overlay-text">${photo.alt || 'View photo'}</span>
      </div>
    `;
    
    item.addEventListener('click', () => openLightbox(index));
    track1.appendChild(item);
  });
  
  // Clone the track for infinite scrolling loop
  const track2 = track1.cloneNode(true);
  track2.setAttribute('aria-hidden', 'true');
  
  // Re-add event listeners to the cloned track items
  track2.querySelectorAll('.gallery-item').forEach((item) => {
    const index = parseInt(item.getAttribute('data-index'), 10);
    item.addEventListener('click', () => openLightbox(index));
  });
  
  marquee.appendChild(track1);
  marquee.appendChild(track2);
}

// ── GALLERY TABS ──────────────────────────────────────────────────────
function initGalleryTabs() {
  // Tabs removed from UI, keeping function as placeholder
}

// ── LIGHTBOX ──────────────────────────────────────────────────────────
let lightboxCurrentIndex = 0;
let lightboxVisiblePhotos = [];

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', () => navigateLightbox(-1));
  nextBtn.addEventListener('click', () => navigateLightbox(1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });
}

function openLightbox(index) {
  lightboxCurrentIndex = index;
  lightboxVisiblePhotos = GALLERY_PHOTOS;
  showLightboxImage(index);
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = '';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

function navigateLightbox(direction) {
  lightboxCurrentIndex = (lightboxCurrentIndex + direction + lightboxVisiblePhotos.length) % lightboxVisiblePhotos.length;
  showLightboxImage(lightboxCurrentIndex);
}

function showLightboxImage(index) {
  const photo = lightboxVisiblePhotos[index];
  const img = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  img.src = photo.url;
  img.alt = photo.alt || '';
  caption.textContent = photo.alt || '';
}

// ── SCROLL ANIMATIONS ─────────────────────────────────────────────────
function initScrollAnimations() {
  // Add fade-in to major sections
  const targets = document.querySelectorAll(
    '.service-card, .review-card, .about-feature, .contact-card, .strip-item, .stat-item, .about-img-card, .about-xray-card'
  );

  targets.forEach(el => {
    if (!el.classList.contains('fade-in')) {
      el.classList.add('fade-in');
    }
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in').forEach((el, i) => {
    // Stagger children in grids
    el.style.transitionDelay = `${Math.min(i % 8, 6) * 0.07}s`;
    observer.observe(el);
  });
}

// ── SMOOTH SCROLL ─────────────────────────────────────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// ── FLOATING CTA visibility ───────────────────────────────────────────
function initFloatingCTA() {
  const cta = document.getElementById('floating-cta');
  const hero = document.getElementById('hero');

  function update() {
    const heroBottom = hero.getBoundingClientRect().bottom;
    if (heroBottom < 0) {
      cta.style.opacity = '1';
      cta.style.pointerEvents = 'all';
      cta.style.transform = 'translateY(0)';
    } else {
      cta.style.opacity = '0';
      cta.style.pointerEvents = 'none';
      cta.style.transform = 'translateY(20px)';
    }
  }

  cta.style.transition = 'opacity 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease';
  cta.style.opacity = '0';
  cta.style.pointerEvents = 'none';
  window.addEventListener('scroll', update, { passive: true });
  update();
}

// ── ACTIVE NAV LINK on scroll ─────────────────────────────────────────
(function() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const offset = 120;

  // Add active class style once
  const style = document.createElement('style');
  style.textContent = `
    .nav-link.active-nav {
      color: var(--text) !important;
      background: hsla(187,72%,38%,0.08) !important;
    }
    .nav-link.active-nav::after {
      transform: translateX(-50%) scaleX(1) !important;
      background: var(--primary-light) !important;
    }
  `;
  document.head.appendChild(style);

  window.addEventListener('scroll', () => {
    let current = 'hero';
    sections.forEach(section => {
      const top = section.getBoundingClientRect().top;
      if (top <= offset) current = section.id;
    });

    navLinks.forEach(link => {
      link.classList.remove('active-nav');
      const href = link.getAttribute('href');
      if (href === `#${current}` || (current === 'hero' && href === '#hero')) {
        link.classList.add('active-nav');
      }
    });
  }, { passive: true });
})();