document.addEventListener('DOMContentLoaded', () => {
  // 1. Announcement Bar Close
  const announcementBar = document.getElementById('announcement-bar');
  const closeAnnouncementBtn = document.getElementById('close-announcement');
  if (closeAnnouncementBtn && announcementBar) {
    closeAnnouncementBtn.addEventListener('click', () => {
      announcementBar.style.display = 'none';
    });
  }

  // 2. Search Drawer Toggle
  const searchToggle = document.getElementById('searchToggle');
  const searchDrawer = document.getElementById('searchDrawer');
  const closeSearch = document.getElementById('closeSearch');
  if (searchToggle && searchDrawer && closeSearch) {
    searchToggle.addEventListener('click', () => {
      searchDrawer.classList.toggle('d-none');
    });
    closeSearch.addEventListener('click', () => {
      searchDrawer.classList.add('d-none');
    });
  }

  // 3. Hero Split Carousel
  const heroSlides = [
    {
      title: 'SILENT GEOMETRY<br />IN MOTION',
      desc: 'An exploration of monumental abstract canvases, raw pigment, and spatial balance curated from leading contemporary studios.',
      img: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1400&q=85',
      alt: 'Contemporary abstract painting'
    },
    {
      title: 'MATERIAL<br />PRESENCE',
      desc: 'Tactile sculptures and architectural forms crafted in raw bronze, ceramic, and patinated stone for modern interiors.',
      img: 'https://images.unsplash.com/photo-1554907984-15263bfd63bd?auto=format&fit=crop&w=1400&q=85',
      alt: 'Contemporary art gallery interior'
    },
    {
      title: 'CHROMATIC<br />DIALOGUES',
      desc: 'Bold contemporary works examining light, saturation, and expressive brushwork from emerging international voices.',
      img: 'https://images.unsplash.com/photo-1501472312651-726afe119ff1?auto=format&fit=crop&w=1400&q=85',
      alt: 'Colorful modern art piece'
    }
  ];

  let heroCurrent = 0;
  const heroTitle = document.getElementById('heroTitle');
  const heroDesc = document.getElementById('heroDesc');
  const heroImage = document.getElementById('heroImage');
  const heroIndex = document.getElementById('heroIndex');
  const heroPrev = document.getElementById('heroPrev');
  const heroNext = document.getElementById('heroNext');

  function updateHeroSlide(index) {
    const slide = heroSlides[index];
    const textBox = document.querySelector('.hero-text-box');
    heroImage.style.opacity = '0';
    if (textBox) textBox.style.opacity = '0';

    setTimeout(() => {
      heroTitle.innerHTML = slide.title;
      heroDesc.textContent = slide.desc;
      heroImage.src = slide.img;
      heroImage.alt = slide.alt;
      heroIndex.textContent = String(index + 1).padStart(2, '0');
      heroImage.style.opacity = '1';
      if (textBox) textBox.style.opacity = '1';
    }, 200);
  }

  if (heroPrev && heroNext) {
    heroPrev.addEventListener('click', () => {
      heroCurrent = (heroCurrent - 1 + heroSlides.length) % heroSlides.length;
      updateHeroSlide(heroCurrent);
    });

    heroNext.addEventListener('click', () => {
      heroCurrent = (heroCurrent + 1) % heroSlides.length;
      updateHeroSlide(heroCurrent);
    });
  }

  // 4. Reusable Horizontal Track Carousel
  function initTrackCarousel(trackId, prevBtnId, nextBtnId) {
    const track = document.getElementById(trackId);
    const prevBtn = document.getElementById(prevBtnId);
    const nextBtn = document.getElementById(nextBtnId);
    if (!track || !prevBtn || !nextBtn) return;

    let offsetIndex = 0;

    function getVisibleCount() {
      if (window.innerWidth < 576) return 1;
      if (window.innerWidth < 992) return 2;
      return 4;
    }

    function updateTrack() {
      const cards = track.children;
      if (!cards.length) return;
      const visible = getVisibleCount();
      const maxIndex = Math.max(0, cards.length - visible);
      if (offsetIndex > maxIndex) offsetIndex = maxIndex;

      const cardWidth = cards[0].getBoundingClientRect().width;
      const gap = 24; // 1.5rem
      const translateX = offsetIndex * (cardWidth + gap);
      track.style.transform = `translateX(-${translateX}px)`;
    }

    prevBtn.addEventListener('click', () => {
      offsetIndex = Math.max(0, offsetIndex - 1);
      updateTrack();
    });

    nextBtn.addEventListener('click', () => {
      const visible = getVisibleCount();
      const maxIndex = Math.max(0, track.children.length - visible);
      offsetIndex = offsetIndex < maxIndex ? offsetIndex + 1 : 0;
      updateTrack();
    });

    window.addEventListener('resize', updateTrack);
  }

  initTrackCarousel('artistsTrack', 'artistsPrev', 'artistsNext');
  initTrackCarousel('arrivalsTrack', 'arrivalsPrev', 'arrivalsNext');

  // 5. Newsletter Form
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');
  const newsletterFeedback = document.getElementById('newsletterFeedback');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterEmail.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!valid) {
        newsletterFeedback.textContent = 'Please enter a valid email address.';
        newsletterFeedback.style.color = '#a94442';
        return;
      }

      newsletterFeedback.textContent = 'Thank you for subscribing to ArtScout dispatches.';
      newsletterFeedback.style.color = '#111111';
      newsletterEmail.value = '';
    });
  }
});
