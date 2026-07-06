document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById('burger');
  var mobileNav = document.getElementById('mobile-nav');

  if (burger && mobileNav) {
    burger.addEventListener('click', function () {
      var isOpen = mobileNav.classList.toggle('open');
      burger.classList.toggle('open', isOpen);
      burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Scroll reveal (Intersection Observer) ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('revealed'); });
  }

  /* ---------- Accordions (program + FAQ) ---------- */
  document.querySelectorAll('.accordion').forEach(function (accordion) {
    accordion.querySelectorAll('.accordion-trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var item = trigger.closest('.accordion-item');
        var panel = item.querySelector('.accordion-panel');
        var isOpen = item.classList.contains('open');

        // close siblings within the same accordion
        accordion.querySelectorAll('.accordion-item.open').forEach(function (openItem) {
          if (openItem !== item) {
            openItem.classList.remove('open');
            openItem.querySelector('.accordion-panel').style.maxHeight = null;
          }
        });

        if (isOpen) {
          item.classList.remove('open');
          panel.style.maxHeight = null;
        } else {
          item.classList.add('open');
          panel.style.maxHeight = panel.scrollHeight + 'px';
        }
      });
    });
  });

  /* ---------- Countdown timer (deadline set per-page via data-deadline) ---------- */
  var countdownEl = document.getElementById('countdown');
  var deadline = countdownEl ? new Date(countdownEl.dataset.deadline).getTime() : 0;
  var cdDays = document.getElementById('cd-days');
  var cdHours = document.getElementById('cd-hours');
  var cdMinutes = document.getElementById('cd-minutes');
  var cdSeconds = document.getElementById('cd-seconds');

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function updateCountdown() {
    var distance = deadline - Date.now();
    if (distance <= 0) {
      cdDays.textContent = '00';
      cdHours.textContent = '00';
      cdMinutes.textContent = '00';
      cdSeconds.textContent = '00';
      return;
    }
    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);

    cdDays.textContent = pad(days);
    cdHours.textContent = pad(hours);
    cdMinutes.textContent = pad(minutes);
    cdSeconds.textContent = pad(seconds);
  }

  if (cdDays) {
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  /* ---------- Contact form -> Telegram ---------- */
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('form-name').value.trim();
      var contact = document.getElementById('form-contact').value.trim();
      var telegramUser = form.dataset.telegram || 'bkasyn';
      var message = 'Здравствуйте! Меня зовут ' + name + '. Хочу узнать больше о ретрите. Мой контакт: ' + contact;
      var url = 'https://t.me/' + telegramUser + '?text=' + encodeURIComponent(message);
      window.open(url, '_blank', 'noopener');
      form.reset();
    });
  }

  /* ---------- Footer year ---------- */
  var footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  /* ---------- Heart cursor trail + floating fluff particles ---------- */
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduceMotion) {
    var lastHeartTime = 0;
    document.addEventListener('mousemove', function (e) {
      var now = Date.now();
      if (now - lastHeartTime < 120) return;
      lastHeartTime = now;

      var heart = document.createElement('span');
      heart.className = 'cursor-heart';
      heart.textContent = '♥';
      heart.style.left = e.clientX + 'px';
      heart.style.top = e.clientY + 'px';
      document.body.appendChild(heart);
      heart.addEventListener('animationend', function () { heart.remove(); });
    });

    var fluffHost = document.querySelector('[data-fluff]');
    if (fluffHost) {
      var fluffContainer = document.createElement('div');
      fluffContainer.className = 'fluff-container';
      fluffHost.appendChild(fluffContainer);

      var hostWidth = fluffHost.getBoundingClientRect().width;
      var fluffCount = hostWidth < 640 ? 10 : 18;
      for (var i = 0; i < fluffCount; i++) {
        var particle = document.createElement('span');
        particle.className = 'fluff-particle';
        var size = 4 + Math.random() * 6;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.setProperty('--drift', (Math.random() * 80 - 40) + 'px');
        particle.style.animationDuration = (10 + Math.random() * 10) + 's';
        particle.style.animationDelay = (Math.random() * -16) + 's';
        fluffContainer.appendChild(particle);
      }
    }
  }

});
