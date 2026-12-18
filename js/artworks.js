document.addEventListener('DOMContentLoaded', () => {
  // Announcement Bar Close
  const announcementBar = document.getElementById('announcement-bar');
  const closeAnnouncementBtn = document.getElementById('close-announcement');
  if (closeAnnouncementBtn && announcementBar) {
    closeAnnouncementBtn.addEventListener('click', () => {
      announcementBar.style.display = 'none';
    });
  }

  // Search Drawer Toggle
  const searchToggle = document.getElementById('searchToggle');
  const searchDrawer = document.getElementById('searchDrawer');
  const closeSearch = document.getElementById('closeSearch');
  const searchInput = document.getElementById('artworkSearchInput');

  if (searchToggle && searchDrawer && closeSearch) {
    searchToggle.addEventListener('click', () => {
      searchDrawer.classList.toggle('d-none');
      if (!searchDrawer.classList.contains('d-none') && searchInput) {
        searchInput.focus();
      }
    });
    closeSearch.addEventListener('click', () => {
      searchDrawer.classList.add('d-none');
    });
  }

  // Unique Artworks Catalogue (all images distinct from index.html and from each other)
  const artworks = [
    {
      id: 1,
      title: 'Cobalt Silence I',
      artist: 'Elena Vance',
      price: 4200,
      dimensions: '120 × 150 cm',
      color: ['BLUE', 'WHITE'],
      size: 'LARGE',
      orientation: 'VERTICAL',
      style: 'ABSTRACT',
      medium: 'ORIGINAL PAINTING',
      availability: 'IN STOCK',
      newestOrder: 12,
      img: 'https://images.unsplash.com/photo-1549887534-1541e9326642?auto=format&fit=crop&w=800&q=80',
      desc: 'Layered ultramarine and titanium white oil pigment applied with wide palette knives on Belgian linen.'
    },
    {
      id: 2,
      title: 'Terracotta Vessel IV',
      artist: 'Sora Takahashi',
      price: 1850,
      dimensions: '38 × 26 cm',
      color: ['ORANGE', 'BROWN'],
      size: 'SMALL',
      orientation: 'VERTICAL',
      style: 'STILL LIFE',
      medium: 'CERAMIC',
      availability: 'IN STOCK',
      newestOrder: 11,
      img: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80',
      desc: 'Hand-coiled stoneware vessel finished with a matte iron-rich slip and natural ash glaze.'
    },
    {
      id: 3,
      title: 'Marble Torso Study',
      artist: 'Mateo Rossi',
      price: 7800,
      dimensions: '85 × 45 × 40 cm',
      color: ['WHITE', 'GREY'],
      size: 'MEDIUM',
      orientation: 'VERTICAL',
      style: 'FIGURATIVE',
      medium: 'SCULPTURE',
      availability: 'IN STOCK',
      newestOrder: 10,
      img: 'https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&w=800&q=80',
      desc: 'Carved Carrara marble sculpture exploring classical proportion through minimalist abstraction.'
    },
    {
      id: 4,
      title: 'Nordic Mist Horizon',
      artist: 'Marcus Lindqvist',
      price: 3600,
      dimensions: '140 × 100 cm',
      color: ['GREY', 'BEIGE', 'WHITE'],
      size: 'LARGE',
      orientation: 'HORIZONTAL',
      style: 'LANDSCAPE',
      medium: 'ORIGINAL PAINTING',
      availability: 'IN STOCK',
      newestOrder: 9,
      img: 'https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&w=800&q=80',
      desc: 'Atmospheric oil study capturing coastal fog and muted mineral tones.'
    },
    {
      id: 5,
      title: 'Vermilion Pulse',
      artist: 'Julian Mercer',
      price: 2900,
      dimensions: '90 × 90 cm',
      color: ['RED', 'ORANGE', 'BLACK'],
      size: 'MEDIUM',
      orientation: 'SQUARE',
      style: 'ABSTRACT',
      medium: 'MIXED MEDIA',
      availability: 'IN STOCK',
      newestOrder: 8,
      img: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80',
      desc: 'Dynamic acrylic and charcoal composition on raw birch panel.'
    },
    {
      id: 6,
      title: 'Woven Ochre Relief',
      artist: 'Clara Moreau',
      price: 3100,
      dimensions: '110 × 110 cm',
      color: ['BEIGE', 'YELLOW', 'BROWN'],
      size: 'LARGE',
      orientation: 'SQUARE',
      style: 'ABSTRACT',
      medium: 'TEXTILE ART',
      availability: 'IN STOCK',
      newestOrder: 7,
      img: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&w=800&q=80',
      desc: 'Hand-loomed natural linen and raw wool fibers mounted on a cedar frame.'
    },
    {
      id: 7,
      title: 'Nocturne in Violet',
      artist: 'Elena Vance',
      price: 5200,
      dimensions: '180 × 130 cm',
      color: ['PURPLE', 'BLACK', 'BLUE'],
      size: 'OVERSIZED',
      orientation: 'HORIZONTAL',
      style: 'ABSTRACT',
      medium: 'ORIGINAL PAINTING',
      availability: 'OUT OF STOCK',
      newestOrder: 6,
      img: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&w=800&q=80',
      desc: 'Monumental canvas examining deep violet glazes and velvet-black brushwork.'
    },
    {
      id: 8,
      title: 'Botanical Study VII',
      artist: 'Clara Moreau',
      price: 1250,
      dimensions: '50 × 70 cm',
      color: ['GREEN', 'WHITE', 'BEIGE'],
      size: 'SMALL',
      orientation: 'VERTICAL',
      style: 'REALISTIC',
      medium: 'WORK ON PAPER',
      availability: 'IN STOCK',
      newestOrder: 5,
      img: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=800&q=80',
      desc: 'Archival ink and gouache on 300gsm cotton rag paper.'
    },
    {
      id: 9,
      title: 'Timber & Brass Totem',
      artist: 'Mateo Rossi',
      price: 4900,
      dimensions: '165 × 35 × 35 cm',
      color: ['BROWN', 'YELLOW', 'BLACK'],
      size: 'OVERSIZED',
      orientation: 'VERTICAL',
      style: 'ABSTRACT',
      medium: 'SCULPTURE',
      availability: 'IN STOCK',
      newestOrder: 4,
      img: 'https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?auto=format&fit=crop&w=800&q=80',
      desc: 'Charred oak and brushed brass vertical sculpture.'
    },
    {
      id: 10,
      title: 'Roseate Drift',
      artist: 'Julian Mercer',
      price: 2400,
      dimensions: '80 × 100 cm',
      color: ['PINK', 'WHITE', 'ORANGE'],
      size: 'MEDIUM',
      orientation: 'VERTICAL',
      style: 'ABSTRACT',
      medium: 'MIXED MEDIA',
      availability: 'IN STOCK',
      newestOrder: 3,
      img: 'https://images.unsplash.com/photo-1550859492-d5da9d8e45f3?auto=format&fit=crop&w=800&q=80',
      desc: 'Soft pastel, gesso, and acrylic washes on heavy-tooth canvas.'
    },
    {
      id: 11,
      title: 'Wilderness Stag',
      artist: 'Marcus Lindqvist',
      price: 3400,
      dimensions: '100 × 80 cm',
      color: ['BROWN', 'GREEN', 'GREY'],
      size: 'MEDIUM',
      orientation: 'HORIZONTAL',
      style: 'ANIMALS',
      medium: 'ORIGINAL PAINTING',
      availability: 'IN STOCK',
      newestOrder: 2,
      img: 'https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?auto=format&fit=crop&w=800&q=80',
      desc: 'Expressive oil study of Nordic wildlife in muted earth tones.'
    },
    {
      id: 12,
      title: 'obsidian & Ash',
      artist: 'Sora Takahashi',
      price: 2150,
      dimensions: '42 × 42 cm',
      color: ['BLACK', 'GREY'],
      size: 'SMALL',
      orientation: 'SQUARE',
      style: 'ABSTRACT',
      medium: 'CERAMIC',
      availability: 'OUT OF STOCK',
      newestOrder: 1,
      img: 'https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?auto=format&fit=crop&w=800&q=80',
      desc: 'Wood-fired ceramic wall plaque with tactile volcanic glaze.'
    }
  ];

  let visibleLimit = 8;
  let searchQuery = '';

  const grid = document.getElementById('artworksGrid');
  const countEl = document.getElementById('artworkCount');
  const sortSelect = document.getElementById('sortSelect');
  const minPriceInput = document.getElementById('minPrice');
  const maxPriceInput = document.getElementById('maxPrice');
  const removeAllBtn = document.getElementById('removeAllBtn');
  const emptyResetBtn = document.getElementById('emptyResetBtn');
  const emptyState = document.getElementById('emptyState');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const activeFiltersBar = document.getElementById('activeFiltersBar');

  const checkboxes = Array.from(document.querySelectorAll('.filter-sidebar input[type="checkbox"]'));

  // Pre-select filters from URL query params (e.g. artworks.html?style=ABSTRACT)
  const params = new URLSearchParams(window.location.search);
  ['color', 'size', 'orientation', 'style', 'medium', 'artist', 'availability'].forEach((group) => {
    const val = params.get(group);
    if (val) {
      const target = document.querySelector(`[data-filter-group="${group}"] input[value="${val}"]`);
      if (target) target.checked = true;
    }
  });

  function getSelectedFilters() {
    const groups = {};
    document.querySelectorAll('[data-filter-group]').forEach((el) => {
      const key = el.dataset.filterGroup;
      const checked = Array.from(el.querySelectorAll('input:checked')).map((i) => i.value);
      if (checked.length) groups[key] = checked;
    });
    return groups;
  }

  function renderActiveChips(groups, minP, maxP) {
    activeFiltersBar.innerHTML = '';
    const addChip = (label, onRemove) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'filter-chip';
      chip.innerHTML = `${label} <i class="bi bi-x ms-1"></i>`;
      chip.addEventListener('click', onRemove);
      activeFiltersBar.appendChild(chip);
    };

    if (minP !== null) {
      addChip(`MIN $${minP}`, () => {
        minPriceInput.value = '';
        renderGallery();
      });
    }
    if (maxP !== null) {
      addChip(`MAX $${maxP}`, () => {
        maxPriceInput.value = '';
        renderGallery();
      });
    }

    Object.entries(groups).forEach(([group, values]) => {
      values.forEach((val) => {
        addChip(val, () => {
          const cb = document.querySelector(`[data-filter-group="${group}"] input[value="${val}"]`);
          if (cb) cb.checked = false;
          renderGallery();
        });
      });
    });
  }

  function renderGallery() {
    const groups = getSelectedFilters();
    const minP = minPriceInput.value ? Number(minPriceInput.value) : null;
    const maxP = maxPriceInput.value ? Number(maxPriceInput.value) : null;

    renderActiveChips(groups, minP, maxP);

    let filtered = artworks.filter((art) => {
      if (minP !== null && art.price < minP) return false;
      if (maxP !== null && art.price > maxP) return false;
      if (groups.color && !groups.color.some((c) => art.color.includes(c))) return false;
      if (groups.size && !groups.size.includes(art.size)) return false;
      if (groups.orientation && !groups.orientation.includes(art.orientation)) return false;
      if (groups.style && !groups.style.includes(art.style)) return false;
      if (groups.medium && !groups.medium.includes(art.medium)) return false;
      if (groups.artist && !groups.artist.includes(art.artist)) return false;
      if (groups.availability && !groups.availability.includes(art.availability)) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (!art.title.toLowerCase().includes(q) && !art.artist.toLowerCase().includes(q)) return false;
      }
      return true;
    });

    // Sort
    const sortVal = sortSelect.value;
    if (sortVal === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    else if (sortVal === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    else if (sortVal === 'newest') filtered.sort((a, b) => b.newestOrder - a.newestOrder);

    countEl.textContent = `${filtered.length} ARTWORK${filtered.length === 1 ? '' : 'S'}`;

    if (filtered.length === 0) {
      grid.innerHTML = '';
      emptyState.classList.remove('d-none');
      loadMoreBtn.classList.add('d-none');
      return;
    }

    emptyState.classList.add('d-none');
    const toShow = filtered.slice(0, visibleLimit);

    grid.innerHTML = toShow
      .map(
        (art) => `
      <div class="col-12 col-md-6 col-lg-4 col-xl-3">
        <article class="gallery-art-card" data-art-id="${art.id}">
          <div class="gallery-art-img-wrap">
            <img src="${art.img}" alt="${art.title}" loading="lazy" />
          </div>
          <div class="pt-3">
            <p class="arrival-artist mb-1">${art.artist}</p>
            <h3 class="arrival-title mb-1">${art.title}</h3>
            <p class="arrival-specs mb-1">${art.dimensions} · ${art.medium}</p>
            <p class="arrival-price mb-0">$${art.price.toLocaleString()}</p>
          </div>
        </article>
      </div>
    `
      )
      .join('');

    if (filtered.length > visibleLimit) {
      loadMoreBtn.classList.remove('d-none');
    } else {
      loadMoreBtn.classList.add('d-none');
    }

    // Attach modal click handlers
    document.querySelectorAll('.gallery-art-card').forEach((card) => {
      card.addEventListener('click', () => {
        const id = Number(card.dataset.artId);
        const item = artworks.find((a) => a.id === id);
        if (!item) return;
        document.getElementById('modalImg').src = item.img;
        document.getElementById('modalImg').alt = item.title;
        document.getElementById('modalArtist').textContent = item.artist;
        document.getElementById('modalTitle').textContent = item.title;
        document.getElementById('modalPrice').textContent = `$${item.price.toLocaleString()}`;
        document.getElementById('modalSpecs').textContent = `${item.dimensions} · ${item.medium} · ${item.availability}`;
        document.getElementById('modalDesc').textContent = item.desc;
        const modal = new bootstrap.Modal(document.getElementById('artworkModal'));
        modal.show();
      });
    });
  }

  function clearAllFilters() {
    checkboxes.forEach((cb) => (cb.checked = false));
    minPriceInput.value = '';
    maxPriceInput.value = '';
    searchQuery = '';
    if (searchInput) searchInput.value = '';
    visibleLimit = 8;
    renderGallery();
  }

  checkboxes.forEach((cb) => cb.addEventListener('change', renderGallery));
  minPriceInput.addEventListener('input', renderGallery);
  maxPriceInput.addEventListener('input', renderGallery);
  sortSelect.addEventListener('change', renderGallery);
  removeAllBtn.addEventListener('click', clearAllFilters);
  emptyResetBtn.addEventListener('click', clearAllFilters);

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      renderGallery();
    });
  }

  loadMoreBtn.addEventListener('click', () => {
    visibleLimit += 4;
    renderGallery();
  });

  renderGallery();
});
