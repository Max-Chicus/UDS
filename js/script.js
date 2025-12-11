document.addEventListener('DOMContentLoaded', () => {

  const modal = document.getElementById("demoModal");
  const span = document.querySelector(".close");
  const overlay = document.getElementById("globalOverlay");
  const demoBtns = document.querySelectorAll('.header__btn');

  demoBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modal.style.display = "block";
      overlay.classList.add("active");
    });
  });

  // Închide modal la click pe X
  span.onclick = () => {
    modal.style.display = "none";
    overlay.classList.remove("active");
  };

  // Închide modal la click în afara lui
  window.onclick = (e) => {
    if (e.target == modal) {
      modal.style.display = "none";
      overlay.classList.remove("active");
    }
  };

  // Poți adăuga aici trimiterea formularului
  document.getElementById("demoForm").onsubmit = (e) => {
    e.preventDefault();
    alert("Форма отправлена!");
    modal.style.display = "none";
    overlay.classList.remove("active");
  }


  const cards = document.querySelectorAll('.how__article');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.4
  });

  cards.forEach(card => observer.observe(card));
  // -------------------------
  // Custom pagination
  // Custom pagination
  const paginationContainer = document.getElementById('whoPagination');

  function initPagination(swiperInstance) {
    paginationContainer.innerHTML = '';
    swiperInstance.slides.forEach((_, index) => {
      const dot = document.createElement('div');
      dot.classList.add('dot');
      if (index === swiperInstance.activeIndex) dot.classList.add('active');
      dot.addEventListener('click', () => swiperInstance.slideTo(index));
      paginationContainer.appendChild(dot);
    });
  }

  function updatePagination(swiperInstance) {
    const dots = paginationContainer.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === swiperInstance.activeIndex);
    });
  }

  // SWIPER CONFIG - Simplificat și funcțional
  const swiper = new Swiper(".who-swiper", {
    // Setări de bază
    slidesPerView: 'auto',
    spaceBetween: 24,
    freeMode: true,
    resistanceRatio: 0.5,
    watchOverflow: true,
    speed: 400,
    grabCursor: true,

    // Setări pentru touch
    touchRatio: 1,
    touchAngle: 45,
    simulateTouch: true,

    // Configurație responsive SIMPLĂ
    breakpoints: {
      // Mobil: 1 slide, centrat
      0: {
        slidesPerView: 1,
        spaceBetween: 0,
        centeredSlides: false,
        freeMode: false,
      },
      // Tablet: 2 slide-uri
      768: {
        slidesPerView: 2,
        spaceBetween: 20,
        centeredSlides: false,
      },
      // Desktop mic: 2.5 slide-uri
      1024: {
        slidesPerView: 'auto',
        spaceBetween: 24,
        centeredSlides: false,
        slidesOffsetBefore: 20,
        slidesOffsetAfter: 20,
        freeMode: {
          enabled: true,
          sticky: false,
          momentumBounce: false
        }
      },
      // Desktop mare: slide-uri întregi cu derulare completă
      1220: {
        slidesPerView: 'auto',
        spaceBetween: 24,
        centeredSlides: false,
        slidesOffsetBefore: 0,
        slidesOffsetAfter: 300, // Spațiu pentru ultimul slide
        freeMode: {
          enabled: true,
          sticky: false,
          momentumBounce: false,
          momentumRatio: 1.5
        },
        resistanceRatio: 0.2 // Mai puțină rezistență la margini
      }
    },

    // Evenimente
    on: {
      init: function () {
        initPagination(this);

        // Pe desktop mare, asigură-te că poți derula până la capăt
        if (window.innerWidth >= 1220) {
          const slides = this.slides;
          if (slides.length > 0) {
            // Forțează spațiu pentru ultimul slide
            this.wrapperEl.style.paddingRight = '300px';
            this.update();
            this.slideTo(0, 0);
          }
        }
      },

      slideChange: function () {
        updatePagination(this);
      },

      resize: function () {
        // Reinitializează la redimensionare
        if (window.innerWidth >= 1220) {
          this.wrapperEl.style.paddingRight = '300px';
        } else {
          this.wrapperEl.style.paddingRight = '';
        }
        this.update();
      },

      // Permite derularea ușoară
      touchStart: function () {
        if (window.innerWidth >= 1220) {
          this.params.freeMode.momentumRatio = 2;
          this.update();
        }
      }
    }
  });

  // Funcție pentru a reinițializa Swiper la redimensionare
  window.addEventListener('resize', function () {
    setTimeout(() => {
      swiper.update();
    }, 300);
  });

  // SECURITY tabs logic
  (function () {
    const container = document.querySelector('.security__container');
    if (!container) return;

    const items = Array.from(container.querySelectorAll('.security__item'));
    const panels = Array.from(container.querySelectorAll('.security__panel'));

    function activate(index, focusItem = false) {
      items.forEach((it, i) => {
        const active = i === index;
        it.classList.toggle('active', active);
        it.setAttribute('aria-selected', active ? 'true' : 'false');
        if (active && focusItem) it.focus();
      });

      panels.forEach((p, i) => p.classList.toggle('active', i === index));
    }

    // click handlers
    items.forEach((btn, idx) => {
      btn.addEventListener('click', () => activate(idx));
      // keyboard support
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          const next = (idx + 1) % items.length;
          activate(next, true);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          const prev = (idx - 1 + items.length) % items.length;
          activate(prev, true);
        } else if (e.key === 'Home') {
          e.preventDefault();
          activate(0, true);
        } else if (e.key === 'End') {
          e.preventDefault();
          activate(items.length - 1, true);
        }
      });
    });

    // set initial state (first)
    activate(0);
  })();

  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');

  burger.addEventListener('click', () => {
    nav.classList.toggle('active');
    burger.classList.toggle('open');
  });

});
