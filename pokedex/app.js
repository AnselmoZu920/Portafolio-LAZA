'use strict';

(() => {
  const PAGE_SIZE = 9;
  const MAX_POKEMON = 386; // Generaciones 1 a 3

  const container = document.getElementById('pokemon-container');
  const statusEl = document.getElementById('status-message');
  const pageIndicator = document.getElementById('page-indicator');
  const prevBtn = document.getElementById('previous');
  const nextBtn = document.getElementById('next');

  let currentPage = 1;
  const totalPages = Math.ceil(MAX_POKEMON / PAGE_SIZE);

  const STAT_LABELS = {
    hp: 'Vida',
    attack: 'Ataque',
    defense: 'Defensa'
  };

  async function fetchPokemon(id) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}/`);
    if (!response.ok) {
      throw new Error(`Error al obtener Pokémon #${id}`);
    }
    return response.json();
  }

  function createPokemonCard(pokemon) {
    const card = document.createElement('article');
    card.className = 'pokemon-card';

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
    img.width = 72;
    img.height = 72;
    img.addEventListener('error', () => {
      spriteIndex += 1;
      if (spriteIndex < spriteCandidates.length) {
        img.src = spriteCandidates[spriteIndex];
      }
    });
    img.src = spriteCandidates[0];
    spriteWrap.appendChild(img);

    const info = document.createElement('div');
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
      pill.className = 'type-pill';
      pill.textContent = type.name;
      types.appendChild(pill);
    });

    info.append(num, name, types);
    top.append(spriteWrap, info);

    const statsList = document.createElement('div');
    statsList.className = 'stats-list';

    (pokemon.stats || []).slice(0, 3).forEach((entry) => {
      const row = document.createElement('div');
      row.className = 'stat-row';

      const label = document.createElement('span');
      label.className = 'stat-label';
      label.textContent = STAT_LABELS[entry.stat.name] || entry.stat.name;

      const track = document.createElement('div');
      track.className = 'stat-track';

      const fill = document.createElement('div');
      fill.className = 'stat-fill';
      fill.style.width = `${Math.min(100, Math.round((entry.base_stat / 180) * 100))}%`;
      track.appendChild(fill);

      const value = document.createElement('span');
      value.className = 'stat-value';
      value.textContent = String(entry.base_stat);

      row.append(label, track, value);
      statsList.appendChild(row);
    });

    card.append(top, statsList);
    return card;
  }

  async function loadPage(page) {
    currentPage = Math.max(1, Math.min(totalPages, page));
    const startId = (currentPage - 1) * PAGE_SIZE + 1;
    const endId = Math.min(startId + PAGE_SIZE - 1, MAX_POKEMON);

    prevBtn.disabled = true;
    nextBtn.disabled = true;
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

  prevBtn.addEventListener('click', () => {
    if (currentPage > 1) {
      loadPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  nextBtn.addEventListener('click', () => {
    if (currentPage < totalPages) {
      loadPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  loadPage(1);
})();
