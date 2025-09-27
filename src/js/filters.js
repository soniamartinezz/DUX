document.addEventListener('DOMContentLoaded', () => {
  // Select toggles, filters button, sidebar, and close button
  const toggles = document.querySelectorAll('.filters__item-toggle');
  const btnFilters = document.querySelector('.filters-button');
  const sidebar = document.querySelector('.sidebar');
  const btnClose = document.querySelector('.filters__close');

  // For each toggle: toggle 'active' class and show/hide content
  toggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active'); // toggle active class

      const content = toggle.nextElementSibling; // immediate sibling
      if (content && content.classList.contains('filters__item-content')) {
        content.style.display = content.style.display === 'block' ? 'none' : 'block';
      }
    });
  });

  // Function to detect tablet screens
  function isTablet() {
    return window.innerWidth >= 530 && window.innerWidth <= 1024;
  }

  // Open sidebar
  btnFilters.addEventListener('click', () => {
    sidebar.classList.add('active');
  });

  // Close sidebar
  btnClose.addEventListener('click', () => {
    sidebar.classList.remove('active');
  });
});
