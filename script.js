// Preloader
window.addEventListener('load', () => {
  document.getElementById('preloader').classList.add('hidden');
});

// Menú Hamburguesa + animación
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden');
    if (isHidden) {
      mobileMenu.classList.add('open');
    } else {
      mobileMenu.classList.remove('open');
    }
  });
}

// Navbar shrink / glass intensify on scroll
const navbar = document.querySelector('header.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  });
}

// Animaciones Fade-in
function initAnimations() {
  const sections = document.querySelectorAll('.animate-fade-in');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  });
  sections.forEach(section => observer.observe(section));
}

// Contador
const counters = document.querySelectorAll('.counter');
const countObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = +entry.target.getAttribute('data-target');
      let count = 0;
      const updateCount = () => {
        if (count < target) {
          count += Math.ceil(target / 50);
          entry.target.innerText = count;
          setTimeout(updateCount, 20);
        } else {
          entry.target.innerText = target;
        }
      };
      updateCount();
    }
  });
});
counters.forEach(counter => countObserver.observe(counter));

// Tabs de Horarios
function initHorariosTabs() {
  const tabs = document.querySelectorAll('.horario-tab');
  const panels = document.querySelectorAll('.horario-content');
  if (!tabs.length || !panels.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('data-target');

      // Desactivar todos los tabs
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Ocultar todos los paneles
      panels.forEach(p => {
        p.classList.remove('active');
        p.classList.add('hidden');
      });

      // Mostrar panel objetivo
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.remove('hidden');
        targetPanel.classList.add('active');
      }
    });
  });
}
document.addEventListener('DOMContentLoaded', initHorariosTabs);

// Filtros de Galería
function initGalleryFilters() {
  const filterBar = document.querySelector('.gallery-filter');
  const items = Array.from(document.querySelectorAll('.gallery-grid .gallery-item'));
  if (!filterBar || !items.length) return;

  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    const filter = btn.getAttribute('data-filter');

    // Actualiza estilos activos
    filterBar.querySelectorAll('[data-filter]').forEach(b => {
      b.classList.toggle('bg-blue-600', b === btn);
      b.classList.toggle('text-white', b === btn);
      b.classList.toggle('bg-gray-200', b !== btn);
      b.classList.toggle('text-gray-800', b !== btn);
    });

    items.forEach(item => {
      const cat = item.getAttribute('data-category');
      const show = filter === 'all' || cat === filter;
      item.style.display = show ? '' : 'none';
    });

    // Recolecta nuevamente las imágenes visibles para navegación del lightbox
    collectGallery();
    // Si el índice actual quedó fuera por el filtro, reajustar
    if (currentLightboxIndex >= galleryNodes.length) currentLightboxIndex = galleryNodes.length - 1;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initGalleryFilters();
  collectGallery();
  initBookingForm();
  initBlog();
});

// Carrusel Inicio
new Swiper('.mySwiper', {
  loop: true,
  pagination: { el: '.swiper-pagination' },
  navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
  autoplay: { delay: 5000 },
});

// Carrusel Testimonios
new Swiper('.testimoniosSwiper', {
  loop: true,
  pagination: { el: '.swiper-pagination' },
  navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
  autoplay: { delay: 4000 },
  slidesPerView: 1,
  spaceBetween: 20,
  breakpoints: {
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 }
  }
});

// Lightbox
let galleryNodes = [];
let currentLightboxIndex = -1;

function collectGallery() {
  galleryNodes = Array.from(document.querySelectorAll('.gallery-grid .gallery-item img'));
}

function openLightboxFromElement(el) {
  if (!galleryNodes.length) collectGallery();
  const idx = galleryNodes.indexOf(el);
  currentLightboxIndex = idx >= 0 ? idx : 0;
  updateLightboxImage();
  const lightbox = document.getElementById('lightbox');
  lightbox.style.display = 'flex';
}

function updateLightboxImage() {
  if (!galleryNodes.length || currentLightboxIndex < 0) return;
  const img = document.getElementById('lightbox-img');
  img.src = galleryNodes[currentLightboxIndex].src;
  img.alt = galleryNodes[currentLightboxIndex].alt || 'Imagen de galería';
}

function closeLightbox(event) {
  if (event) event.stopPropagation();
  const lightbox = document.getElementById('lightbox');
  lightbox.style.display = 'none';
}

function prevLightbox() {
  if (!galleryNodes.length) return;
  currentLightboxIndex = (currentLightboxIndex - 1 + galleryNodes.length) % galleryNodes.length;
  updateLightboxImage();
}
function nextLightbox() {
  if (!galleryNodes.length) return;
  currentLightboxIndex = (currentLightboxIndex + 1) % galleryNodes.length;
  updateLightboxImage();
}

document.addEventListener('keydown', (e) => {
  const isOpen = document.getElementById('lightbox').style.display === 'flex';
  if (!isOpen) return;
  if (e.key === 'Escape') closeLightbox(e);
  if (e.key === 'ArrowLeft') prevLightbox();
  if (e.key === 'ArrowRight') nextLightbox();
});

// Accordion FAQs
function toggleAccordion(el) {
  const item = el.classList.contains('faq-item') ? el : el.closest('.faq-item') || el;
  const content = item.querySelector('.accordion-content');
  const isOpen = item.classList.contains('open');

  if (isOpen) {
    // Set current height to allow smooth collapse
    content.style.maxHeight = content.scrollHeight + 'px';
    requestAnimationFrame(() => {
      item.classList.remove('open');
      content.classList.remove('open');
      content.style.maxHeight = '0';
    });
  } else {
    item.classList.add('open');
    content.classList.add('open');
    content.style.maxHeight = content.scrollHeight + 'px';
  }

  // Update aria-expanded if present
  const toggleBtn = item.querySelector('[aria-expanded]');
  if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(!isOpen));
}

// Validación Formulario
function validateForm(event) {
  event.preventDefault();
  const nombre = document.getElementById('nombre').value;
  const correo = document.getElementById('correo').value;
  const mensaje = document.getElementById('mensaje').value;
  if (nombre && correo.includes('@') && mensaje) {
    document.getElementById('form-message').classList.remove('hidden');
    // Simular envío
    setTimeout(() => {
      document.getElementById('form-message').classList.add('hidden');
      document.getElementById('contact-form').reset();
    }, 3000);
  } else {
    alert('Por favor, completa todos los campos correctamente.');
  }
}

// Reserva de Clase: validación y confirmación
function initBookingForm() {
  const form = document.getElementById('booking-form');
  const messageEl = document.getElementById('booking-message');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('booking-name').value.trim();
    const phone = document.getElementById('booking-phone').value.trim();
    const email = document.getElementById('booking-email').value.trim();
    const klass = document.getElementById('booking-class').value;
    const level = document.getElementById('booking-level').value;
    const dateStr = document.getElementById('booking-date').value;
    const time = document.getElementById('booking-time').value;

    if (!name || !phone || !klass || !level || !dateStr || !time) {
      alert('Por favor, completa todos los campos requeridos.');
      return;
    }

    // Validar fecha no pasada
    const today = new Date();
    today.setHours(0,0,0,0);
    const selected = new Date(dateStr);
    if (selected < today) {
      alert('Selecciona una fecha válida (no pasada).');
      return;
    }

    // Validación simple de email si se proporciona
    if (email && !email.includes('@')) {
      alert('Ingresa un correo válido o deja el campo vacío.');
      return;
    }

    // Simular registro de reserva y mostrar confirmación
    if (messageEl) messageEl.classList.remove('hidden');

    // Reset después de unos segundos
    setTimeout(() => {
      form.reset();
      if (messageEl) messageEl.classList.add('hidden');
    }, 3000);
  });
}

// Calculadora IMC
function calcularIMC() {
  const peso = parseFloat(document.getElementById('peso').value);
  const altura = parseFloat(document.getElementById('altura').value) / 100;
  if (peso && altura) {
    const imc = (peso / (altura * altura)).toFixed(2);
    let categoria = '';
    if (imc < 18.5) categoria = 'Bajo peso';
    else if (imc < 25) categoria = 'Normal';
    else if (imc < 30) categoria = 'Sobrepeso';
    else categoria = 'Obesidad';
    document.getElementById('imc-result').innerText = `IMC: ${imc} - ${categoria}`;
  } else {
    alert('Ingresa valores válidos.');
  }
}

// Blog: filtros, búsqueda y carga progresiva
function initBlog() {
  const filterButtons = Array.from(document.querySelectorAll('.blog-filter'));
  const searchInput = document.getElementById('blog-search');
  const cards = Array.from(document.querySelectorAll('.blog-grid .article-card'));
  const loadMoreBtn = document.getElementById('blog-load-more');
  if (!cards.length) return;

  let currentFilter = 'all';
  let searchTerm = '';
  let visibleCount = 6;

  function applyFilters() {
    const matches = cards.filter(card => {
      const cat = (card.getAttribute('data-cat') || '').toLowerCase();
      const title = (card.getAttribute('data-title') || '').toLowerCase();
      const textMatch = !searchTerm || title.includes(searchTerm);
      const catMatch = currentFilter === 'all' || cat === currentFilter;
      return textMatch && catMatch;
    });

    // Primero ocultar todas
    cards.forEach(c => { c.style.display = 'none'; });

    // Mostrar hasta visibleCount
    matches.slice(0, visibleCount).forEach(c => { c.style.display = ''; });

    // Mostrar/ocultar botón Ver más
    if (loadMoreBtn) {
      loadMoreBtn.style.display = matches.length > visibleCount ? '' : 'none';
    }
  }

  // Filtros por categoría
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-filter');
      visibleCount = 6; // reset al cambiar filtro
      applyFilters();
    });
  });

  // Búsqueda en tiempo real
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = (e.target.value || '').toLowerCase();
      visibleCount = 6; // reset al buscar
      applyFilters();
    });
  }

  // Ver más
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      visibleCount += 6;
      applyFilters();
    });
  }

  // Inicial
  applyFilters();
}