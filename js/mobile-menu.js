(() => {
  const refs = {
    openMenuBtn: document.querySelector('[data-menu-open]'),
    closeMenuBtn: document.querySelector('[data-menu-close]'),
    menu: document.querySelector('[data-menu]'),
  };

  function toggleMenu() {
    const isOpen = refs.menu.classList.toggle('is-open');
    refs.openMenuBtn.setAttribute('aria-expanded', String(isOpen));
  }

  function closeMenuOnLinkClick(event) {
    if (event.target.closest('a[href^="#"]')) {
      toggleMenu();
    }
  }

  refs.openMenuBtn.addEventListener('click', toggleMenu);
  refs.closeMenuBtn.addEventListener('click', toggleMenu);
  refs.menu.addEventListener('click', closeMenuOnLinkClick);
})();
