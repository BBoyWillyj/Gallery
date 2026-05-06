(function() {
    // THEME TOGGLE Logic with localstorage persistence + smooth transition
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const rootElement = document.body;
    
    // Helper: set theme and store preference
    function setTheme(theme) {
      if (theme === 'dark') {
        rootElement.classList.add('dark');
        localStorage.setItem('productGalleryTheme', 'dark');
      } else {
        rootElement.classList.remove('dark');
        localStorage.setItem('productGalleryTheme', 'light');
      }
    }
    
    // Toggle function
    function toggleTheme() {
      if (rootElement.classList.contains('dark')) {
        setTheme('light');
      } else {
        setTheme('dark');
      }
    }
    
    // Load saved theme or system preference
    function loadThemePreference() {
      const savedTheme = localStorage.getItem('productGalleryTheme');
      if (savedTheme === 'dark') {
        setTheme('dark');
      } else if (savedTheme === 'light') {
        setTheme('light');
      } else {
        // check system preference if no saved setting
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
          setTheme('dark');
        } else {
          setTheme('light');
        }
      }
    }
    
    // Attach event listener
    themeToggleBtn.addEventListener('click', toggleTheme);
    
    // set initial theme based on storage / system
    loadThemePreference();
    
    // Optional: notice any hover/focus interactions alreay handled in CSS
    // small additional: make "shop-link" buttons accessible (just alert for demo, but keeps integrity)
    const actionButtons = document.querySelectorAll('.shop-link');
    actionButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const productCard = btn.closest('.product-card');
        let productName = '';
        if (productCard) {
          const titleEl = productCard.querySelector('.product-title');
          if (titleEl) productName = titleEl.innerText;
        }
        // gentle demo feedback (showing interactive but non-intrusive)
        // could expand but maintains ux of a gallery prototype.
        alert(`✨ "${productName}" — exquisite choice. Explore more in our full collection.`);
      });
    });
    
    // Additionally, we can add a subtle listener to re-trigger fade-in if any dynamic load? 
    // Not needed, fade in already running on load. Ensure images load gracefully.
    // Also provide small effect: on window load we could add class for any extra animations
    window.addEventListener('load', () => {
      // ensures any postponed fade-in (already triggered by CSS)
      // optional: smooth "loaded" state — all good
      document.querySelectorAll('.product-card').forEach(card => {
        card.style.animationPlayState = 'running';
      });
    });
})();
