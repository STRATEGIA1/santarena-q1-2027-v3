const menu = document.querySelector('body > nav');
if (menu) {
  const setNavHeight = () => document.documentElement.style.setProperty('--review-nav-height', menu.offsetHeight + 'px');
  new ResizeObserver(setNavHeight).observe(menu);
  setNavHeight();
}
