/* ==========================================================================
   UNIRESERVA — LÓGICA DE LA APLICACIÓN (JAVASCRIPT PURO)
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. DATOS FICTICIOS REALISTAS (SIMULACIÓN FUNCIONAL)
     ------------------------------------------------------------------------ */
  const TIME_SLOTS = [
    '08:00 - 10:00',
    '10:00 - 12:00',
    '12:00 - 14:00',
    '14:00 - 16:00',
    '16:00 - 18:00',
    '18:00 - 20:00'
  ];

  const ROOMS_CATALOG = [
    {
      id: 'sala-c101',
      name: 'Sala A-101 · Cabina Silenciosa',
      campus: 'Campus Central',
      location: 'Biblioteca General, Piso 1',
      capacity: 2,
      noiseLevel: 'Silencio absoluto',
      accessible: true,
      features: ['Wi-Fi 6', 'Enchufes USB-C', 'Lámpara regulable', 'Acceso PMR'],
      occupiedByDefault: ['10:00 - 12:00', '16:00 - 18:00']
    },
    {
      id: 'sala-c204',
      name: 'Sala A-204 · Colaboración Ágil',
      campus: 'Campus Central',
      location: 'Biblioteca General, Piso 2',
      capacity: 6,
      noiseLevel: 'Trabajo en equipo',
      accessible: true,
      features: ['Pantalla 55" HDMI', 'Pizarra acrílica', 'Wi-Fi 6', 'Acceso PMR'],
      occupiedByDefault: ['12:00 - 14:00']
    },
    {
      id: 'sala-c302',
      name: 'Sala B-302 · Seminario Central',
      campus: 'Campus Central',
      location: 'Biblioteca General, Piso 3',
      capacity: 8,
      noiseLevel: 'Trabajo en equipo',
      accessible: false,
      features: ['Pantalla 65" HDMI', 'Pizarra doble', 'Aire acondicionado', 'Wi-Fi 6'],
      occupiedByDefault: ['08:00 - 10:00', '14:00 - 16:00']
    },
    {
      id: 'sala-c210',
      name: 'Sala B-210 · Estudio Grupal',
      campus: 'Campus Central',
      location: 'Biblioteca General, Piso 2',
      capacity: 4,
      noiseLevel: 'Conversación moderada',
      accessible: false,
      features: ['Pizarra acrílica', 'Enchufes múltiples', 'Wi-Fi 6'],
      occupiedByDefault: ['18:00 - 20:00']
    },
    {
      id: 'sala-n105',
      name: 'Sala ING-105 · Laboratorio Ideas',
      campus: 'Campus Norte',
      location: 'Pabellón de Ingeniería, Piso 1',
      capacity: 6,
      noiseLevel: 'Trabajo en equipo',
      accessible: true,
      features: ['Pizarra de vidrio', 'Proyector HD', 'Enchufes de piso', 'Acceso PMR'],
      occupiedByDefault: ['10:00 - 12:00']
    },
    {
      id: 'sala-n208',
      name: 'Sala ING-208 · Proyectos Senior',
      campus: 'Campus Norte',
      location: 'Pabellón de Ingeniería, Piso 2',
      capacity: 10,
      noiseLevel: 'Trabajo en equipo',
      accessible: true,
      features: ['Pantalla 75" táctil', 'Pizarra panorámica', 'Wi-Fi 6', 'Acceso PMR'],
      occupiedByDefault: ['14:00 - 16:00', '16:00 - 18:00']
    },
    {
      id: 'sala-n301',
      name: 'Sala ING-301 · Código y Diseño',
      campus: 'Campus Norte',
      location: 'Pabellón de Ingeniería, Piso 3',
      capacity: 4,
      noiseLevel: 'Conversación moderada',
      accessible: false,
      features: ['Monitor externo 27"', 'Enchufes USB-C', 'Wi-Fi 6'],
      occupiedByDefault: ['08:00 - 10:00']
    },
    {
      id: 'sala-n112',
      name: 'Sala ING-112 · Mesa Técnica',
      campus: 'Campus Norte',
      location: 'Pabellón de Ingeniería, Piso 1',
      capacity: 8,
      noiseLevel: 'Trabajo en equipo',
      accessible: true,
      features: ['Proyector HD', 'Pizarra acrílica', 'Mesa amplia', 'Acceso PMR'],
      occupiedByDefault: ['12:00 - 14:00', '18:00 - 20:00']
    },
    {
      id: 'sala-s102',
      name: 'Sala SAL-102 · Lectura Clínica',
      campus: 'Campus Sur',
      location: 'Edificio Ciencias de la Salud, Planta Baja',
      capacity: 2,
      noiseLevel: 'Silencio absoluto',
      accessible: true,
      features: ['Mesa regulable', 'Iluminación cálida', 'Wi-Fi 6', 'Acceso PMR'],
      occupiedByDefault: ['14:00 - 16:00']
    },
    {
      id: 'sala-s106',
      name: 'Sala SAL-106 · Casos Integrados',
      campus: 'Campus Sur',
      location: 'Edificio Ciencias de la Salud, Planta Baja',
      capacity: 6,
      noiseLevel: 'Conversación moderada',
      accessible: true,
      features: ['Pantalla 55" HDMI', 'Pizarra acrílica', 'Bucle magnético', 'Acceso PMR'],
      occupiedByDefault: ['08:00 - 10:00', '16:00 - 18:00']
    },
    {
      id: 'sala-s203',
      name: 'Sala SAL-203 · Estudio Colaborativo',
      campus: 'Campus Sur',
      location: 'Edificio Ciencias de la Salud, Piso 2',
      capacity: 4,
      noiseLevel: 'Conversación moderada',
      accessible: false,
      features: ['Pizarra acrílica', 'Aire acondicionado', 'Wi-Fi 6'],
      occupiedByDefault: ['10:00 - 12:00']
    },
    {
      id: 'sala-s109',
      name: 'Sala SAL-109 · Repaso Grupal',
      campus: 'Campus Sur',
      location: 'Edificio Ciencias de la Salud, Planta Baja',
      capacity: 4,
      noiseLevel: 'Silencio absoluto',
      accessible: true,
      features: ['Enchufes múltiples', 'Wi-Fi 6', 'Aislamiento acústico', 'Acceso PMR'],
      occupiedByDefault: []
    }
  ];

  /* ------------------------------------------------------------------------
     2. ESTADO GLOBAL DE LA APLICACIÓN
     ------------------------------------------------------------------------ */
  const STORAGE_KEY = 'unireserva_bookings_v1';

  function getTodayISO() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function loadBookings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      console.warn('No fue posible leer localStorage; se usará estado en memoria.', err);
      return [];
    }
  }

  function saveBookings(bookings) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch (err) {
      console.warn('No fue posible persistir en localStorage.', err);
    }
  }

  const state = {
    currentView: 'inicio',
    filters: {
      date: getTodayISO(),
      slot: '10:00 - 12:00',
      capacity: 0,
      campus: 'todas',
      onlyAvailable: true,
      accessibleOnly: false,
      sortBy: 'disponibilidad'
    },
    draftReservation: null,      // { roomId, date, slot }
    activeReceipt: null,         // Reserva recién confirmada visible en Interfaz 3
    bookings: loadBookings(),    // Lista de reservas confirmadas por el usuario
    pendingCancelAction: null,   // Callback temporal para modal de cancelación
    lastFocusedElement: null     // Para devolver foco al cerrar modales
  };

  /* ------------------------------------------------------------------------
     3. REFERENCIAS AL DOM
     ------------------------------------------------------------------------ */
  const els = {
    navButtons: document.querySelectorAll('.nav-btn[data-view]'),
    navMenu: document.getElementById('nav-menu-container'),
    menuToggle: document.getElementById('btn-menu-toggle'),
    navPendingBadge: document.getElementById('nav-pending-badge'),
    bookingsCountBadge: document.getElementById('bookings-count-badge'),
    stepperBar: document.getElementById('stepper-bar'),
    stepperItems: document.querySelectorAll('.stepper-item'),
    views: {
      inicio: document.getElementById('vista-inicio'),
      busqueda: document.getElementById('vista-busqueda'),
      confirmacion: document.getElementById('vista-confirmacion')
    },
    // Inicio
    quickForm: document.getElementById('quick-search-form'),
    quickCampus: document.getElementById('quick-campus'),
    quickDate: document.getElementById('quick-date'),
    quickSlot: document.getElementById('quick-slot'),
    // Búsqueda
    filterDate: document.getElementById('filter-date'),
    filterSlot: document.getElementById('filter-slot'),
    filterCapacity: document.getElementById('filter-capacity'),
    filterCampus: document.getElementById('filter-campus'),
    filterOnlyAvailable: document.getElementById('filter-only-available'),
    filterAccessible: document.getElementById('filter-accessible'),
    filterSort: document.getElementById('filter-sort'),
    resultsSummary: document.getElementById('results-summary'),
    activeChips: document.getElementById('active-chips'),
    roomsList: document.getElementById('rooms-list'),
    emptyState: document.getElementById('empty-state'),
    // Confirmación
    confirmSubtitle: document.getElementById('confirm-subtitle'),
    confirmEmptyState: document.getElementById('confirm-empty-state'),
    confirmReviewPanel: document.getElementById('confirm-review-panel'),
    confirmSuccessPanel: document.getElementById('confirm-success-panel'),
    sumCampus: document.getElementById('sum-campus'),
    sumRoomName: document.getElementById('sum-room-name'),
    sumLocation: document.getElementById('sum-location'),
    sumDate: document.getElementById('sum-date'),
    sumSlot: document.getElementById('sum-slot'),
    sumCapacity: document.getElementById('sum-capacity'),
    sumNoise: document.getElementById('sum-noise'),
    sumFeatures: document.getElementById('sum-features'),
    confirmForm: document.getElementById('confirm-booking-form'),
    studentName: document.getElementById('student-name'),
    studentCode: document.getElementById('student-code'),
    studentEmail: document.getElementById('student-email'),
    studentAttendees: document.getElementById('student-attendees'),
    attendeesHint: document.getElementById('attendees-hint'),
    studentNotes: document.getElementById('student-notes'),
    // Recibo
    receiptCode: document.getElementById('receipt-code'),
    recRoom: document.getElementById('rec-room'),
    recLocation: document.getElementById('rec-location'),
    recDate: document.getElementById('rec-date'),
    recSlot: document.getElementById('rec-slot'),
    recStudent: document.getElementById('rec-student'),
    recAttendees: document.getElementById('rec-attendees'),
    recNotesWrap: document.getElementById('rec-notes-wrap'),
    recNotes: document.getElementById('rec-notes'),
    // Modales y toast
    modalBookings: document.getElementById('modal-bookings'),
    modalBookingsBody: document.getElementById('modal-bookings-body'),
    modalCancel: document.getElementById('modal-cancel-confirm'),
    modalCancelMessage: document.getElementById('modal-cancel-message'),
    btnConfirmCancelAction: document.getElementById('btn-confirm-cancel-action'),
    toastRegion: document.getElementById('toast-region')
  };

  /* ------------------------------------------------------------------------
     4. UTILIDADES DE FORMATO, DISPONIBILIDAD Y RETROALIMENTACIÓN
     ------------------------------------------------------------------------ */
  function formatDateHuman(isoDate) {
    if (!isoDate) return '—';
    try {
      const [y, m, d] = isoDate.split('-').map(Number);
      const dt = new Date(y, m - 1, d);
      return new Intl.DateTimeFormat('es-PE', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(dt);
    } catch (err) {
      return isoDate;
    }
  }

  function formatDateShort(isoDate) {
    if (!isoDate) return '—';
    const parts = isoDate.split('-');
    return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : isoDate;
  }

  function getRoomById(roomId) {
    return ROOMS_CATALOG.find(r => r.id === roomId) || null;
  }

  /**
   * Determina la disponibilidad de una sala para una fecha y franja horaria.
   * Combina ocupación ficticia determinística por día + reservas del usuario.
   */
  function getSlotStatus(room, dateISO, slot) {
    const userBooking = state.bookings.find(
      b => b.roomId === room.id && b.date === dateISO && b.slot === slot
    );
    if (userBooking) {
      return { status: 'yours', booking: userBooking };
    }

    // Pequeña variación realista según el día del mes para simular agendas distintas
    const dayNum = Number((dateISO || '').split('-')[2] || 1);
    const isDefaultOccupied = room.occupiedByDefault.includes(slot);
    const slotIndex = TIME_SLOTS.indexOf(slot);
    const dynamicOccupied = ((dayNum + room.capacity + slotIndex) % 9 === 0) && slotIndex !== 0;

    if (isDefaultOccupied || dynamicOccupied) {
      return { status: 'occupied', booking: null };
    }
    return { status: 'available', booking: null };
  }

  /**
   * Obtiene todos los horarios disponibles de una sala en una fecha dada.
   */
  function getAvailableSlotsForRoom(room, dateISO) {
    return TIME_SLOTS.filter(slot => getSlotStatus(room, dateISO, slot).status === 'available');
  }

  function generateConfirmationCode() {
    const year = new Date().getFullYear();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `UR-${year}-${randomNum}`;
  }

  /**
   * Notificación visual no intrusiva (Toast) anunciada por aria-live.
   */
  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FACC15" stroke-width="2.4" aria-hidden="true" style="flex-shrink:0; margin-top:2px;">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="16" x2="12" y2="12"></line>
        <line x1="12" y1="8" x2="12.01" y2="8"></line>
      </svg>
      <span></span>
    `;
    toast.querySelector('span').textContent = message;
    els.toastRegion.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 180ms ease, transform 180ms ease';
      setTimeout(() => toast.remove(), 200);
    }, 3800);
  }

  /* ------------------------------------------------------------------------
     5. NAVEGACIÓN ENTRE LAS 3 INTERFACES Y SINCRONIZACIÓN DE ESTADO
     ------------------------------------------------------------------------ */
  function navigateTo(viewName, options = {}) {
    if (!els.views[viewName]) viewName = 'inicio';
    state.currentView = viewName;

    // Mostrar únicamente la interfaz activa
    Object.keys(els.views).forEach(key => {
      els.views[key].classList.toggle('is-active', key === viewName);
    });

    // Actualizar navegación principal
    els.navButtons.forEach(btn => {
      const isCurrent = btn.dataset.view === viewName;
      if (isCurrent) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    // Actualizar indicador de pasos (Stepper)
    els.stepperBar.hidden = (viewName === 'inicio');
    const stepOrder = ['inicio', 'busqueda', 'confirmacion'];
    const activeIdx = stepOrder.indexOf(viewName);
    els.stepperItems.forEach(item => {
      const idx = stepOrder.indexOf(item.dataset.step);
      item.classList.toggle('is-active', idx === activeIdx);
      item.classList.toggle('is-completed', idx < activeIdx);
    });

    // Cerrar menú móvil si estaba abierto
    closeMobileMenu();

    // Actualizar hash para navegación fluida en GitHub Pages
    if (!options.skipHash) {
      try {
        history.replaceState(null, '', `#${viewName}`);
      } catch (err) {
        // Ignorar si el entorno sandbox restringe replaceState
      }
    }

    // Renderizar contenido específico de la vista
    if (viewName === 'busqueda') {
      syncFilterInputsFromState();
      renderSearchResults();
    } else if (viewName === 'confirmacion') {
      renderConfirmationView();
    }

    updateHeaderBadges();

    // Enfocar el inicio de la vista para usuarios de teclado y lectores de pantalla
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (!options.skipFocus) {
      const mainEl = document.getElementById('contenido-principal');
      if (mainEl) mainEl.focus({ preventScroll: true });
    }
  }

  function updateHeaderBadges() {
    els.bookingsCountBadge.textContent = String(state.bookings.length);
    const hasPending = Boolean(state.draftReservation && !state.activeReceipt);
    els.navPendingBadge.hidden = !hasPending;
  }

  function closeMobileMenu() {
    els.navMenu.classList.remove('is-open');
    els.menuToggle.setAttribute('aria-expanded', 'false');
    els.menuToggle.setAttribute('aria-label', 'Abrir menú de navegación');
  }

  /* ------------------------------------------------------------------------
     6. RENDERIZADO DE INTERFAZ 2: BÚSQUEDA Y RESERVA
     ------------------------------------------------------------------------ */
  function syncFilterInputsFromState() {
    const today = getTodayISO();
    els.filterDate.min = today;
    els.quickDate.min = today;

    if (!state.filters.date || state.filters.date < today) {
      state.filters.date = today;
    }

    els.filterDate.value = state.filters.date;
    els.filterSlot.value = state.filters.slot;
    els.filterCapacity.value = String(state.filters.capacity);
    els.filterCampus.value = state.filters.campus;
    els.filterOnlyAvailable.checked = state.filters.onlyAvailable;
    els.filterAccessible.checked = state.filters.accessibleOnly;
    els.filterSort.value = state.filters.sortBy;
  }

  function renderActiveFilterChips() {
    const chips = [];
    const f = state.filters;

    if (f.campus !== 'todas') {
      chips.push({ label: `Sede: ${f.campus}`, key: 'campus' });
    }
    if (f.slot !== 'todos') {
      chips.push({ label: `Horario: ${f.slot}`, key: 'slot' });
    }
    if (f.capacity > 0) {
      chips.push({ label: `Capacidad: ${f.capacity}+ personas`, key: 'capacity' });
    }
    if (f.accessibleOnly) {
      chips.push({ label: 'Acceso universal (PMR)', key: 'accessibleOnly' });
    }

    els.activeChips.innerHTML = '';
    chips.forEach(chip => {
      const span = document.createElement('span');
      span.className = 'filter-chip';
      span.innerHTML = `
        <span>${chip.label}</span>
        <button type="button" aria-label="Quitar filtro ${chip.label}" data-clear-chip="${chip.key}">&times;</button>
      `;
      els.activeChips.appendChild(span);
    });
  }

  function renderSearchResults() {
    const f = state.filters;
    renderActiveFilterChips();

    // Evaluar cada sala con los filtros actuales
    let evaluated = ROOMS_CATALOG.map(room => {
      const availableSlots = getAvailableSlotsForRoom(room, f.date);
      let effectiveSlot = f.slot;
      let slotInfo;

      if (f.slot === 'todos') {
        if (availableSlots.length > 0) {
          effectiveSlot = availableSlots[0];
          slotInfo = { status: 'available', booking: null };
        } else {
          effectiveSlot = TIME_SLOTS[0];
          slotInfo = { status: 'occupied', booking: null };
        }
      } else {
        slotInfo = getSlotStatus(room, f.date, f.slot);
      }

      return {
        room,
        status: slotInfo.status,
        effectiveSlot,
        availableSlots
      };
    });

    // Aplicar criterios de filtrado
    evaluated = evaluated.filter(item => {
      if (f.campus !== 'todas' && item.room.campus !== f.campus) return false;
      if (f.capacity > 0 && item.room.capacity < f.capacity) return false;
      if (f.accessibleOnly && !item.room.accessible) return false;
      if (f.onlyAvailable && item.status !== 'available') return false;
      return true;
    });

    // Ordenar resultados
    evaluated.sort((a, b) => {
      if (f.sortBy === 'disponibilidad') {
        const rank = { available: 0, yours: 1, occupied: 2 };
        if (rank[a.status] !== rank[b.status]) return rank[a.status] - rank[b.status];
        return a.room.name.localeCompare(b.room.name);
      }
      if (f.sortBy === 'capacidad-asc') return a.room.capacity - b.room.capacity;
      if (f.sortBy === 'capacidad-desc') return b.room.capacity - a.room.capacity;
      return a.room.name.localeCompare(b.room.name);
    });

    // Resumen accesible de resultados
    const slotText = f.slot === 'todos' ? 'cualquier horario' : f.slot;
    const countWord = evaluated.length === 1 ? 'sala encontrada' : 'salas encontradas';
    els.resultsSummary.innerHTML = `
      ${evaluated.length} ${countWord}
      <span>para el ${formatDateShort(f.date)} · ${slotText}</span>
    `;

    // Renderizar tarjetas o estado vacío
    els.roomsList.innerHTML = '';
    if (evaluated.length === 0) {
      els.emptyState.hidden = false;
      return;
    }
    els.emptyState.hidden = true;

    const fragment = document.createDocumentFragment();
    evaluated.forEach(item => {
      const { room, status, availableSlots } = item;
      const card = document.createElement('article');
      card.className = `room-card ${status === 'occupied' ? 'is-unavailable' : ''}`;

      let statusBadgeHTML = '';
      if (status === 'available') {
        statusBadgeHTML = `
          <span class="status-pill status-available">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            Disponible
          </span>`;
      } else if (status === 'yours') {
        statusBadgeHTML = `
          <span class="status-pill status-yours">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true">
              <path d="M12 2l3 7h7l-5.5 4.2L18.5 21 12 16.8 5.5 21l2-7.8L2 9h7z"></path>
            </svg>
            Reservada por ti
          </span>`;
      } else {
        statusBadgeHTML = `
          <span class="status-pill status-occupied">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
            Ocupada
          </span>`;
      }

      const featuresHTML = room.features.map(feat => {
        const isPMR = feat.includes('PMR');
        return `<li class="feature-tag ${isPMR ? 'is-accessible' : ''}">${feat}</li>`;
      }).join('');

      // Selector de horario dentro de la tarjeta cuando el usuario filtró "Cualquier horario"
      let slotControlHTML = '';
      if (f.slot === 'todos' && availableSlots.length > 0) {
        const selectId = `card-slot-${room.id}`;
        const optionsHTML = availableSlots.map(s => `<option value="${s}">${s}</option>`).join('');
        slotControlHTML = `
          <div class="room-slot-picker">
            <label for="${selectId}" class="slot-label">Elige un horario libre (${availableSlots.length} disponibles):</label>
            <select id="${selectId}" class="form-control" data-card-slot="${room.id}">
              ${optionsHTML}
            </select>
          </div>
        `;
      }

      // Acción principal de la tarjeta
      let actionHTML = '';
      if (status === 'available') {
        actionHTML = `
          <button type="button" class="btn btn-primary" data-reserve-room="${room.id}" style="width: 100%;">
            Reservar sala
          </button>
        `;
      } else if (status === 'yours') {
        actionHTML = `
          <button type="button" class="btn btn-outline btn-sm" data-open-bookings-from-card style="width: 100%;">
            Ver en Mis reservas
          </button>
        `;
      } else {
        const altSlot = availableSlots[0];
        if (altSlot) {
          actionHTML = `
            <button type="button" class="btn btn-outline btn-sm" data-alt-slot="${altSlot}" data-reserve-room="${room.id}" style="width: 100%;">
              Disponible a las ${altSlot} — Reservar
            </button>
          `;
        } else {
          actionHTML = `
            <button type="button" class="btn btn-outline btn-sm" disabled style="width: 100%;">
              Sin horarios libres esta fecha
            </button>
          `;
        }
      }

      card.innerHTML = `
        <div>
          <div class="room-card-header">
            <div>
              <div class="room-campus">${room.campus}</div>
              <h2 class="room-name">${room.name}</h2>
              <p class="room-location">${room.location}</p>
            </div>
            ${statusBadgeHTML}
          </div>

          <div class="room-specs">
            <span class="room-spec-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              Hasta ${room.capacity} pers.
            </span>
            <span class="room-spec-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
              </svg>
              ${room.noiseLevel}
            </span>
          </div>

          <ul class="room-features" aria-label="Equipamiento de ${room.name}">
            ${featuresHTML}
          </ul>
        </div>

        <div class="room-footer">
          ${slotControlHTML}
          ${actionHTML}
        </div>
      `;

      fragment.appendChild(card);
    });

    els.roomsList.appendChild(fragment);
  }

  /* ------------------------------------------------------------------------
     7. RENDERIZADO DE INTERFAZ 3: CONFIRMACIÓN Y VALIDACIÓN
     ------------------------------------------------------------------------ */
  function clearFormErrors() {
    const inputs = [els.studentName, els.studentCode, els.studentEmail, els.studentAttendees];
    inputs.forEach(input => input.removeAttribute('aria-invalid'));
    ['err-student-name', 'err-student-code', 'err-student-email', 'err-student-attendees'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.hidden = true;
        el.textContent = '';
      }
    });
  }

  function setFieldError(inputEl, errorId, message) {
    inputEl.setAttribute('aria-invalid', 'true');
    const errEl = document.getElementById(errorId);
    if (errEl) {
      errEl.textContent = message;
      errEl.hidden = false;
    }
  }

  function renderConfirmationView() {
    clearFormErrors();

    // Caso 1: Mostrar comprobante de reserva recién confirmada
    if (state.activeReceipt) {
      const rec = state.activeReceipt;
      const room = getRoomById(rec.roomId);

      els.confirmEmptyState.hidden = true;
      els.confirmReviewPanel.hidden = true;
      els.confirmSuccessPanel.hidden = false;
      els.confirmSubtitle.textContent = 'Tu reserva quedó registrada. Guarda o imprime tu código de confirmación.';

      els.receiptCode.textContent = rec.code;
      els.recRoom.textContent = room ? `${room.name} (${room.campus})` : rec.roomName;
      els.recLocation.textContent = room ? room.location : rec.location;
      els.recDate.textContent = formatDateHuman(rec.date);
      els.recSlot.textContent = rec.slot;
      els.recStudent.textContent = `${rec.studentName} · Cód. ${rec.studentCode}`;
      els.recAttendees.textContent = `${rec.attendees} ${rec.attendees === 1 ? 'estudiante' : 'estudiantes'}`;

      if (rec.notes && rec.notes.trim()) {
        els.recNotes.textContent = rec.notes.trim();
        els.recNotesWrap.hidden = false;
      } else {
        els.recNotesWrap.hidden = true;
      }
      return;
    }

    // Caso 2: Mostrar revisión de sala seleccionada en borrador
    if (state.draftReservation) {
      const { roomId, date, slot } = state.draftReservation;
      const room = getRoomById(roomId);
      if (!room) {
        state.draftReservation = null;
        renderConfirmationView();
        return;
      }

      els.confirmEmptyState.hidden = true;
      els.confirmSuccessPanel.hidden = true;
      els.confirmReviewPanel.hidden = false;
      els.confirmSubtitle.textContent = 'Revisa los detalles de la sala y completa tus datos para confirmar tu reserva.';

      els.sumCampus.textContent = room.campus;
      els.sumRoomName.textContent = room.name;
      els.sumLocation.textContent = room.location;
      els.sumDate.textContent = formatDateHuman(date);
      els.sumSlot.textContent = `${slot} (2 horas)`;
      els.sumCapacity.textContent = `Hasta ${room.capacity} estudiantes`;
      els.sumNoise.textContent = room.noiseLevel;

      els.sumFeatures.innerHTML = room.features
        .map(feat => `<li class="feature-tag ${feat.includes('PMR') ? 'is-accessible' : ''}">${feat}</li>`)
        .join('');

      // Configurar límites preventivos para el número de asistentes (Heurística 5)
      els.studentAttendees.max = String(room.capacity);
      if (Number(els.studentAttendees.value) > room.capacity) {
        els.studentAttendees.value = String(room.capacity);
      }
      els.attendeesHint.textContent = `Ingresa entre 1 y ${room.capacity} estudiantes según la capacidad de esta sala.`;
      return;
    }

    // Caso 3: Sin sala seleccionada aún
    els.confirmEmptyState.hidden = false;
    els.confirmReviewPanel.hidden = true;
    els.confirmSuccessPanel.hidden = true;
    els.confirmSubtitle.textContent = 'Selecciona una sala desde el buscador para revisar y confirmar tu reserva.';
  }

  function validateAndConfirmBooking(event) {
    event.preventDefault();
    clearFormErrors();

    if (!state.draftReservation) return;
    const room = getRoomById(state.draftReservation.roomId);
    if (!room) return;

    // Verificar que no exista conflicto de reserva
    const slotCheck = getSlotStatus(room, state.draftReservation.date, state.draftReservation.slot);
    if (slotCheck.status !== 'available') {
      showToast('Esta sala ya no está disponible en el horario seleccionado. Elige otro horario.');
      navigateTo('busqueda');
      return;
    }

    const nameVal = els.studentName.value.trim();
    const codeVal = els.studentCode.value.trim();
    const emailVal = els.studentEmail.value.trim();
    const attendeesVal = Number(els.studentAttendees.value);
    const notesVal = els.studentNotes.value.trim();

    let firstInvalid = null;

    if (nameVal.length < 3) {
      setFieldError(els.studentName, 'err-student-name', 'Ingresa tu nombre y apellidos completos (mínimo 3 caracteres).');
      firstInvalid = firstInvalid || els.studentName;
    }

    if (!/^[A-Za-z0-9-]{6,12}$/.test(codeVal)) {
      setFieldError(els.studentCode, 'err-student-code', 'Ingresa un código universitario válido (6 a 12 caracteres sin espacios).');
      firstInvalid = firstInvalid || els.studentCode;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      setFieldError(els.studentEmail, 'err-student-email', 'Ingresa un correo electrónico con formato válido (ej. estudiante@universidad.edu).');
      firstInvalid = firstInvalid || els.studentEmail;
    }

    if (!Number.isInteger(attendeesVal) || attendeesVal < 1 || attendeesVal > room.capacity) {
      setFieldError(
        els.studentAttendees,
        'err-student-attendees',
        `El número de asistentes debe estar entre 1 y ${room.capacity} para esta sala.`
      );
      firstInvalid = firstInvalid || els.studentAttendees;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      showToast('Revisa los campos marcados antes de confirmar tu reserva.');
      return;
    }

    // Registrar reserva confirmada
    const newBooking = {
      code: generateConfirmationCode(),
      roomId: room.id,
      roomName: room.name,
      campus: room.campus,
      location: room.location,
      date: state.draftReservation.date,
      slot: state.draftReservation.slot,
      studentName: nameVal,
      studentCode: codeVal.toUpperCase(),
      studentEmail: emailVal,
      attendees: attendeesVal,
      notes: notesVal,
      createdAt: new Date().toISOString()
    };

    state.bookings.unshift(newBooking);
    saveBookings(state.bookings);
    state.draftReservation = null;
    state.activeReceipt = newBooking;

    updateHeaderBadges();
    renderConfirmationView();
    showToast(`Reserva ${newBooking.code} confirmada correctamente.`);
  }

  /* ------------------------------------------------------------------------
     8. MODALES ACCESIBLES (MIS RESERVAS Y CANCELACIÓN)
     ------------------------------------------------------------------------ */
  function openModal(modalEl) {
    state.lastFocusedElement = document.activeElement;
    modalEl.classList.add('is-open');
    const closeBtn = modalEl.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalEl) {
    modalEl.classList.remove('is-open');
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
      state.lastFocusedElement.focus();
    }
  }

  function renderMyBookingsModal() {
    if (state.bookings.length === 0) {
      els.modalBookingsBody.innerHTML = `
        <p style="color: var(--color-text-secondary); margin-bottom: 1rem;">
          Todavía no tienes reservas confirmadas. Busca una sala disponible para comenzar.
        </p>
        <button type="button" class="btn btn-primary btn-sm" id="btn-modal-go-search">
          Buscar salas ahora
        </button>
      `;
      const goBtn = document.getElementById('btn-modal-go-search');
      if (goBtn) {
        goBtn.addEventListener('click', () => {
          closeModal(els.modalBookings);
          navigateTo('busqueda');
        });
      }
      return;
    }

    const listHTML = state.bookings.map(b => `
      <article class="booking-item">
        <div class="booking-item-top">
          <div>
            <h3>${b.roomName}</h3>
            <div style="font-size: 0.8rem; font-weight: 700; color: var(--color-blue-700);">${b.campus}</div>
          </div>
          <span class="status-pill status-yours">${b.code}</span>
        </div>
        <p>
          <strong>${formatDateShort(b.date)}</strong> · ${b.slot}<br>
          Titular: ${b.studentName} (${b.attendees} ${b.attendees === 1 ? 'pers.' : 'pers.'})
        </p>
        <div class="booking-item-actions">
          <button type="button" class="btn btn-outline btn-sm" data-view-receipt="${b.code}">
            Ver comprobante
          </button>
          <button type="button" class="btn btn-danger-outline btn-sm" data-cancel-booking="${b.code}">
            Cancelar reserva
          </button>
        </div>
      </article>
    `).join('');

    els.modalBookingsBody.innerHTML = `<div class="booking-list">${listHTML}</div>`;
  }

  function requestCancelConfirmation(message, onConfirm) {
    els.modalCancelMessage.textContent = message;
    state.pendingCancelAction = onConfirm;
    openModal(els.modalCancel);
  }

  function cancelConfirmedBooking(code) {
    const idx = state.bookings.findIndex(b => b.code === code);
    if (idx === -1) return;

    const removed = state.bookings[idx];
    state.bookings.splice(idx, 1);
    saveBookings(state.bookings);

    if (state.activeReceipt && state.activeReceipt.code === code) {
      state.activeReceipt = null;
    }

    updateHeaderBadges();
    if (state.currentView === 'busqueda') renderSearchResults();
    if (state.currentView === 'confirmacion') renderConfirmationView();
    if (els.modalBookings.classList.contains('is-open')) renderMyBookingsModal();

    showToast(`Reserva ${removed.code} cancelada. La sala volvió a quedar disponible.`);
  }

  /**
   * Copiado seguro compatible con iframes (document.execCommand('copy')).
   */
  function copyTextSafely(text) {
    const tempInput = document.createElement('textarea');
    tempInput.value = text;
    tempInput.setAttribute('readonly', '');
    tempInput.style.position = 'fixed';
    tempInput.style.left = '-9999px';
    document.body.appendChild(tempInput);
    tempInput.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (err) {
      copied = false;
    }
    document.body.removeChild(tempInput);
    return copied;
  }

  /* ------------------------------------------------------------------------
     9. CONFIGURACIÓN DE EVENTOS E INTERACCIONES
     ------------------------------------------------------------------------ */
  function initEvents() {
    // Navegación principal y botones con atributo data-view
    document.addEventListener('click', event => {
      const viewTrigger = event.target.closest('[data-view]');
      if (viewTrigger) {
        const targetView = viewTrigger.dataset.view;
        if (targetView === 'confirmacion' && !state.draftReservation && !state.activeReceipt && state.bookings.length > 0) {
          // Si ya tiene reservas y entra a confirmación sin borrador, mostrar la más reciente
          state.activeReceipt = state.bookings[0];
        }
        navigateTo(targetView);
        return;
      }

      // Atajos de sedes desde Inicio
      const campusShortcut = event.target.closest('[data-campus-shortcut]');
      if (campusShortcut) {
        state.filters.campus = campusShortcut.dataset.campusShortcut;
        state.filters.accessibleOnly = false;
        navigateTo('busqueda');
        showToast(`Mostrando salas en ${state.filters.campus}.`);
        return;
      }

      // Quitar chips de filtros activos
      const chipBtn = event.target.closest('[data-clear-chip]');
      if (chipBtn) {
        const key = chipBtn.dataset.clearChip;
        if (key === 'campus') state.filters.campus = 'todas';
        if (key === 'slot') state.filters.slot = 'todos';
        if (key === 'capacity') state.filters.capacity = 0;
        if (key === 'accessibleOnly') state.filters.accessibleOnly = false;
        syncFilterInputsFromState();
        renderSearchResults();
        return;
      }

      // Botón Reservar sala en las tarjetas de Búsqueda
      const reserveBtn = event.target.closest('[data-reserve-room]');
      if (reserveBtn) {
        const roomId = reserveBtn.dataset.reserveRoom;
        const altSlot = reserveBtn.dataset.altSlot;
        let chosenSlot = altSlot || state.filters.slot;

        if (chosenSlot === 'todos') {
          const cardSelect = document.querySelector(`[data-card-slot="${roomId}"]`);
          chosenSlot = cardSelect ? cardSelect.value : TIME_SLOTS[0];
        }

        state.draftReservation = {
          roomId,
          date: state.filters.date,
          slot: chosenSlot
        };
        state.activeReceipt = null;
        navigateTo('confirmacion');
        return;
      }

      // Abrir Mis reservas desde una tarjeta
      if (event.target.closest('[data-open-bookings-from-card]')) {
        renderMyBookingsModal();
        openModal(els.modalBookings);
        return;
      }

      // Cerrar modales
      const closeTrigger = event.target.closest('[data-close-modal]');
      if (closeTrigger) {
        const modalEl = document.getElementById(closeTrigger.dataset.closeModal);
        if (modalEl) closeModal(modalEl);
        return;
      }

      // Ver comprobante desde modal Mis reservas
      const viewReceiptBtn = event.target.closest('[data-view-receipt]');
      if (viewReceiptBtn) {
        const code = viewReceiptBtn.dataset.viewReceipt;
        const booking = state.bookings.find(b => b.code === code);
        if (booking) {
          state.activeReceipt = booking;
          state.draftReservation = null;
          closeModal(els.modalBookings);
          navigateTo('confirmacion');
        }
        return;
      }

      // Cancelar reserva desde modal Mis reservas
      const cancelFromModalBtn = event.target.closest('[data-cancel-booking]');
      if (cancelFromModalBtn) {
        const code = cancelFromModalBtn.dataset.cancelBooking;
        requestCancelConfirmation(
          `Vas a cancelar la reserva ${code}. La sala quedará libre inmediatamente para otros estudiantes.`,
          () => cancelConfirmedBooking(code)
        );
      }
    });

    // Enlace de marca -> Inicio
    document.querySelector('.brand').addEventListener('click', e => {
      e.preventDefault();
      navigateTo('inicio');
    });

    // Menú hamburguesa móvil
    els.menuToggle.addEventListener('click', () => {
      const isOpen = els.navMenu.classList.toggle('is-open');
      els.menuToggle.setAttribute('aria-expanded', String(isOpen));
      els.menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    });

    // Botón Mis reservas en cabecera
    document.getElementById('btn-open-bookings').addEventListener('click', () => {
      closeMobileMenu();
      renderMyBookingsModal();
      openModal(els.modalBookings);
    });

    // Interfaz 1: Acciones del Hero e Inicio
    document.getElementById('btn-hero-search').addEventListener('click', () => {
      navigateTo('busqueda');
    });

    document.getElementById('btn-hero-how').addEventListener('click', () => {
      const target = document.getElementById('como-funciona');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('btn-accessible-shortcut').addEventListener('click', () => {
      state.filters.accessibleOnly = true;
      state.filters.campus = 'todas';
      navigateTo('busqueda');
      showToast('Filtro activado: salas con acceso universal (PMR).');
    });

    els.quickForm.addEventListener('submit', event => {
      event.preventDefault();
      state.filters.campus = els.quickCampus.value;
      state.filters.date = els.quickDate.value || getTodayISO();
      state.filters.slot = els.quickSlot.value;
      navigateTo('busqueda');
    });

    // Interfaz 2: Filtros reactivos en tiempo real
    const onFilterChange = () => {
      state.filters.date = els.filterDate.value || getTodayISO();
      state.filters.slot = els.filterSlot.value;
      state.filters.capacity = Number(els.filterCapacity.value) || 0;
      state.filters.campus = els.filterCampus.value;
      state.filters.onlyAvailable = els.filterOnlyAvailable.checked;
      state.filters.accessibleOnly = els.filterAccessible.checked;
      state.filters.sortBy = els.filterSort.value;
      renderSearchResults();
    };

    [
      els.filterDate,
      els.filterSlot,
      els.filterCapacity,
      els.filterCampus,
      els.filterOnlyAvailable,
      els.filterAccessible,
      els.filterSort
    ].forEach(control => {
      control.addEventListener('change', onFilterChange);
    });

    const resetFilters = () => {
      state.filters = {
        date: getTodayISO(),
        slot: 'todos',
        capacity: 0,
        campus: 'todas',
        onlyAvailable: true,
        accessibleOnly: false,
        sortBy: 'disponibilidad'
      };
      syncFilterInputsFromState();
      renderSearchResults();
      showToast('Filtros restablecidos.');
    };

    document.getElementById('btn-reset-filters').addEventListener('click', resetFilters);
    document.getElementById('btn-empty-reset').addEventListener('click', resetFilters);
    document.getElementById('btn-empty-show-all').addEventListener('click', () => {
      state.filters.onlyAvailable = false;
      syncFilterInputsFromState();
      renderSearchResults();
    });

    // Interfaz 3: Confirmar, Cambiar o Cancelar reserva
    els.confirmForm.addEventListener('submit', validateAndConfirmBooking);

    document.getElementById('btn-change-room').addEventListener('click', () => {
      navigateTo('busqueda');
    });

    document.getElementById('btn-cancel-draft').addEventListener('click', () => {
      requestCancelConfirmation(
        'Se descartará la sala seleccionada en borrador y regresarás a la búsqueda.',
        () => {
          state.draftReservation = null;
          updateHeaderBadges();
          showToast('Solicitud de reserva cancelada.');
          navigateTo('busqueda');
        }
      );
    });

    document.getElementById('btn-copy-code').addEventListener('click', () => {
      if (!state.activeReceipt) return;
      const ok = copyTextSafely(state.activeReceipt.code);
      showToast(
        ok
          ? `Código ${state.activeReceipt.code} copiado al portapapeles.`
          : `Tu código es ${state.activeReceipt.code}.`
      );
    });

    document.getElementById('btn-print-receipt').addEventListener('click', () => {
      window.print();
    });

    document.getElementById('btn-new-reservation').addEventListener('click', () => {
      state.activeReceipt = null;
      state.draftReservation = null;
      navigateTo('busqueda');
    });

    document.getElementById('btn-cancel-confirmed').addEventListener('click', () => {
      if (!state.activeReceipt) return;
      const code = state.activeReceipt.code;
      requestCancelConfirmation(
        `¿Seguro que deseas cancelar tu reserva confirmada (${code})?`,
        () => cancelConfirmedBooking(code)
      );
    });

    // Confirmación dentro del modal de cancelación
    els.btnConfirmCancelAction.addEventListener('click', () => {
      const action = state.pendingCancelAction;
      state.pendingCancelAction = null;
      closeModal(els.modalCancel);
      if (typeof action === 'function') action();
    });

    // Cierre de modales por teclado (Escape) o clic en el fondo oscuro
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        if (els.modalCancel.classList.contains('is-open')) {
          closeModal(els.modalCancel);
        } else if (els.modalBookings.classList.contains('is-open')) {
          closeModal(els.modalBookings);
        } else if (els.navMenu.classList.contains('is-open')) {
          closeMobileMenu();
        }
      }
    });

    [els.modalBookings, els.modalCancel].forEach(backdrop => {
      backdrop.addEventListener('click', event => {
        if (event.target === backdrop) closeModal(backdrop);
      });
    });

    // Sincronizar navegación por hash en el navegador
    window.addEventListener('hashchange', () => {
      const hashView = window.location.hash.replace('#', '');
      if (els.views[hashView] && hashView !== state.currentView) {
        navigateTo(hashView, { skipHash: true });
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. INICIALIZACIÓN DE LA APLICACIÓN
     ------------------------------------------------------------------------ */
  function init() {
    const today = getTodayISO();
    els.quickDate.min = today;
    els.quickDate.value = today;
    els.filterDate.min = today;
    els.filterDate.value = today;

    initEvents();
    updateHeaderBadges();

    // Respetar hash inicial si el usuario abre un enlace directo en GitHub Pages
    const initialHash = window.location.hash.replace('#', '');
    const initialView = els.views[initialHash] ? initialHash : 'inicio';
    navigateTo(initialView, { skipHash: true, skipFocus: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();