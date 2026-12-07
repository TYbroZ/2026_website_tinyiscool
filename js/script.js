document.addEventListener('DOMContentLoaded', function() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (navbar && hamburger && navLinks) {
    // 1. Clicking the hamburger stretches the navbar back to full menu (desktop) or opens drawer (mobile)
    hamburger.addEventListener('click', function(e) {
      e.stopPropagation();
      if (window.innerWidth > 600) {
        navbar.classList.toggle('expanded');
      } else {
        navLinks.classList.toggle('active');
      }
    });

    // 2. Scrolling down collapses the navbar and resets any manual expansion
    //window.addEventListener('scroll', function() {
     // if (window.scrollY > 80) {
       // navbar.classList.add('scrolled');
       // navbar.classList.remove('expanded'); // Re-collapses when user resumes scrolling
     // } else {
      //  navbar.classList.remove('scrolled', 'expanded');
     // }

      if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
      }
    }, { passive: true });

    

    // 4. Clicking outside re-collapses it
    document.addEventListener('click', function(e) {
      if (!navbar.contains(e.target)) {
        navbar.classList.remove('expanded');
        navLinks.classList.remove('active');
      }
    });
  }
});


    // Automatic Slow Right-to-Left Glide (Triggered on Viewport Entry) + Click-and-Drag
  const slider = document.querySelector('.gallery-track');

  if (slider) {
    let isDown = false;
    let isHovered = false;
    let isInView = false; // Tracks whether the gallery is visible in the viewport
    let startX;
    let scrollLeft;
    let exactScroll = 0;
    const speed = 0.5; // Pixels per frame (0.3 = extra slow, 0.5 = gentle glide)

    // Watch for when the gallery enters the bottom of the screen
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        isInView = entry.isIntersecting;
      });
    }, {
      threshold: 0.1 // Triggers as soon as 10% of the gallery enters the bottom of the viewport
    });

    observer.observe(slider);

    // Continuous smooth animation loop
    function autoGlide() {
      // Only glide on desktop (> 600px) when visible in viewport and not hovered/dragged
      if (window.innerWidth > 600 && isInView && !isDown && !isHovered) {
        exactScroll += speed;
        slider.scrollLeft = exactScroll;

        // Smoothly reset back to the 1/4 start position at the end
        if (slider.scrollLeft >= slider.scrollWidth - slider.clientWidth - 1) {
          exactScroll = 0;
          slider.scrollLeft = 0;
        }
      } else {
        // Keep exactScroll synced with manual drag or trackpad scrolling
        exactScroll = slider.scrollLeft;
      }
      requestAnimationFrame(autoGlide);
    }

    requestAnimationFrame(autoGlide);

    // Pause automatic movement when hovering
    slider.addEventListener('mouseenter', () => { isHovered = true; });
    slider.addEventListener('mouseleave', () => {
      isHovered = false;
      isDown = false;
    });

    // Click-and-drag support
    slider.addEventListener('mousedown', (e) => {
      if (window.innerWidth <= 600) return;
      isDown = true;
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener('mouseup', () => { isDown = false; });

    slider.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 1.5;
      slider.scrollLeft = scrollLeft - walk;
      exactScroll = slider.scrollLeft;
    });
  }



    // Prevent dragging any image on the page
  document.addEventListener('dragstart', function(e) {
    if (e.target.tagName === 'IMG') {
      e.preventDefault();
    }
  });







 