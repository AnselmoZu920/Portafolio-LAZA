'use strict';

(() => {
  const PROJECTS = {
    spalua: {
      title: 'Centro Terapéutico y Spa Lúa',
      category: 'Sitios Web',
      image: 'assets/img/project-spalua.webp',
      imageAlt: 'Vista previa del sitio Centro Terapéutico y Spa Lúa',
      description:
        'Sitio web editorial e interactivo para un centro de quiropráctica, rehabilitación física y cosmiatría avanzada. Incluye explorador con búsqueda de 31 tratamientos, selector de sucursales con mapas, horario en vivo y constructor de citas por WhatsApp.',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX', 'WhatsApp Booking'],
      links: [
        { label: 'Ver sitio', href: 'demos/spalua/index.html', external: false, primary: true },
        { label: 'Repositorio', href: 'https://github.com/AnselmoZu920/CentroSpaLua', external: true, primary: false }
      ]
    },
    'catalogo-natura': {
      title: 'Catálogo Natura & Avon — Consultora Elizabeth',
      category: 'Sitios Web',
      image: 'assets/img/project-catalogo-natura.webp',
      imageAlt: 'Vista previa del Catálogo Digital Natura y Avon de Consultora Elizabeth',
      description:
        'Catálogo digital interactivo para Consultora Elizabeth con revistas del ciclo vigente, búsqueda y filtrado por marca (Natura y Avon) y categoría, lista de pedido con cálculo estimado en MXN, pedidos especiales por código y envío directo por WhatsApp.',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Catálogo Digital', 'WhatsApp'],
      links: [
        { label: 'Ver sitio', href: 'https://consultora-natura-eav.netlify.app/', external: true, primary: true },
        { label: 'Repositorio', href: 'https://github.com/AnselmoZu920/catalogo-elizabeth', external: true, primary: false }
      ]
    },
    pokedex: {
      title: 'PokéDex Interactiva',
      category: 'APIs & Apps',
      image: 'assets/img/project-pokedex.webp',
      imageAlt: 'Vista previa de la aplicación PokéDex Interactiva',
      description:
        'Aplicación web que consume la API pública PokéAPI para explorar Pokémon por páginas, consultar su número, imagen oficial y estadísticas base (HP, Ataque y Defensa) mediante tarjetas interactivas.',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'PokéAPI', 'Fetch API'],
      links: [
        { label: 'Abrir demo local', href: 'pokedex/index.html', external: false, primary: true },
        { label: 'Sitio en Netlify', href: 'https://pokedexlaza.netlify.app/', external: true, primary: false },
        { label: 'Repositorio', href: 'https://github.com/AnselmoZu920/PokeDex', external: true, primary: false }
      ]
    },
    portfolio: {
      title: 'Portafolio Personal (LAZA)',
      category: 'Sitios Web',
      image: 'assets/img/project-portfolio.webp',
      imageAlt: 'Vista previa del Portafolio Personal de Luis Anselmo Zuñiga',
      description:
        'Portafolio profesional modernizado con paleta neutra, navegación por pestañas, tema oscuro/claro, optimización de imágenes WebP y animaciones simplificadas sin dependencias pesadas.',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Accesibilidad', 'WebP'],
      links: [
        { label: 'Ver sitio', href: 'https://anselmozu.netlify.app', external: true, primary: true },
        { label: 'Repositorio', href: 'https://github.com/AnselmoZu920/Portafolio-LAZA', external: true, primary: false }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     Tema oscuro / claro
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('portfolio-theme');

  if (savedTheme === 'light' || savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }

  themeToggle?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
  });

  /* ------------------------------------------------------------------------
     Sidebar colapsable en móvil
     ------------------------------------------------------------------------ */
  const sidebar = document.getElementById('sidebar');
  const sidebarToggle = document.getElementById('sidebar-toggle');

  sidebarToggle?.addEventListener('click', () => {
    const isOpen = sidebar.classList.toggle('is-open');
    sidebarToggle.setAttribute('aria-expanded', String(isOpen));
    sidebarToggle.setAttribute(
      'aria-label',
      isOpen ? 'Ocultar información de contacto' : 'Mostrar información de contacto'
    );
    const label = sidebarToggle.querySelector('.sidebar-toggle-label');
    if (label) {
      label.textContent = isOpen ? 'Ocultar contacto' : 'Mostrar contacto';
    }
  });

  /* ------------------------------------------------------------------------
     Navegación por pestañas + sincronización con URL hash
     ------------------------------------------------------------------------ */
  const navbar = document.querySelector('.navbar');
  const tabButtons = Array.from(document.querySelectorAll('[data-tab]'));
  const tabPanels = Array.from(document.querySelectorAll('.tab-panel'));
  let ignoreScrollUntil = 0;

  function showNavbar() {
    navbar?.classList.remove('is-hidden');
  }

  function activateTab(tabId, updateHash = true) {
    const targetPanel = document.getElementById(`panel-${tabId}`);
    if (!targetPanel) return;

    tabButtons.forEach((btn) => {
      const isMatch = btn.dataset.tab === tabId;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    tabPanels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.id === `panel-${tabId}`);
    });

    if (updateHash && window.location.hash !== `#${tabId}`) {
      history.replaceState(null, '', `#${tabId}`);
    }

    showNavbar();

    if (window.innerWidth < 1024) {
      ignoreScrollUntil = Date.now() + 500;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activateTab(btn.dataset.tab, true);
    });
  });

  function syncTabFromHash() {
    const hash = window.location.hash.replace('#', '');
    if (hash && document.getElementById(`panel-${hash}`)) {
      activateTab(hash, false);
    }
  }

  window.addEventListener('hashchange', syncTabFromHash);
  syncTabFromHash();

  /* ------------------------------------------------------------------------
     Barra flotante inferior: ocultar al bajar y mostrar al subir
     ------------------------------------------------------------------------ */
  let lastScrollY = window.scrollY;
  let scrollTicking = false;

  function handleNavbarScroll() {
    scrollTicking = false;
    if (!navbar) return;

    const currentScrollY = Math.max(0, window.scrollY);

    if (window.innerWidth >= 1024) {
      showNavbar();
      lastScrollY = currentScrollY;
      return;
    }

    if (Date.now() < ignoreScrollUntil || currentScrollY <= 24) {
      showNavbar();
      lastScrollY = currentScrollY;
      return;
    }

    const delta = currentScrollY - lastScrollY;

    if (delta > 8 && currentScrollY > 48) {
      navbar.classList.add('is-hidden');
      lastScrollY = currentScrollY;
    } else if (delta < -6) {
      navbar.classList.remove('is-hidden');
      lastScrollY = currentScrollY;
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(handleNavbarScroll);
      }
    },
    { passive: true }
  );

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) {
      showNavbar();
    }
  });

  /* ------------------------------------------------------------------------
     Filtro de proyectos (escritorio y selector móvil)
     ------------------------------------------------------------------------ */
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const selectBox = document.getElementById('filter-select-box');
  const selectTrigger = document.getElementById('filter-select-trigger');
  const selectLabel = document.getElementById('filter-select-label');
  const selectOptions = Array.from(document.querySelectorAll('.filter-select-option'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  function applyFilter(category, labelText) {
    filterBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.filter === category);
    });

    selectOptions.forEach((opt) => {
      opt.classList.toggle('is-active', opt.dataset.filter === category);
    });

    if (selectLabel && labelText) {
      selectLabel.textContent = labelText;
    }

    projectCards.forEach((card) => {
      const matches = category === 'todos' || card.dataset.category === category;
      card.classList.toggle('is-hidden', !matches);
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.filter, btn.textContent.trim());
    });
  });

  selectTrigger?.addEventListener('click', () => {
    const isOpen = selectBox.classList.toggle('is-open');
    selectTrigger.setAttribute('aria-expanded', String(isOpen));
  });

  selectOptions.forEach((opt) => {
    opt.addEventListener('click', () => {
      applyFilter(opt.dataset.filter, opt.textContent.trim());
      selectBox.classList.remove('is-open');
      selectTrigger.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (event) => {
    if (selectBox && !selectBox.contains(event.target)) {
      selectBox.classList.remove('is-open');
      selectTrigger?.setAttribute('aria-expanded', 'false');
    }
  });

  /* ------------------------------------------------------------------------
     Modal de detalle de proyecto
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalImage = document.getElementById('modal-image');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const modalStack = document.getElementById('modal-stack');
  const modalActions = document.getElementById('modal-actions');

  let lastFocusedElement = null;

  function openProjectModal(projectId) {
    const data = PROJECTS[projectId];
    if (!data || !modal) return;

    lastFocusedElement = document.activeElement;

    modalImage.src = data.image;
    modalImage.alt = data.imageAlt;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;

    modalStack.innerHTML = '';
    data.stack.forEach((tech) => {
      const span = document.createElement('span');
      span.className = 'tag tag-accent';
      span.textContent = tech;
      modalStack.appendChild(span);
    });

    modalActions.innerHTML = '';
    data.links.forEach((item) => {
      const link = document.createElement('a');
      link.href = item.href;
      link.className = item.primary ? 'btn btn-accent' : 'btn btn-secondary';
      link.textContent = item.label;
      if (item.external) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      modalActions.appendChild(link);
    });

    modal.hidden = false;
    requestAnimationFrame(() => {
      modal.classList.add('is-open');
      document.body.classList.add('modal-open');
      modalClose?.focus();
    });
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    setTimeout(() => {
      modal.hidden = true;
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    }, 160);
  }

  document.querySelectorAll('.project-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const card = trigger.closest('.project-card');
      if (card?.dataset.projectId) {
        openProjectModal(card.dataset.projectId);
      }
    });
  });

  modalClose?.addEventListener('click', closeProjectModal);

  modal?.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeProjectModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.hidden) {
      closeProjectModal();
    }
  });

  /* ------------------------------------------------------------------------
     Copiar correo y notificación discreta
     ------------------------------------------------------------------------ */
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast('Correo copiado al portapapeles');
      } catch {
        showToast(text);
      }
    });
  });

  /* ------------------------------------------------------------------------
     Formulario de contacto (validación + composición mailto)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Por favor completa todos los campos.';
      formStatus.className = 'form-status is-error';
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      formStatus.textContent = 'Ingresa un correo electrónico válido.';
      formStatus.className = 'form-status is-error';
      return;
    }

    const subject = encodeURIComponent(`Contacto desde Portafolio — ${name}`);
    const body = encodeURIComponent(`Nombre: ${name}\nCorreo: ${email}\n\n${message}`);
    window.location.href = `mailto:anselmozu90@gmail.com?subject=${subject}&body=${body}`;

    formStatus.textContent = 'Se abrió tu aplicación de correo con el mensaje listo para enviar.';
    formStatus.className = 'form-status is-success';
    contactForm.reset();
  });

  /* ------------------------------------------------------------------------
     Año dinámico en el pie
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
