document.addEventListener('DOMContentLoaded', () => {
  const menuItems = document.querySelectorAll('.site__header .header__menu-item');

  menuItems.forEach(item => {
    item.addEventListener('click', () => {
      // Remove 'active' from all items
      menuItems.forEach(i => i.classList.remove('active'));
      // Add 'active' to the clicked item
      item.classList.add('active');
    });
  });
});
