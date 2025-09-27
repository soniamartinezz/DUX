document.addEventListener('DOMContentLoaded', () => {
  // Select buttons to open the popup, the popup itself, and the close button
  const btnOpen = document.querySelectorAll('.travel-card__details');
  const priceDetail = document.querySelector('.price-detail');
  const btnClose = priceDetail.querySelector('.popup__cerrar');

  // Select header, main, and footer to hide them on mobile
  const header = document.querySelector('.site__header');
  const main = document.querySelector('.site__main');
  const footer = document.querySelector('.site__footer');

  // Detect if screen is mobile
  function isMobile() {
    return window.innerWidth < 600;
  }

  // Open popup
  btnOpen.forEach(btn => {
    btn.addEventListener('click', () => {
      priceDetail.style.display = 'block';
      priceDetail.classList.add('show');

      if (isMobile()) {
        // Mobile: occupy the full screen and hide header/main/footer
        header.classList.add('hide');
        main.classList.add('hide');
        footer.classList.add('hide');

        priceDetail.style.position = 'fixed';
        priceDetail.style.top = '0';
        priceDetail.style.left = '0';
        priceDetail.style.width = '100%';
        priceDetail.style.height = '100%';
        priceDetail.style.overflowY = 'auto';
      } else {
        // Tablet/desktop: show popup below the button
        const rect = btn.getBoundingClientRect();
        const scrollTop = window.scrollY || document.documentElement.scrollTop;

        priceDetail.style.position = 'absolute';
        priceDetail.style.top = `${rect.bottom + scrollTop}px`;
        priceDetail.style.left = `${rect.left}px`;
        priceDetail.style.width = `${rect.width}px`;
        priceDetail.style.height = 'auto';
        priceDetail.style.overflowY = 'visible';

        header.classList.remove('hide');
        main.classList.remove('hide');
        footer.classList.remove('hide');
      }
    });
  });

  // Close popup
  btnClose.addEventListener('click', () => {
    priceDetail.style.display = 'none';
    priceDetail.classList.remove('show');

    if (isMobile()) {
      header.classList.remove('hide');
      main.classList.remove('hide');
      footer.classList.remove('hide');
    }
  });
});
