document.addEventListener('DOMContentLoaded', () => {
  const langBtn = document.getElementById('langToggle');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const html = document.documentElement;
      const isRTL = html.getAttribute('dir') === 'rtl';
      if (isRTL) {
        html.setAttribute('dir', 'ltr');
        html.setAttribute('lang', 'en');
        langBtn.textContent = 'عربي';
        langBtn.dataset.lang = 'en';
      } else {
        html.setAttribute('dir', 'rtl');
        html.setAttribute('lang', 'ar');
        langBtn.textContent = 'English';
        langBtn.dataset.lang = 'ar';
      }
    });
  }

  const profileBtn = document.getElementById('profileBtn');
  if (profileBtn) {
    profileBtn.addEventListener('click', () => {
      alert('Profile menu would appear here.');
    });
  }

  const openModals = document.querySelectorAll('[data-open-modal]');
  openModals.forEach(btn => {
    btn.addEventListener('click', () => {
      const modalId = btn.dataset.openModal;
      const dialog = document.getElementById(modalId);
      if (dialog) dialog.showModal();
    });
  });
  const closeButtons = document.querySelectorAll('[data-close-modal]');
  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('dialog');
      if (modal) modal.close();
    });
  });

  // Tab navigation for reports page
  const tabs = document.querySelectorAll('.tab');
  const tabContents = document.querySelectorAll('.tab-content');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.target;
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      tabContents.forEach(c => {
        c.classList.toggle('active', c.id === target);
      });
    });
  });
});
