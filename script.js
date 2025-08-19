 // Like button functionality
 document.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      this.classList.toggle('liked');
    });
  });

  // Follow button functionality
  document.querySelectorAll('.follow-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      if (this.classList.contains('following')) {
        this.classList.remove('following');
        this.textContent = 'Follow';
      } else {
        this.classList.add('following');
        this.textContent = 'Following';
      }
    });
  });

  // Post slider functionality
  const sliders = document.querySelectorAll('.post-slider');
  
  sliders.forEach(slider => {
    const slides = slider.querySelector('.slides');
    const slideImages = slider.querySelectorAll('.slide');
    const prevBtn = slider.querySelector('.left');
    const nextBtn = slider.querySelector('.right');
    const indicators = slider.querySelectorAll('.indicator');
    
    let currentIndex = 0;
    const slideCount = slideImages.length;
    
    function updateSlider() {
      slides.style.transform = `translateX(-${currentIndex * 100}%)`;
      
      indicators.forEach((indicator, index) => {
        if (index === currentIndex) {
          indicator.classList.add('active');
        } else {
          indicator.classList.remove('active');
        }
      });
    }
    
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % slideCount;
      updateSlider();
    });
    
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + slideCount) % slideCount;
      updateSlider();
    });
    
    indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', () => {
        currentIndex = index;
        updateSlider();
      });
    });
  });

  // Story scroll functionality
  const storiesContainer = document.querySelector('.stories');
  const scrollLeftBtn = document.querySelector('.story-scroll-btn.left');
  const scrollRightBtn = document.querySelector('.story-scroll-btn.right');

  scrollLeftBtn.addEventListener('click', () => {
    storiesContainer.scrollBy({ left: -200, behavior: 'smooth' });
  });

  scrollRightBtn.addEventListener('click', () => {
    storiesContainer.scrollBy({ left: 200, behavior: 'smooth' });
  });

  // Hide/show scroll buttons based on scroll position
  storiesContainer.addEventListener('scroll', () => {
    const scrollLeft = storiesContainer.scrollLeft;
    const scrollWidth = storiesContainer.scrollWidth;
    const clientWidth = storiesContainer.clientWidth;

    scrollLeftBtn.style.display = scrollLeft > 0 ? 'flex' : 'none';
    scrollRightBtn.style.display = scrollLeft < scrollWidth - clientWidth - 1 ? 'flex' : 'none';
  });

  // Initial state
  scrollLeftBtn.style.display = 'none';

  // More menu functionality
  const moreMenu = document.querySelector('.more-menu');
  moreMenu.addEventListener('click', function(e) {
    e.stopPropagation();
    const dropdown = this.querySelector('.dropdown');
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', function() {
    const dropdown = document.querySelector('.dropdown');
    if (dropdown) {
      dropdown.style.display = 'none';
    }
  });