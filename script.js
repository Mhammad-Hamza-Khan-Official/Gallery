

      const track = document.getElementById('track');
      const slides = document.querySelectorAll('.slide');
      const prevBtn = document.getElementById('prev');
      const nextBtn = document.getElementById('next');
      const dotsContainer = document.getElementById('dots');
      const slider = document.getElementById('slider');

      let currentIndex = 0;
      const totalSlides = slides.length;
      let autoSlideInterval;

      // Preload images
      slides.forEach(slide => {
        const img = slide.querySelector('img');
        if (img) {
          const preloadImg = new Image();
          preloadImg.src = img.src;
        }
      });

      // Create dots
      slides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = 'dot' + (index === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
      });

      const dots = dotsContainer.querySelectorAll('.dot');

      function updateDots() {
        dots.forEach((dot, index) => {
          dot.classList.toggle('active', index === currentIndex);
        });
      }

      function goToSlide(index) {
        currentIndex = index;
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        updateDots();
      }

      function nextSlide() {
        currentIndex = (currentIndex + 1) % totalSlides;
        goToSlide(currentIndex);
      }

      function prevSlide() {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        goToSlide(currentIndex);
      }

      function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 3000);
      }

      function stopAutoSlide() {
        clearInterval(autoSlideInterval);
      }

      nextBtn.addEventListener('click', () => {
        stopAutoSlide();
        nextSlide();
        startAutoSlide();
      });

      prevBtn.addEventListener('click', () => {
        stopAutoSlide();
        prevSlide();
        startAutoSlide();
      });

      slider.addEventListener('mouseenter', stopAutoSlide);
      slider.addEventListener('mouseleave', startAutoSlide);

      // Touch/swipe support
      let touchStartX = 0;
      let touchEndX = 0;

      slider.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoSlide();
      }, { passive: true });

      slider.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
          diff > 0 ? nextSlide() : prevSlide();
        }
        startAutoSlide();
      }, { passive: true });

      // Keyboard navigation
      document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
          stopAutoSlide();
          prevSlide();
          startAutoSlide();
        } else if (e.key === 'ArrowRight') {
          stopAutoSlide();
          nextSlide();
          startAutoSlide();
        }
      });

      startAutoSlide();
