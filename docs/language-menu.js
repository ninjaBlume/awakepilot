(() => {
  // Bookmarks and released apps may still open the original .html addresses.
  // Pages serves the same document at its clean URL; keep query and fragment.
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical && location.pathname.endsWith('.html')) {
    const target = new URL(canonical.href);
    const cleanPath = location.pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
    if (target.origin === location.origin && target.pathname === cleanPath) {
      history.replaceState(history.state, '', cleanPath + location.search + location.hash);
    }
  }
  const menus = [...document.querySelectorAll('.language-switcher')];
  for (const menu of menus) {
    menu.addEventListener('toggle', () => {
      if (menu.open) menus.forEach(other => { if (other !== menu) other.open = false; });
    });
    menu.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.open) {
        event.preventDefault();
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
    menu.addEventListener('focusout', event => {
      // Safari can blur the summary without focusing the pressed link.
      // Let that click activate the link before dismissing the dropdown.
      if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
    });
    for (const link of menu.querySelectorAll('a')) {
      link.addEventListener('click', () => {
        if (location.hash && !link.hash) link.hash = location.hash;
      });
    }
  }
  document.addEventListener('click', event => {
    menus.forEach(menu => { if (!menu.contains(event.target)) menu.open = false; });
  });
})();
