/* =============================================
   DISNEY+ CLONE — script.js
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------
     1. NAVBAR — fond opaque au scroll
  ---------------------------------------- */
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.style.background = 'rgba(4, 7, 20, 0.97)';
    } else {
      navbar.style.background = 'linear-gradient(to bottom, rgba(4,7,20,0.95), transparent)';
    }
  });


  /* ----------------------------------------
     2. FAQ — accordéon
  ---------------------------------------- */
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq__question');

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Ferme tous les autres
      faqItems.forEach(el => {
        el.classList.remove('open');
        el.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
      });

      // Ouvre celui cliqué (sauf s'il était déjà ouvert)
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });


  /* ----------------------------------------
     3. LANGUE — sélecteur dans le footer
  ---------------------------------------- */
  const langSelector  = document.getElementById('langSelector');
  const langDropdown  = document.getElementById('langDropdown');
  const selectedLang  = document.getElementById('selectedLang');

  if (langSelector) {
    langSelector.addEventListener('click', (e) => {
      e.stopPropagation();
      langDropdown.classList.toggle('open');
    });

    langDropdown.querySelectorAll('li').forEach(li => {
      li.addEventListener('click', () => {
        selectedLang.textContent = li.dataset.lang;
        langDropdown.classList.remove('open');
      });
    });

    // Ferme le dropdown si on clique ailleurs
    document.addEventListener('click', () => {
      langDropdown.classList.remove('open');
    });
  }


  /* ----------------------------------------
     4. HERO EMAIL — validation légère
  ---------------------------------------- */
  const heroCta   = document.querySelector('.hero__cta');
  const heroInput = document.querySelector('.hero__input');

  if (heroCta && heroInput) {
    heroCta.addEventListener('click', () => {
      const email = heroInput.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!valid) {
        heroInput.style.borderColor = '#e87222';
        heroInput.placeholder = 'Veuillez entrer une adresse e-mail valide.';
        heroInput.value = '';
        heroInput.focus();
      } else {
        heroInput.style.borderColor = '#28a745';
        // Ici on redirigerait vers la page d'inscription
        alert('Inscription en cours pour : ' + email);
      }
    });

    heroInput.addEventListener('input', () => {
      heroInput.style.borderColor = 'rgba(255,255,255,0.4)';
    });

    // Submit sur touche Entrée
    heroInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') heroCta.click();
    });
  }


  /* ----------------------------------------
     5. ANIMATION D'APPARITION au scroll
  ---------------------------------------- */
  const sections = document.querySelectorAll(
    '.originals, .plans, .multidevice, .advantages, .faq, .devices'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  sections.forEach(section => {
    section.style.opacity    = '0';
    section.style.transform  = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
  });

  // Callback quand visible
  document.addEventListener('animateSection', (e) => {
    e.target.style.opacity   = '1';
    e.target.style.transform = 'translateY(0)';
  });

  // Polyfill simple si IntersectionObserver non supporté
  if (!('IntersectionObserver' in window)) {
    sections.forEach(section => {
      section.style.opacity   = '1';
      section.style.transform = 'translateY(0)';
    });
  }

  // Applique la class visible via CSS
  const style = document.createElement('style');
  style.textContent = `
    .visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(style);

});
