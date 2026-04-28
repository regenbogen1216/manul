document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('[data-header]');
  const menuButton = document.querySelector('[data-menu-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  const setHeaderState = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  document.querySelectorAll('[data-nav-link]').forEach((link) => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
  });

  const closeMenu = () => {
    if (!menuButton || !mobileMenu) return;
    mobileMenu.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.innerHTML = '<span class="menu-glyph" aria-hidden="true">&#9776;</span><span class="sr-only">Menü öffnen</span>';
    document.body.style.overflow = '';
    if (window.lucide) window.lucide.createIcons();
  };

  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.innerHTML = isOpen
        ? '<span class="menu-glyph" aria-hidden="true">&times;</span><span class="sr-only">Menü schließen</span>'
        : '<span class="menu-glyph" aria-hidden="true">&#9776;</span><span class="sr-only">Menü öffnen</span>';
      document.body.style.overflow = isOpen ? 'hidden' : '';
      if (window.lucide) window.lucide.createIcons();
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  const contactForm = document.querySelector('[data-contact-form]');
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const formData = new FormData(contactForm);
      const name = String(formData.get('name') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const phone = String(formData.get('phone') || '').trim();
      const requestType = String(formData.get('requestType') || '').trim();
      const date = String(formData.get('date') || '').trim();
      const guests = String(formData.get('guests') || '').trim();
      const message = String(formData.get('message') || '').trim();
      const status = contactForm.querySelector('[data-form-status]');
      const subject = `Anfrage über Manul.at: ${requestType || 'Kontakt'}`;
      const body = [
        `Name: ${name}`,
        `E-Mail: ${email}`,
        `Telefon: ${phone || '-'}`,
        `Betreff: ${requestType || '-'}`,
        `Wunschtermin: ${date || '-'}`,
        `Rahmen: ${guests || '-'}`,
        '',
        'Nachricht:',
        message
      ].join('\n');

      window.location.href = `mailto:be@manul.at?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (status) {
        status.textContent = 'Ihr E-Mail-Programm wurde mit der vorbereiteten Nachricht geöffnet. Bitte senden Sie die E-Mail dort noch ab.';
        status.classList.add('is-visible');
      }
    });
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
});
