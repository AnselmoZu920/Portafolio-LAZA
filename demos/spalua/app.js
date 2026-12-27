'use strict';

(() => {
  const WHATSAPP_NUMBER = '5215510177649';

  const TREATMENTS = [
    // Quiropráctica, Rehabilitación y Fisioterapia (21)
    {
      id: 'acupuntura',
      name: 'Acupuntura',
      category: 'quiropractica',
      goal: 'columna-dolor',
      goalLabel: 'Columna y dolor',
      desc: 'Terapia de estimulación en puntos clave para aliviar dolores crónicos, reducir el estrés y equilibrar el organismo.',
      benefit: 'Favorece la relajación profunda y disminuye la tensión muscular y nerviosa.'
    },
    {
      id: 'aterosclerosis',
      name: 'Aterosclerosis',
      category: 'quiropractica',
      goal: 'bienestar',
      goalLabel: 'Bienestar e inmunidad',
      desc: 'Terapia complementaria enfocada en apoyar la salud circulatoria y el bienestar cardiovascular integral.',
      benefit: 'Acompañamiento personalizado orientado a mejorar hábitos y circulación.'
    },
    {
      id: 'cama-terapeutica',
      name: 'Cama Terapéutica',
      category: 'quiropractica',
      goal: 'columna-dolor',
      goalLabel: 'Columna y dolor',
      desc: 'Sesión de calor infrarrojo y masaje vertebral guiado para descomprimir la espalda y relajar el cuerpo.',
      benefit: 'Ideal para liberar rigidez postural acumulada por trabajo o estrés.'
    },
    {
      id: 'cansancio',
      name: 'Cansancio y Fatiga',
      category: 'quiropractica',
      goal: 'bienestar',
      goalLabel: 'Bienestar e inmunidad',
      desc: 'Protocolo revitalizante para recuperar energía física y mental ante agotamiento acumulado.',
      benefit: 'Ayuda a mejorar el descanso y la vitalidad diaria.'
    },
    {
      id: 'cervicobraquialgia',
      name: 'Cervicobraquialgia',
      category: 'quiropractica',
      goal: 'columna-dolor',
      goalLabel: 'Columna y dolor',
      desc: 'Atención terapéutica focalizada en el dolor que se irradia desde la zona cervical hacia hombros y brazos.',
      benefit: 'Reduce la compresión nerviosa y devuelve movilidad al cuello y brazo.'
    },
    {
      id: 'ciatica',
      name: 'Ciática',
      category: 'quiropractica',
      goal: 'columna-dolor',
      goalLabel: 'Columna y dolor',
      desc: 'Ajuste quiropráctico y terapia descompresiva para aliviar el dolor del nervio ciático y espalda baja.',
      benefit: 'Disminuye el entumecimiento y mejora la postura al caminar o sentarse.'
    },
    {
      id: 'conoterapia',
      name: 'Conoterapia',
      category: 'quiropractica',
      goal: 'bienestar',
      goalLabel: 'Bienestar e inmunidad',
      desc: 'Técnica natural y relajante orientada a la higiene y alivio de la sensación de presión en oídos.',
      benefit: 'Procedimiento suave, indoloro y profundamente reconfortante.'
    },
    {
      id: 'dolor-hombro',
      name: 'Dolor en Hombro',
      category: 'quiropractica',
      goal: 'columna-dolor',
      goalLabel: 'Columna y dolor',
      desc: 'Rehabilitación y liberación articular para lesiones, sobrecarga muscular o limitación de movimiento.',
      benefit: 'Recupera amplitud de movimiento y reduce la inflamación local.'
    },
    {
      id: 'dolores-musculares',
      name: 'Dolores Musculares',
      category: 'quiropractica',
      goal: 'columna-dolor',
      goalLabel: 'Columna y dolor',
      desc: 'Descarga terapéutica para contracturas en cabeza, cuello, hombros y espalda.',
      benefit: 'Alivio inmediato de nudos musculares y tensión postural.'
    },
    {
      id: 'escoliosis',
      name: 'Escoliosis',
      category: 'quiropractica',
      goal: 'columna-dolor',
      goalLabel: 'Columna y dolor',
      desc: 'Seguimiento quiropráctico y ejercicios terapéuticos para mejorar la alineación y estabilidad de columna.',
      benefit: 'Disminuye molestias mecánicas y fortalece el soporte postural.'
    },
    {
      id: 'dorsalgia',
      name: 'Dorsalgia',
      category: 'quiropractica',
      goal: 'columna-dolor',
      goalLabel: 'Columna y dolor',
      desc: 'Tratamiento específico para dolores en la zona media y alta de la espalda derivados de sobrecarga.',
      benefit: 'Restaura la flexibilidad dorsal y alivia la sensación de pesadez.'
    },
    {
      id: 'fibromialgia',
      name: 'Fibromialgia',
      category: 'quiropractica',
      goal: 'bienestar',
      goalLabel: 'Bienestar e inmunidad',
      desc: 'Terapia suave e integrativa orientada a modular puntos sensibles, rigidez y fatiga crónica.',
      benefit: 'Sesiones adaptadas al umbral de sensibilidad de cada paciente.'
    },
    {
      id: 'hemovacuna',
      name: 'HemoVacuna',
      category: 'quiropractica',
      goal: 'bienestar',
      goalLabel: 'Bienestar e inmunidad',
      desc: 'Terapia alternativa orientada a estimular las defensas naturales y el equilibrio inmunológico.',
      benefit: 'Aplicada bajo valoración y medidas sanitarias adecuadas.'
    },
    {
      id: 'hernias-discales',
      name: 'Hernias Discales',
      category: 'quiropractica',
      goal: 'columna-dolor',
      goalLabel: 'Columna y dolor',
      desc: 'Atención conservadora y rehabilitación vertebral para aliviar la presión discal sin cirugía.',
      benefit: 'Enfoque progresivo para disminuir dolor irradiado y proteger tu columna.'
    },
    {
      id: 'infiltracion-rodillas',
      name: 'Infiltración de Rodillas',
      category: 'quiropractica',
      goal: 'columna-dolor',
      goalLabel: 'Columna y dolor',
      desc: 'Procedimiento focalizado para aliviar desgaste articular, inflamación y molestia al caminar.',
      benefit: 'Contribuye a mejorar la movilidad y reducir el dolor articular.'
    },
    {
      id: 'lesiones-corporales',
      name: 'Lesiones Corporales',
      category: 'quiropractica',
      goal: 'columna-dolor',
      goalLabel: 'Columna y dolor',
      desc: 'Rehabilitación física tras esguinces, distensiones deportivas o golpes musculares.',
      benefit: 'Acelera la recuperación funcional de forma segura y guiada.'
    },
    {
      id: 'maderoterapia',
      name: 'Maderoterapia',
      category: 'quiropractica',
      goal: 'corporal',
      goalLabel: 'Moldeo corporal',
      desc: 'Masaje terapéutico con instrumentos anatómicos de madera que activa circulación y relaja tejidos.',
      benefit: 'Tonifica, combate la retención de líquidos y libera tensión profunda.'
    },
    {
      id: 'post-covid',
      name: 'Recuperación Post-Covid',
      category: 'quiropractica',
      goal: 'bienestar',
      goalLabel: 'Bienestar e inmunidad',
      desc: 'Plan integral de apoyo respiratorio, energético y físico para secuelas de cansancio o debilidad.',
      benefit: 'Ayuda a restablecer tu ritmo y vitalidad progresivamente.'
    },
    {
      id: 'pruebas-covid',
      name: 'Pruebas Covid',
      category: 'quiropractica',
      goal: 'bienestar',
      goalLabel: 'Bienestar e inmunidad',
      desc: 'Aplicación de pruebas diagnósticas rápidas en un entorno higiénico y con atención oportuna.',
      benefit: 'Resultados ágiles con protocolos sanitarios permanentes.'
    },
    {
      id: 'sistema-inmune',
      name: 'Refuerzo del Sistema Inmune',
      category: 'quiropractica',
      goal: 'bienestar',
      goalLabel: 'Bienestar e inmunidad',
      desc: 'Terapias preventivas enfocadas en fortalecer la respuesta natural de tu organismo.',
      benefit: 'Ideal en cambios de temporada o periodos de alto estrés.'
    },
    {
      id: 'sueroterapia',
      name: 'Sueroterapia',
      category: 'quiropractica',
      goal: 'bienestar',
      goalLabel: 'Bienestar e inmunidad',
      desc: 'Administración de sueros con vitaminas y oligoelementos para hidratar y revitalizar desde el interior.',
      benefit: 'Absorción directa para impulsar energía, defensas y bienestar.'
    },

    // Cosmiatría Avanzada y Estética Cosmética (10)
    {
      id: 'tratamientos-faciales',
      name: 'Tratamientos Faciales',
      category: 'cosmiatria',
      goal: 'facial',
      goalLabel: 'Cuidado facial',
      desc: 'Limpieza profunda, hidratación y renovación celular adaptada a cada tipo de piel.',
      benefit: 'Piel más luminosa, suave y libre de impurezas desde la primera sesión.'
    },
    {
      id: 'drenaje-linfatico',
      name: 'Drenaje Linfático',
      category: 'cosmiatria',
      goal: 'corporal',
      goalLabel: 'Moldeo corporal',
      desc: 'Masaje suave y rítmico que estimula el sistema linfático para disminuir hinchazón y toxinas.',
      benefit: 'Sensación de ligereza inmediata, ideal también como apoyo post-tratamiento.'
    },
    {
      id: 'botox',
      name: 'Aplicación de Botox',
      category: 'cosmiatria',
      goal: 'facial',
      goalLabel: 'Cuidado facial',
      desc: 'Suavizado estético de líneas de expresión preservando un gesto natural y descansado.',
      benefit: 'Resultados armoniosos tras una valoración facial personalizada.'
    },
    {
      id: 'control-peso',
      name: 'Control de Peso',
      category: 'cosmiatria',
      goal: 'corporal',
      goalLabel: 'Moldeo corporal',
      desc: 'Acompañamiento integral y tratamientos reductivos para alcanzar metas saludables de peso y medidas.',
      benefit: 'Enfoque realista, constante y adaptado a tu estilo de vida.'
    },
    {
      id: 'levantamiento-gluteos',
      name: 'Levantamiento de Glúteos',
      category: 'cosmiatria',
      goal: 'corporal',
      goalLabel: 'Moldeo corporal',
      desc: 'Protocolo estético no invasivo orientado a reafirmar, tonificar y dar contorno natural.',
      benefit: 'Mejora la firmeza de la piel sin tiempo de reposo prolongado.'
    },
    {
      id: 'peptonas',
      name: 'Peptonas',
      category: 'cosmiatria',
      goal: 'corporal',
      goalLabel: 'Moldeo corporal',
      desc: 'Nutrientes celulares aplicados en protocolos de tonificación muscular y revitalización tisular.',
      benefit: 'Apoya la firmeza corporal y recuperación del tono muscular.'
    },
    {
      id: 'hilos-pdo',
      name: 'Hilos PDO',
      category: 'cosmiatria',
      goal: 'facial',
      goalLabel: 'Cuidado facial',
      desc: 'Efecto tensor y bioestimulación de colágeno para mejorar la firmeza del rostro y cuello.',
      benefit: 'Rejuvenecimiento progresivo sin cirugía y aspecto natural.'
    },
    {
      id: 'verrugas',
      name: 'Retiro de Verrugas',
      category: 'cosmiatria',
      goal: 'facial',
      goalLabel: 'Cuidado facial',
      desc: 'Eliminación estética cuidada y precisa de lesiones superficiales de la piel.',
      benefit: 'Procedimiento rápido con indicaciones claras de cuidado posterior.'
    },
    {
      id: 'relleno-labios',
      name: 'Relleno de Labios',
      category: 'cosmiatria',
      goal: 'facial',
      goalLabel: 'Cuidado facial',
      desc: 'Hidratación, definición y volumen equilibrado respetando la armonía natural de tu rostro.',
      benefit: 'Acabado sutil y personalizado según tus facciones.'
    },
    {
      id: 'maquillaje-permanente',
      name: 'Maquillaje Permanente',
      category: 'cosmiatria',
      goal: 'facial',
      goalLabel: 'Cuidado facial',
      desc: 'Micropigmentación estética para definir cejas, delineado o labios con acabado duradero.',
      benefit: 'Realza tu expresión diaria ahorrando tiempo en tu rutina.'
    }
  ];

  const BRANCHES = {
    coacalco: {
      name: 'Sucursal Coacalco',
      address: 'Gorriones, Parque Residencial Coacalco, 55720 San Francisco Coacalco, Méx.',
      map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3758.062171023702!2d-99.08468618517668!3d19.624639639597202!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1f335a6a86045%3A0x29c343938b50e157!2sCentro%20Terap%C3%A9utico%20Lua!5e0!3m2!1ses-419!2smx!4v1661017433279!5m2!1ses-419!2smx',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=19.6246396,-99.0846862'
    },
    gam: {
      name: 'Sucursal Gustavo A. Madero',
      address: 'Alcaldía Gustavo A. Madero, Ciudad de México — Centro Terapéutico Integral y Spa Lúa.',
      map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3760.0021736709914!2d-99.13695548517768!3d19.541520242252624!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1f7a6d8f69163%3A0x179ff394807b1a73!2sCentro%20Terap%C3%A9utico%20Integral%20y%20Spa%20L%C3%BAa!5e0!3m2!1ses-419!2smx!4v1666054519879!5m2!1ses-419!2smx',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=19.5415202,-99.1369555'
    }
  };

  /* ------------------------------------------------------------------------
     Estado de la aplicación
     ------------------------------------------------------------------------ */
  const state = {
    category: 'todos',
    goal: 'todos',
    search: '',
    showAll: false,
    selectedIds: new Set(),
    bookingBranch: 'Sucursal Coacalco',
    bookingSlot: 'Mañana (9:00 – 13:00)'
  };

  const INITIAL_VISIBLE = 9;

  /* ------------------------------------------------------------------------
     Header sticky y menú móvil
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  window.addEventListener(
    'scroll',
    () => {
      siteHeader?.classList.toggle('is-scrolled', window.scrollY > 12);
    },
    { passive: true }
  );

  menuToggle?.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('is-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  /* ------------------------------------------------------------------------
     Estado en vivo de horario (zona horaria Ciudad de México)
     ------------------------------------------------------------------------ */
  function updateLiveStatus() {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Mexico_City',
      weekday: 'short',
      hour: 'numeric',
      hour12: false
    }).formatToParts(now);

    const weekdayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const dayStr = parts.find((p) => p.type === 'weekday')?.value || 'Mon';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 12);
    const dayIndex = weekdayMap[dayStr] ?? 1;

    const isOpen = dayIndex >= 1 && dayIndex <= 6 && hour >= 9 && hour < 20;

    const heroPill = document.getElementById('live-status-pill');
    const heroText = document.getElementById('live-status-text');
    const hoursPill = document.getElementById('hours-status-pill');
    const hoursText = document.getElementById('hours-status-text');

    if (heroPill && heroText) {
      heroPill.classList.toggle('is-open', isOpen);
      heroPill.classList.toggle('is-closed', !isOpen);
      heroText.textContent = isOpen ? 'Abierto ahora · Hasta 8:00 pm' : 'Cerrado ahora · Lun–Sáb 9–20 h';
    }

    if (hoursPill && hoursText) {
      hoursPill.classList.toggle('is-open', isOpen);
      hoursPill.classList.toggle('is-closed', !isOpen);
      hoursText.textContent = isOpen ? 'Abierto ahora' : 'Cerrado ahora';
    }

    document.querySelectorAll('#hours-list .hours-row').forEach((row) => {
      if (Number(row.dataset.day) === dayIndex) {
        row.classList.add('is-today');
        const firstSpan = row.querySelector('span');
        if (firstSpan && !firstSpan.querySelector('.today-badge')) {
          const badge = document.createElement('span');
          badge.className = 'today-badge';
          badge.textContent = 'Hoy';
          firstSpan.appendChild(badge);
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Toast discreto
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2400);
  }

  /* ------------------------------------------------------------------------
     Catálogo interactivo de tratamientos
     ------------------------------------------------------------------------ */
  const gridEl = document.getElementById('treatments-grid');
  const countEl = document.getElementById('results-count');
  const selectedCounterEl = document.getElementById('selected-counter');
  const showMoreWrap = document.getElementById('show-more-wrap');
  const showMoreBtn = document.getElementById('show-more-btn');
  const selectionBar = document.getElementById('selection-bar');
  const selectionBarText = document.getElementById('selection-bar-text');
  const searchInput = document.getElementById('treatment-search');

  function normalizeText(str) {
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function getFilteredTreatments() {
    const q = normalizeText(state.search.trim());
    return TREATMENTS.filter((item) => {
      const catMatch = state.category === 'todos' || item.category === state.category;
      const goalMatch = state.goal === 'todos' || item.goal === state.goal;
      const searchMatch =
        !q ||
        normalizeText(item.name).includes(q) ||
        normalizeText(item.desc).includes(q) ||
        normalizeText(item.goalLabel).includes(q);
      return catMatch && goalMatch && searchMatch;
    });
  }

  function toggleTreatmentSelection(id) {
    const item = TREATMENTS.find((t) => t.id === id);
    if (!item) return;
    if (state.selectedIds.has(id)) {
      state.selectedIds.delete(id);
      showToast(`Quitado: ${item.name}`);
    } else {
      state.selectedIds.add(id);
      showToast(`Añadido a tu cita: ${item.name}`);
    }
    renderTreatments();
    syncBookingUI();
  }

  function renderTreatments() {
    if (!gridEl) return;
    const filtered = getFilteredTreatments();
    const isFiltering =
      state.category !== 'todos' || state.goal !== 'todos' || state.search.trim().length > 0;
    const shouldLimit = !isFiltering && !state.showAll && filtered.length > INITIAL_VISIBLE;
    const visibleItems = shouldLimit ? filtered.slice(0, INITIAL_VISIBLE) : filtered;

    countEl.textContent =
      filtered.length === TREATMENTS.length
        ? `Mostrando ${visibleItems.length} de ${TREATMENTS.length} tratamientos`
        : `${filtered.length} ${filtered.length === 1 ? 'tratamiento encontrado' : 'tratamientos encontrados'}`;

    gridEl.innerHTML = '';

    if (visibleItems.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.style.gridColumn = '1 / -1';
      empty.innerHTML =
        '<p>No encontramos tratamientos con ese criterio. Prueba buscando otra palabra o limpia los filtros.</p>';
      gridEl.appendChild(empty);
      showMoreWrap.hidden = true;
      return;
    }

    const fragment = document.createDocumentFragment();
    visibleItems.forEach((item) => {
      const isSelected = state.selectedIds.has(item.id);
      const card = document.createElement('article');
      card.className = `treatment-card${isSelected ? ' is-selected' : ''}`;

      const catLabel = item.category === 'quiropractica' ? 'Quiropráctica' : 'Cosmiatría';
      const catClass = item.category === 'quiropractica' ? 'treatment-cat--quiro' : 'treatment-cat--cosmi';

      card.innerHTML = `
        <div class="treatment-top">
          <span class="treatment-cat ${catClass}">${catLabel}</span>
          <span class="treatment-goal">${item.goalLabel}</span>
        </div>
        <h3 class="treatment-title">${item.name}</h3>
        <p class="treatment-desc">${item.desc}</p>
        <div class="treatment-actions">
          <button type="button" class="detail-link" data-detail="${item.id}">Ver detalle</button>
          <button type="button" class="select-btn" data-select="${item.id}" aria-pressed="${isSelected}">
            ${isSelected ? '✓ Seleccionado' : '+ Seleccionar'}
          </button>
        </div>
      `;
      fragment.appendChild(card);
    });

    gridEl.appendChild(fragment);

    if (shouldLimit) {
      showMoreWrap.hidden = false;
      showMoreBtn.textContent = `Ver los ${filtered.length} tratamientos`;
    } else if (!isFiltering && state.showAll) {
      showMoreWrap.hidden = false;
      showMoreBtn.textContent = 'Mostrar menos';
    } else {
      showMoreWrap.hidden = true;
    }
  }

  gridEl?.addEventListener('click', (event) => {
    const selectBtn = event.target.closest('[data-select]');
    if (selectBtn) {
      toggleTreatmentSelection(selectBtn.dataset.select);
      return;
    }
    const detailBtn = event.target.closest('[data-detail]');
    if (detailBtn) {
      openTreatmentModal(detailBtn.dataset.detail);
    }
  });

  showMoreBtn?.addEventListener('click', () => {
    state.showAll = !state.showAll;
    renderTreatments();
  });

  // Filtros por especialidad
  const catTabs = Array.from(document.querySelectorAll('.cat-tab'));

  function setCategory(cat) {
    state.category = cat;
    catTabs.forEach((tab) => {
      const active = tab.dataset.category === cat;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    renderTreatments();
  }

  catTabs.forEach((tab) => {
    tab.addEventListener('click', () => setCategory(tab.dataset.category));
  });

  // Botones de salto desde las tarjetas de Especialidades
  document.querySelectorAll('[data-jump-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setCategory(btn.dataset.jumpCategory);
      document.getElementById('tratamientos')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Filtros por objetivo
  const goalChips = Array.from(document.querySelectorAll('.goal-chip'));
  goalChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      state.goal = chip.dataset.goal;
      goalChips.forEach((c) => c.classList.toggle('is-active', c === chip));
      renderTreatments();
    });
  });

  // Búsqueda en vivo
  searchInput?.addEventListener('input', (event) => {
    state.search = event.target.value;
    renderTreatments();
  });

  /* ------------------------------------------------------------------------
     Modal de detalle de tratamiento
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('treatment-modal');
  const modalClose = document.getElementById('t-modal-close');
  const modalCat = document.getElementById('t-modal-cat');
  const modalTitle = document.getElementById('t-modal-title');
  const modalDesc = document.getElementById('t-modal-desc');
  const modalHighlights = document.getElementById('t-modal-highlights');
  const modalSelectBtn = document.getElementById('t-modal-select');
  const modalWaLink = document.getElementById('t-modal-wa');
  let activeModalId = null;
  let lastFocus = null;

  function openTreatmentModal(id) {
    const item = TREATMENTS.find((t) => t.id === id);
    if (!item || !modal) return;
    activeModalId = id;
    lastFocus = document.activeElement;

    const isQuiro = item.category === 'quiropractica';
    modalCat.className = `treatment-cat ${isQuiro ? 'treatment-cat--quiro' : 'treatment-cat--cosmi'}`;
    modalCat.textContent = isQuiro ? 'Quiropráctica y Rehabilitación' : 'Cosmiatría y Estética';
    modalTitle.textContent = item.name;
    modalDesc.textContent = item.desc;
    modalHighlights.innerHTML = `
      <div><strong>Beneficio principal:</strong> ${item.benefit}</div>
      <div><strong>Enfoque:</strong> ${item.goalLabel}</div>
      <div><strong>Disponibilidad:</strong> Lunes a Sábado, 9:00 am – 8:00 pm en ambas sucursales.</div>
    `;

    const isSelected = state.selectedIds.has(id);
    modalSelectBtn.textContent = isSelected ? 'Quitar de mi cita' : 'Agregar a mi cita';

    const directMsg = `Hola, buen día. Quiero agendar una cita o recibir información sobre ${item.name} en Spa Lúa.`;
    modalWaLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(directMsg)}`;

    modal.hidden = false;
    requestAnimationFrame(() => {
      modal.classList.add('is-open');
      document.body.classList.add('modal-open');
      modalClose?.focus();
    });
  }

  function closeTreatmentModal() {
    if (!modal || modal.hidden) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    setTimeout(() => {
      modal.hidden = true;
      lastFocus?.focus?.();
    }, 170);
  }

  modalSelectBtn?.addEventListener('click', () => {
    if (!activeModalId) return;
    toggleTreatmentSelection(activeModalId);
    const isSelected = state.selectedIds.has(activeModalId);
    modalSelectBtn.textContent = isSelected ? 'Quitar de mi cita' : 'Agregar a mi cita';
  });

  modalClose?.addEventListener('click', closeTreatmentModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeTreatmentModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeTreatmentModal();
  });

  /* ------------------------------------------------------------------------
     Tabs de Filosofía (Misión / Visión / Objetivo)
     ------------------------------------------------------------------------ */
  const philTabs = Array.from(document.querySelectorAll('.phil-tab'));
  const philPanels = Array.from(document.querySelectorAll('.phil-panel'));

  philTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.phil;
      philTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      philPanels.forEach((p) => {
        p.classList.toggle('is-active', p.id === `phil-${target}`);
      });
    });
  });

  /* ------------------------------------------------------------------------
     Selector interactivo de sucursales
     ------------------------------------------------------------------------ */
  const branchTabs = Array.from(document.querySelectorAll('.branch-tab'));
  const branchNameEl = document.getElementById('branch-name');
  const branchAddressEl = document.getElementById('branch-address');
  const branchMapEl = document.getElementById('branch-map');
  const branchDirectionsEl = document.getElementById('branch-directions');

  branchTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.branch;
      const info = BRANCHES[key];
      if (!info) return;
      branchTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      branchNameEl.textContent = info.name;
      branchAddressEl.textContent = info.address;
      branchMapEl.src = info.map;
      branchMapEl.title = `Mapa de ubicación de ${info.name}`;
      if (branchDirectionsEl && info.mapsUrl) {
        branchDirectionsEl.href = info.mapsUrl;
      }
    });
  });

  /* ------------------------------------------------------------------------
     Constructor interactivo de cita por WhatsApp
     ------------------------------------------------------------------------ */
  const quickSelect = document.getElementById('quick-add-treatment');
  const bookingChipsEl = document.getElementById('booking-chips');
  const bookingNameInput = document.getElementById('booking-name');
  const bookingDateInput = document.getElementById('booking-date');
  const bookingNotesInput = document.getElementById('booking-notes');
  const summaryBranchEl = document.getElementById('summary-branch');
  const summarySlotEl = document.getElementById('summary-slot');
  const summaryTreatmentsEl = document.getElementById('summary-treatments');
  const whatsappPreviewEl = document.getElementById('whatsapp-preview');
  const whatsappSubmitEl = document.getElementById('whatsapp-submit');
  const copyBookingBtn = document.getElementById('copy-booking-btn');

  // Llenar selector rápido con los 31 tratamientos
  if (quickSelect) {
    const quiroGroup = document.createElement('optgroup');
    quiroGroup.label = 'Quiropráctica y Rehabilitación';
    const cosmiGroup = document.createElement('optgroup');
    cosmiGroup.label = 'Cosmiatría y Estética';

    TREATMENTS.forEach((t) => {
      const opt = document.createElement('option');
      opt.value = t.id;
      opt.textContent = t.name;
      if (t.category === 'quiropractica') quiroGroup.appendChild(opt);
      else cosmiGroup.appendChild(opt);
    });

    quickSelect.append(quiroGroup, cosmiGroup);
    quickSelect.addEventListener('change', () => {
      if (quickSelect.value) {
        if (!state.selectedIds.has(quickSelect.value)) {
          toggleTreatmentSelection(quickSelect.value);
        }
        quickSelect.value = '';
      }
    });
  }

  // Botones de sucursal y horario en el formulario
  const bookBranchBtns = Array.from(document.querySelectorAll('[data-book-branch]'));
  bookBranchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.bookingBranch = btn.dataset.bookBranch;
      bookBranchBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      syncBookingUI();
    });
  });

  const bookSlotBtns = Array.from(document.querySelectorAll('[data-book-slot]'));
  bookSlotBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.bookingSlot = btn.dataset.bookSlot;
      bookSlotBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      syncBookingUI();
    });
  });

  [bookingNameInput, bookingDateInput, bookingNotesInput].forEach((el) => {
    el?.addEventListener('input', syncBookingUI);
  });

  function buildWhatsappMessage() {
    const selectedNames = TREATMENTS.filter((t) => state.selectedIds.has(t.id)).map((t) => t.name);
    const name = bookingNameInput?.value.trim();
    const dateVal = bookingDateInput?.value;
    const notes = bookingNotesInput?.value.trim();

    const lines = [
      name ? `Hola, buen día. Soy ${name} y me gustaría agendar una cita en Spa Lúa.` : 'Hola, buen día. Me gustaría agendar una cita en Spa Lúa.',
      `• Sucursal: ${state.bookingBranch}`,
      `• Tratamiento(s): ${selectedNames.length ? selectedNames.join(', ') : 'Valoración general'}`,
      `• Horario preferido: ${state.bookingSlot}`
    ];

    if (dateVal) {
      lines.push(`• Fecha sugerida: ${dateVal}`);
    }
    if (notes) {
      lines.push(`• Comentarios: ${notes}`);
    }

    return lines.join('\n');
  }

  let bookingInView = false;

  function updateSelectionBarVisibility() {
    const count = state.selectedIds.size;
    const shouldShow = count > 0 && !bookingInView;
    if (selectionBar && selectionBarText) {
      selectionBar.classList.toggle('is-visible', shouldShow);
      selectionBarText.textContent = `${count} ${count === 1 ? 'tratamiento seleccionado' : 'tratamientos seleccionados'}`;
    }
    document.body.classList.toggle('has-selection-bar', shouldShow);
  }

  function syncBookingUI() {
    const selectedItems = TREATMENTS.filter((t) => state.selectedIds.has(t.id));
    const count = selectedItems.length;

    if (selectedCounterEl) {
      selectedCounterEl.textContent = `${count} ${count === 1 ? 'seleccionado' : 'seleccionados'} para tu cita`;
    }

    updateSelectionBarVisibility();

    if (bookingChipsEl) {
      bookingChipsEl.innerHTML = '';
      selectedItems.forEach((item) => {
        const chip = document.createElement('span');
        chip.className = 'selected-chip';
        chip.innerHTML = `
          <span>${item.name}</span>
          <button type="button" aria-label="Quitar ${item.name}" data-remove-chip="${item.id}">×</button>
        `;
        bookingChipsEl.appendChild(chip);
      });
    }

    summaryBranchEl.textContent = state.bookingBranch;
    summarySlotEl.textContent = state.bookingSlot;
    summaryTreatmentsEl.textContent = count > 0 ? selectedItems.map((i) => i.name).join(', ') : 'Valoración general';

    const msg = buildWhatsappMessage();
    whatsappPreviewEl.textContent = msg;
    whatsappSubmitEl.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  }

  bookingChipsEl?.addEventListener('click', (event) => {
    const removeBtn = event.target.closest('[data-remove-chip]');
    if (removeBtn) {
      toggleTreatmentSelection(removeBtn.dataset.removeChip);
    }
  });

  copyBookingBtn?.addEventListener('click', async () => {
    const msg = buildWhatsappMessage();
    try {
      await navigator.clipboard.writeText(msg);
      showToast('Resumen de cita copiado');
    } catch {
      showToast('Listo para enviar por WhatsApp');
    }
  });

  /* ------------------------------------------------------------------------
     Animaciones suaves al aparecer en pantalla + observador de #agendar
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));

    const bookingSection = document.getElementById('agendar');
    if (bookingSection) {
      const bookingObserver = new IntersectionObserver(
        (entries) => {
          bookingInView = entries[0]?.isIntersecting ?? false;
          updateSelectionBarVisibility();
        },
        { threshold: 0.15 }
      );
      bookingObserver.observe(bookingSection);
    }
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Año dinámico
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Inicialización
  updateLiveStatus();
  renderTreatments();
  syncBookingUI();
})();
