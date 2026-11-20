// ============================================================================
// BEKRENEV — Home Issue Directory + Internal Direction Pages & Galleries
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
  const pageType = document.body.dataset.page;

  if (pageType === 'home') {
    initDirectoryPreview();
  } else if (pageType === 'direction') {
    initDirectionPage(document.body.dataset.direction);
  }

  initMobileMenu(pageType);
  initScrollAnimations();
});

function initMobileMenu(pageType) {
  const burger = document.getElementById('burgerBtn');
  if (!burger) return;

  const isHome = pageType === 'home';
  const dirPrefix = isHome ? './directions/' : './';
  const homeUrl = isHome ? '#top' : '../index.html';

  const menu = document.createElement('div');
  menu.className = 'mobile-menu';
  menu.id = 'mobileMenu';
  menu.setAttribute('aria-hidden', 'true');
  menu.innerHTML = `
    <div>
      <p class="mobile-menu__kicker mono">ВЫПУСК № 01 / ОГЛАВЛЕНИЕ</p>
      <nav class="mobile-menu__chapters" aria-label="Мобильное меню">
        <a href="${dirPrefix}sculpture.html" class="mobile-menu__link">
          <span>Скульптура и New Media</span>
          <span class="mono">01 &rarr;</span>
        </a>
        <a href="${dirPrefix}costumes.html" class="mobile-menu__link">
          <span>Костюмы и текстиль</span>
          <span class="mono">02 &rarr;</span>
        </a>
        <a href="${dirPrefix}scenography.html" class="mobile-menu__link">
          <span>Оформление сцен и кино</span>
          <span class="mono">03 &rarr;</span>
        </a>
        <a href="${dirPrefix}paintings.html" class="mobile-menu__link">
          <span>Картины и рельефы</span>
          <span class="mono">04 &rarr;</span>
        </a>
        <a href="${dirPrefix}animation.html" class="mobile-menu__link">
          <span>Мультфильмы и медиа</span>
          <span class="mono">05 &rarr;</span>
        </a>
      </nav>
      <div class="mobile-menu__secondary mono">
        <a href="${homeUrl}">На главную</a>
        <a href="${isHome ? '#atelier' : '../index.html#atelier'}">Мастерская</a>
        <a href="${isHome ? '#cv' : '../index.html#cv'}">CV</a>
        <a href="${isHome ? '#contact' : '../index.html#contact'}">Контакт</a>
      </div>
    </div>
    <div class="mono" style="color: var(--ink-muted); font-size: 10px;">
      МОСКВА &bull; ГОТОВ К АРТ-РЕЗИДЕНЦИЯМ
    </div>
  `;
  document.body.appendChild(menu);

  const links = menu.querySelectorAll('.mobile-menu__link, .mobile-menu__secondary a');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setMenuState(open) {
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('modal-open', open);

    if (open && typeof gsap !== 'undefined' && !prefersReduced) {
      gsap.fromTo(
        links,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.045, ease: 'power3.out', clearProps: 'transform,opacity' }
      );
    }
  }

  burger.addEventListener('click', () => {
    const isOpen = menu.classList.contains('is-open');
    setMenuState(!isOpen);
  });

  links.forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      setMenuState(false);
    }
  });
}

function initDirectoryPreview() {
  const rows = document.querySelectorAll('.dir-row');
  const previewImg = document.getElementById('previewImg');
  const previewTag = document.getElementById('previewTag');
  const previewCaption = document.getElementById('previewCaption');
  if (!rows.length || !previewImg) return;

  const previewMap = {
    sculpture: {
      img: './assets/work-sculpture.jpg',
      tag: '01 / СКУЛЬПТУРА И NEW MEDIA',
      caption: '«Рождение искусственного разума» — камень, свет и интерактивная среда.',
    },
    costume: {
      img: './assets/work-textile.jpg',
      tag: '02 / КОСТЮМЫ И ТЕКСТИЛЬ',
      caption: 'Носимые арт-объекты, глубокое окрашивание и химическая вытравка (7 разряд).',
    },
    scenography: {
      img: './assets/work-scenography.jpg',
      tag: '03 / ОФОРМЛЕНИЕ СЦЕН И КИНО',
      caption: 'Театральная сценография, выставочная архитектура ТСХР и Production Design.',
    },
    painting: {
      img: './assets/work-sculpture.jpg',
      tag: '04 / КАРТИНЫ И РЕЛЬЕФЫ',
      caption: 'Ручное формирование масштабных рельефов и композитных панно без шаблонов.',
    },
    animation: {
      img: './assets/work-textile.jpg',
      tag: '05 / МУЛЬТФИЛЬМЫ И МЕДИА · ТСХР',
      caption: 'Член ТСХР (секция мультимедиа): авторская анимация, 3D-среды (Blender, ZBrush) и WebAR.',
    },
  };

  rows.forEach((row) => {
    row.addEventListener('mouseenter', () => {
      const key = row.dataset.dir;
      const item = previewMap[key];
      if (!item) return;

      rows.forEach((r) => r.classList.remove('is-active'));
      row.classList.add('is-active');

      previewImg.src = item.img;
      previewTag.textContent = item.tag;
      previewCaption.textContent = item.caption;

      if (typeof gsap !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.fromTo(previewImg, { opacity: 0.55, scale: 1.03 }, { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' });
      }
    });
  });
}

function initDirectionPage(slug) {
  const data = window.BEKRENEV_DIRECTIONS && window.BEKRENEV_DIRECTIONS[slug];
  const root = document.getElementById('directionRoot');
  if (!data || !root) return;

  const specsHtml = data.specs
    .map(([label, val]) => `<div><dt>${label}</dt><dd>${val}</dd></div>`)
    .join('');

  const galleryHtml = data.gallery
    .map(
      (item, idx) => `
      <article class="eg-item ${item.layout === 'wide' ? 'eg-item--wide' : ''}" data-type="${item.type}" data-idx="${idx}">
        <div class="eg-item__frame">
          <img src="${item.src}" alt="${item.title}" loading="${idx === 0 ? 'eager' : 'lazy'}" />
        </div>
        <div class="eg-item__top mono">
          <span>${String(idx + 1).padStart(2, '0')} / ${item.type === 'media' ? 'ВИДЕО / МЕДИА' : item.type === 'sketch' ? 'ЭСКИЗ / ПРОЕКТ' : 'ФОТО'}</span>
          <span>${item.year}</span>
        </div>
        <h3 class="eg-item__title">${item.title}</h3>
        <p class="eg-item__caption">${item.caption}</p>
        <div class="eg-item__meta mono">${item.material} &bull; ${item.size}</div>
      </article>`
    )
    .join('');

  root.innerHTML = `
    <section class="dir-hero">
      <div class="container">
        <div class="dir-breadcrumbs mono">
          <a href="../index.html">&larr; СОДЕРЖАНИЕ ВЫПУСКА</a>
          <span>ГЛАВА ${data.number} &bull; ${data.years}</span>
        </div>

        <h1 class="dir-hero__title gs-reveal">${data.title}</h1>
        <p class="dir-hero__subtitle gs-reveal">${data.subtitle}</p>

        <div class="dir-hero__grid gs-reveal">
          <p class="dir-hero__lead">${data.lead}</p>
          <dl class="dir-hero__specs mono">${specsHtml}</dl>
        </div>
      </div>
    </section>

    <section class="dir-gallery-section">
      <div class="container">
        <div class="filter-bar" role="tablist" aria-label="Фильтр материалов направления">
          <button class="filter-btn is-active mono" data-filter="all">Все материалы</button>
          <button class="filter-btn mono" data-filter="photo">Фото</button>
          <button class="filter-btn mono" data-filter="sketch">Эскизы / 3D</button>
          <button class="filter-btn mono" data-filter="media">Видео / Медиа</button>
        </div>

        <div class="editorial-gallery" id="editorialGallery">
          ${galleryHtml}
        </div>
      </div>
    </section>

    <section class="next-chapter">
      <div class="container">
        <a href="./${data.next.slug}.html" class="next-chapter__link">
          <div>
            <p class="next-chapter__eyebrow mono">СЛЕДУЮЩАЯ ГЛАВА &bull; ${data.next.number}</p>
            <h2 class="next-chapter__title">${data.next.title}</h2>
          </div>
          <span class="btn btn--primary">Перейти к галерее &rarr;</span>
        </a>
      </div>
    </section>
  `;

  initDirectionFilters();
  initDirectionLightbox(data);
}

function initDirectionFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const items = Array.from(document.querySelectorAll('.eg-item'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      const useFlip = typeof Flip !== 'undefined' && !prefersReduced;
      const state = useFlip ? Flip.getState(items) : null;

      items.forEach((item) => {
        const match = filter === 'all' || item.dataset.type === filter;
        item.classList.toggle('is-hidden', !match);
      });

      if (useFlip && state) {
        Flip.from(state, {
          duration: 0.5,
          ease: 'power3.out',
          scale: true,
          stagger: 0.04,
        });
      }
    });
  });
}

function initDirectionLightbox(data) {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const imgEl = document.getElementById('lightboxImage');
  const catEl = document.getElementById('lightboxCategory');
  const countEl = document.getElementById('lightboxCounter');
  const yearEl = document.getElementById('lightboxYear');
  const titleEl = document.getElementById('lightboxTitle');
  const captionEl = document.getElementById('lightboxCaption');
  const specsEl = document.getElementById('lightboxSpecs');
  const thumbsEl = document.getElementById('lightboxThumbs');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  let activeIndex = 0;

  function renderFrame() {
    const item = data.gallery[activeIndex];
    const total = data.gallery.length;

    catEl.textContent = `${data.number} / ${data.title}`;
    countEl.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    yearEl.textContent = item.year;
    titleEl.textContent = item.title;
    captionEl.textContent = item.caption;
    imgEl.src = item.src;
    imgEl.alt = item.title;

    specsEl.innerHTML = `
      <div><dt>МАТЕРИАЛ</dt><dd>${item.material}</dd></div>
      <div><dt>РАЗМЕР / ФОРМАТ</dt><dd>${item.size}</dd></div>
    `;

    thumbsEl.querySelectorAll('.lightbox__thumb').forEach((thumb, idx) => {
      thumb.classList.toggle('is-active', idx === activeIndex);
    });
  }

  thumbsEl.innerHTML = data.gallery
    .map(
      (item, idx) =>
        `<button class="lightbox__thumb" type="button" data-index="${idx}" aria-label="Кадр ${idx + 1}"><img src="${item.src}" alt="" /></button>`
    )
    .join('');

  thumbsEl.querySelectorAll('.lightbox__thumb').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeIndex = Number(btn.dataset.index);
      renderFrame();
    });
  });

  document.querySelectorAll('.eg-item').forEach((card) => {
    card.addEventListener('click', () => {
      activeIndex = Number(card.dataset.idx);
      renderFrame();
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('[data-close-lightbox]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  prevBtn.addEventListener('click', () => {
    activeIndex = (activeIndex - 1 + data.gallery.length) % data.gallery.length;
    renderFrame();
  });

  nextBtn.addEventListener('click', () => {
    activeIndex = (activeIndex + 1) % data.gallery.length;
    renderFrame();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevBtn.click();
    if (e.key === 'ArrowRight') nextBtn.click();
  });
}

function initScrollAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.utils.toArray('.gs-reveal').forEach((el) => {
      gsap.from(el, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      });
    });

    gsap.utils.toArray('[data-parallax] img').forEach((img) => {
      gsap.fromTo(
        img,
        { scale: 1.07, yPercent: -3 },
        {
          scale: 1.07,
          yPercent: 3,
          ease: 'none',
          scrollTrigger: {
            trigger: img.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );
    });
  });
}
