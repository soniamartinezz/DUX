document.addEventListener('DOMContentLoaded', () => {
  // Carousel: select track, images, buttons, dots, and keep currentIndex
  const track = document.querySelector('.carousel__track');
  const images = Array.from(track.children);
  const nextBtn = document.querySelector('.carousel__btn--next');
  const prevBtn = document.querySelector('.carousel__btn--prev');
  const dots = Array.from(document.querySelectorAll('.carousel__dot'));
  let currentIndex = 0;

  // updateCarousel: move the carousel and mark the active dot
  function updateCarousel(index) {
    const offset = -index * 100;
    track.style.transform = `translateX(${offset}%)`;

    // update active dots
    dots.forEach(dot => dot.classList.remove('carousel__dot--active'));
    dots[index].classList.add('carousel__dot--active');
  }

  // nextBtn: go to the next slide
  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % images.length;
    updateCarousel(currentIndex);
  });

  // prevBtn: go to the previous slide
  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateCarousel(currentIndex);
  });

  // dots: jump to the corresponding slide when clicked
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      currentIndex = parseInt(dot.dataset.slide);
      updateCarousel(currentIndex);
    });
  });
});
