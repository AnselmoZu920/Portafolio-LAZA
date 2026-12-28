'use strict';

(() => {
  const PAGE_SIZE = 9;
  const MAX_POKEMON = 386; // Generaciones 1 a 3

  const container = document.getElementById('pokemon-container');
  const statusEl = document.getElementById('status-message');
  const pageIndicator = document.getElementById('page-indicator');
  const paginationNav = document.getElementById('pagination');
  const prevBtn = document.getElementById('previous');
  const nextBtn = document.getElementById('next');
  const searchForm = document.getElementById('search-form');
  const searchInput = document.getElementById('pokemon-search');
  const clearSearchBtn = document.getElementById('clear-search');

  let currentPage = 1;
  const totalPages = Math.ceil(MAX_POKEMON / PAGE_SIZE);

  const STAT_CONFIG = [
    { key: 'hp', label: 'Vida', cls: 'stat-fill--hp' },
    { key: 'attack', label: 'Ataque', cls: 'stat-fill--attack' },
    { key: 'defense', label: 'Defensa', cls: 'stat-fill--defense' },
    { key: 'speed', label: 'Velocidad', cls: 'stat-fill--speed' }
  ];

  async function fetchPokemon(idOrName) {
    const query = String(idOrName).trim().toLowerCase();
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(query)}/`);
    if (!response.ok) {
      throw new Error(`No se encontró el Pokémon "${idOrName}"`);
    }
    return response.json();
  }

  function createPokemonCard(pokemon) {
    const flipCard = document.createElement('article');
    flipCard.className = 'flip-card';
    flipCard.tabIndex = 0;
    flipCard.setAttribute(
      'aria-label',
      `${pokemon.name} número ${pokemon.id}. Pasa el cursor o presiona para ver estadísticas.`
    );

    // Soporte táctil y de teclado para voltear la tarjeta
    flipCard.addEventListener('click', () => {
      flipCard.classList.toggle('is-flipped');
    });
    flipCard.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        flipCard.classList.toggle('is-flipped');
      }
    });

    const inner = document.createElement('div');
    inner.className = 'card-inner';

    // ----------------------------------------------------------------------
    // Cara frontal (diseño limpio del demo)
    // ----------------------------------------------------------------------
    const front = document.createElement('div');
    front.className = 'pokemon-card-front';

    const top = document.createElement('div');
    top.className = 'pokemon-top';

    const spriteWrap = document.createElement('div');
    spriteWrap.className = 'pokemon-sprite-wrap';

    const spriteCandidates = [
      `https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`,
      pokemon.sprites?.other?.['official-artwork']?.front_default,
      `https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master/sprites/pokemon/${pokemon.id}.png`,
      pokemon.sprites?.front_default,
      'favicon.svg'
    ].filter(Boolean);

    const img = document.createElement('img');
    let spriteIndex = 0;
    img.referrerPolicy = 'no-referrer';
    img.decoding = 'async';
    img.alt = `Imagen de ${pokemon.name}`;
    img.width = 82;
    img.height = 82;
    img.addEventListener('error', () => {
      spriteIndex += 1;
      if (spriteIndex < spriteCandidates.length) {
        img.src = spriteCandidates[spriteIndex];
      }
    });
    img.src = spriteCandidates[0];
    spriteWrap.appendChild(img);

    const info = document.createElement('div');
    info.className = 'pokemon-info';

    const num = document.createElement('p');
    num.className = 'pokemon-number';
    num.textContent = `#${String(pokemon.id).padStart(3, '0')}`;

    const name = document.createElement('h2');
    name.className = 'pokemon-name';
    name.textContent = pokemon.name;

    const types = document.createElement('div');
    types.className = 'pokemon-types';
    (pokemon.types || []).forEach(({ type }) => {
      const pill = document.createElement('span');
      pill.className = `type-pill type-${type.name}`;
      pill.textContent = type.name;
      types.appendChild(pill);
    });

    info.append(num, name, types);
    top.append(spriteWrap, info);

    const frontFooter = document.createElement('div');
    frontFooter.className = 'card-front-footer';
    const heightM = ((pokemon.height || 0) / 10).toFixed(1);
    const weightKg = ((pokemon.weight || 0) / 10).toFixed(1);
    frontFooter.innerHTML = `
      <span>${heightM} m · ${weightKg} kg</span>
      <span class="flip-hint">Ver stats ↻</span>
    `;

    front.append(top, frontFooter);

    // ----------------------------------------------------------------------
    // Cara trasera (estadísticas base en pantalla oscura Pokédex)
    // ----------------------------------------------------------------------
    const back = document.createElement('div');
    back.className = 'pokemon-card-back';

    const backHeader = document.createElement('div');
    backHeader.className = 'back-header';
    backHeader.innerHTML = `
      <span class="back-name">${pokemon.name}</span>
      <span class="back-meta">#${String(pokemon.id).padStart(3, '0')} · Base Stats</span>
    `;

    const statsList = document.createElement('div');
    statsList.className = 'stats-list';

    const statsByName = new Map(
      (pokemon.stats || []).map((entry) => [entry.stat.name, entry.base_stat])
    );

    STAT_CONFIG.forEach(({ key, label, cls }) => {
      const val = statsByName.get(key) ?? 0;
      const row = document.createElement('div');
      row.className = 'stat-row';

      const labelEl = document.createElement('span');
      labelEl.className = 'stat-label';
      labelEl.textContent = label;

      const track = document.createElement('div');
      track.className = 'stat-track';

      const fill = document.createElement('div');
      fill.className = `stat-fill ${cls}`;
      fill.style.width = `${Math.min(100, Math.round((val / 180) * 100))}%`;
      track.appendChild(fill);

      const valueEl = document.createElement('span');
      valueEl.className = 'stat-value';
      valueEl.textContent = String(val);

      row.append(labelEl, track, valueEl);
      statsList.appendChild(row);
    });

    back.append(backHeader, statsList);

    inner.append(front, back);
    flipCard.appendChild(inner);
    return flipCard;
  }

  async function loadPage(page) {
    currentPage = Math.max(1, Math.min(totalPages, page));
    const startId = (currentPage - 1) * PAGE_SIZE + 1;
    const endId = Math.min(startId + PAGE_SIZE - 1, MAX_POKEMON);

    prevBtn.disabled = true;
    nextBtn.disabled = true;
    if (paginationNav) paginationNav.hidden = false;
    if (clearSearchBtn) clearSearchBtn.hidden = true;

    statusEl.textContent = 'Cargando Pokémon...';
    pageIndicator.textContent = `Página ${currentPage} de ${totalPages}`;
    container.innerHTML = '';

    const ids = [];
    for (let id = startId; id <= endId; id += 1) {
      ids.push(id);
    }

    try {
      const results = await Promise.all(ids.map((id) => fetchPokemon(id)));
      const fragment = document.createDocumentFragment();
      results.forEach((pokemon) => {
        fragment.appendChild(createPokemonCard(pokemon));
      });
      container.appendChild(fragment);
      statusEl.textContent = '';
    } catch {
      statusEl.textContent =
        'No se pudieron cargar los datos de PokéAPI. Intenta nuevamente en unos segundos.';
    } finally {
      prevBtn.disabled = currentPage <= 1;
      nextBtn.disabled = currentPage >= totalPages;
    }
  }

  async function handleSearch(event) {
    event.preventDefault();
    const raw = searchInput?.value.trim().replace(/^#/, '');
    if (!raw) {
      loadPage(currentPage);
      return;
    }

    statusEl.textContent = `Buscando "${raw}"...`;
    container.innerHTML = '';
    if (paginationNav) paginationNav.hidden = true;
    if (clearSearchBtn) clearSearchBtn.hidden = false;

    try {
      const pokemon = await fetchPokemon(raw);
      container.appendChild(createPokemonCard(pokemon));
      pageIndicator.textContent = `Resultado: #${String(pokemon.id).padStart(3, '0')}`;
      statusEl.textContent = '';
    } catch {
      statusEl.textContent = `No se encontró ningún Pokémon con "${raw}". Prueba con un nombre (ej. pikachu) o número (ej. 25).`;
      pageIndicator.textContent = 'Sin resultados';
    }
  }

  searchForm?.addEventListener('submit', handleSearch);

  clearSearchBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    loadPage(currentPage);
  });

  prevBtn?.addEventListener('click', () => {
    if (currentPage > 1) {
      loadPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  nextBtn?.addEventListener('click', () => {
    if (currentPage < totalPages) {
      loadPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  loadPage(1);
})();
