const menu = document.querySelector('#main-menu');

menu.addEventListener('click', (event) => {
  if (event.target.closest('a') && menu.classList.contains('show')) {
    bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
  }
});
