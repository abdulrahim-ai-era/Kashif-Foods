/* ==========================================================================
   KASHIF FOODS 2.0 - PREMIUM VANILLA JAVASCRIPT INTERACTIONS
   Author: Creative Director, Motion Designer, JavaScript Expert
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // 1. DATA MODELS & STATE MANAGEMENT
  // ==========================================================================

  // Premium Delicacies Array
  const products = [
    {
      id: 'zinger-burger',
      name: 'Zinger Burger',
      price: 650,
      categories: ['burgers', 'deals'],
      image: 'images/hero/burger.png.png',
      rating: '4.9',
      description: 'Crispy chicken fillet, fresh lettuce, and mayo sauce on a toasted sesame bun.',
      ingredients: ['🍞 Sesame Bun', '🍗 Crispy Chicken', '🧀 Cheddar Cheese', '🥬 Lettuce', '🥣 Mayo Sauce']
    },
    {
      id: 'chicken-burger',
      name: 'Chicken Burger',
      price: 600,
      categories: ['burgers'],
      image: 'images/burgers/burger1.png',
      rating: '4.8',
      description: 'Juicy grilled chicken patty, cheddar cheese, crisp lettuce, tomato, and secret sauce.',
      ingredients: ['🍞 Sesame Bun', '🥩 Grilled Chicken', '🧀 Cheddar Cheese', '🥬 Lettuce', '🥣 Secret Sauce']
    },
    {
      id: 'beef-burger',
      name: 'Beef Burger',
      price: 650,
      categories: ['burgers'],
      image: 'images/burgers/burger1.png',
      rating: '4.7',
      description: 'Premium double beef patty, melted cheddar, pickles, onions, and classic burger sauce.',
      ingredients: ['🍞 Brioche Bun', '🥩 Double Beef Patty', '🧀 Cheddar Cheese', '🥒 Pickles', '🧅 Onions']
    },
    {
      id: 'pizza-fries',
      name: 'Pizza Fries',
      price: 650,
      categories: ['fries'],
      image: 'images/fries/fries.png',
      rating: '4.9',
      description: 'Golden French fries loaded with pizza sauce, mozzarella cheese, pepperoni, and olives.',
      ingredients: ['🍟 Premium Fries', '🍕 Pizza Sauce', '🧀 Mozzarella', '🥩 Pepperoni', '🫒 Black Olives']
    },
    {
      id: 'singaporean-rice',
      name: 'Singaporean Rice',
      price: 850,
      categories: ['rice', 'deals'],
      image: 'images/rice/rice.png',
      rating: '4.8',
      description: 'Layers of flavored rice, stir-fried noodles, vegetables, chicken, and creamy signature sauce.',
      ingredients: ['🍚 Basmati Rice', '🍝 Stir-fry Noodles', '🍗 Stir-fry Chicken', '🥬 Fresh Veggies', '🥣 Garlic Mayo']
    },
    {
      id: 'thrill-zinger-burger',
      name: 'Thrill Zinger',
      price: 700,
      categories: ['burgers'],
      image: 'images/hero/burger.png.png',
      rating: '5.0',
      description: 'Extra large crispy chicken fillet, double cheese, jalapeños, and spicy mayo.',
      ingredients: ['🍞 Sesame Bun', '🍗 XL Crispy Chicken', '🧀 Double Cheese', '🌶️ Spicy Jalapeños', '🔥 Hot Mayo']
    },
    {
      id: 'classic-wrap',
      name: 'Classic Wrap',
      price: 550,
      categories: ['wraps'],
      image: 'images/wraps/wrap.png',
      rating: '4.6',
      description: 'Toasted tortilla loaded with crispy chicken strips, fresh lettuce, and garlic mayo.',
      ingredients: ['🫓 Soft Tortilla', '🍗 Crispy Chicken Strips', '🥬 Fresh Lettuce', '🍅 Diced Tomatoes', '🥣 Garlic Mayo']
    },
    {
      id: 'cold-drink',
      name: 'Cold Drink',
      price: 150,
      categories: ['drinks'],
      image: 'images/drinks/drink.png',
      rating: '4.5',
      description: 'Chilled carbonated soft drink served with ice (Pepsi, Coke, or Sprite).',
      ingredients: ['🥤 Chilled Soft Drink', '🧊 Cracked Ice', '🍋 Fresh Lemon Wedge']
    }
  ];

  // Application State
  let cart = JSON.parse(localStorage.getItem('kashif_cart')) || [];
  let wishlist = JSON.parse(localStorage.getItem('kashif_wishlist')) || [];
  let viewerState = {
    productId: '',
    quantity: 1,
    extraCheese: false,
    extraJalapenos: false,
    currentAngle: 0,
    zoomLevel: 1
  };


  // ==========================================================================
  // 2. LOADING SCREEN & INTRO EFFECT
  // ==========================================================================
  
  const loadingScreen = document.getElementById('loading-screen');
  const loaderProgress = document.getElementById('loader-progress');
  const loaderPercentage = document.getElementById('loader-percentage');

  let progress = 0;
  const simulatedLoading = setInterval(() => {
    progress += Math.floor(Math.random() * 15) + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(simulatedLoading);
      setTimeout(() => {
        loadingScreen.classList.add('fade-out');
        initializeEntranceAnimations();
      }, 300);
    }
    loaderProgress.style.width = `${progress}%`;
    loaderPercentage.textContent = `${progress}%`;
  }, 80);

  // Entrance animations for scroll reveal elements
  function initializeEntranceAnimations() {
    const reveals = document.querySelectorAll('.scroll-reveal');
    // Reveal top elements immediately
    reveals.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('revealed');
      }
    });
  }


  // ==========================================================================
  // 3. CUSTOM CURSOR physics (DESKTOP ONLY)
  // ==========================================================================

  const cursor = document.getElementById('custom-cursor');
  const cursorGlow = document.getElementById('custom-cursor-glow');
  let cursorX = 0, cursorY = 0;
  let glowX = 0, glowY = 0;
  let isDesktop = window.matchMedia('(min-width: 992px)').matches;

  if (isDesktop) {
    document.addEventListener('mousemove', (e) => {
      cursorX = e.clientX;
      cursorY = e.clientY;
      cursor.style.left = `${cursorX}px`;
      cursor.style.top = `${cursorY}px`;
    });

    // Lagging spring physics loop for the glow ring
    function updateCursorGlow() {
      const dx = cursorX - glowX;
      const dy = cursorY - glowY;
      glowX += dx * 0.15;
      glowY += dy * 0.15;
      cursorGlow.style.left = `${glowX}px`;
      cursorGlow.style.top = `${glowY}px`;
      requestAnimationFrame(updateCursorGlow);
    }
    requestAnimationFrame(updateCursorGlow);

    // Apply scaling hover states over interactive elements
    const hoverables = 'a, button, .food-card, .category-slide-card, .thumb-card, .switch, input, textarea';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverables)) {
        document.body.classList.add('cursor-hover');
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverables)) {
        document.body.classList.remove('cursor-hover');
      }
    });
  } else {
    // Hide cursor elements on touch devices
    cursor.style.display = 'none';
    cursorGlow.style.display = 'none';
  }


  // ==========================================================================
  // 4. SCROLL EFFECTS & NAVBAR TRANSITIONS
  // ==========================================================================

  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scroll-progress');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolledVal = (scrollTop / docHeight) * 100;
    
    // Page progress indicator
    scrollProgress.style.width = `${scrolledVal}%`;

    // Sticky Navbar blur background change
    if (scrollTop > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll Spy: Activate current link based on scrolled section bounds
    sections.forEach(sec => {
      const secTop = sec.offsetTop - 120;
      const secHeight = sec.offsetHeight;
      const id = sec.getAttribute('id');
      
      if (scrollTop >= secTop && scrollTop < secTop + secHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('data-scroll') === id || (id === 'home-hero' && link.getAttribute('data-scroll') === 'home')) {
            link.classList.add('active');
          }
        });
      }
    });

    // Lazy load scroll reveal elements on scroll
    const reveals = document.querySelectorAll('.scroll-reveal:not(.revealed)');
    reveals.forEach(el => {
      const rect = el.getBoundingClientRect();
      const offset = 80;
      if (rect.top <= window.innerHeight - offset) {
        el.classList.add('revealed');
      }
    });

    // Check count-up stats triggers
    triggerStatsCountUp();
  });


  // ==========================================================================
  // 5. 3D TILT EFFECT & PARALLAX ON CARDS
  // ==========================================================================

  // Apply mouse hover 3D Tilt calculations
  const tiltCards = document.querySelectorAll('#hero-preview-tilt-card, .food-card, .deal-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Calculate normalized hover coordinates from -0.5 to 0.5
      const xc = ((x / rect.width) - 0.5) * 15; // Max 15 degree rotation X
      const yc = (((y / rect.height) - 0.5) * -15); // Max 15 degree rotation Y

      // Inject hover position CSS variables for glow coordinates
      card.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
      card.style.setProperty('--my', `${(y / rect.height) * 100}%`);

      // CSS transform properties
      card.style.transform = `perspective(1000px) rotateX(${yc}deg) rotateY(${xc}deg) translateY(-8px)`;
    });

    card.style.transition = 'transform 0.1s ease-out, border-color 0.4s, box-shadow 0.4s';

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
    });
  });


  // ==========================================================================
  // 6. HERO SLIDER & FLOATING INTERACTION
  // ==========================================================================

  const sliderDots = document.querySelectorAll('.slider-indicators .dot');
  const heroBurger = document.getElementById('hero-burger-img');

  // Slider angles/images mock swapping
  const heroMockImages = [
    'images/hero/burger.png.png',
    'images/burgers/burger1.png',
    'images/hero/burger.png.png',
    'images/burgers/burger1.png'
  ];

  sliderDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const index = parseInt(dot.getAttribute('data-index'));
      
      // Active state swap
      sliderDots.forEach(d => d.classList.remove('active'));
      dot.classList.add('active');

      // Spin & swap image visual
      heroBurger.style.transform = 'scale(0.3) rotate(180deg)';
      heroBurger.style.opacity = '0';
      
      setTimeout(() => {
        heroBurger.src = heroMockImages[index];
        heroBurger.style.transform = 'scale(1) rotate(0deg)';
        heroBurger.style.opacity = '1';
        showToast('Showcasing premium selection combo variant', '🍔');
      }, 400);
    });
  });


  // ==========================================================================
  // 7. MENU FILTERING SYSTEM
  // ==========================================================================

  const filterBtns = document.querySelectorAll('.filter-btn');
  const categoryCards = document.querySelectorAll('.category-slide-card');
  const foodCards = document.querySelectorAll('.food-card');

  // Handle filter action
  function applyMenuFilter(category) {
    // Sync category slide cards and filter pills active states
    filterBtns.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-filter') === category);
    });
    
    categoryCards.forEach(card => {
      card.classList.toggle('active', card.getAttribute('data-category') === category);
    });

    // Hide/show cards with animate effect
    foodCards.forEach(card => {
      const cardCategories = card.getAttribute('data-category').split(' ');
      if (category === 'all' || cardCategories.includes(category)) {
        card.style.display = 'flex';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 50);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.85)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 300);
      }
    });
  }

  // Bind category button clicks
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      applyMenuFilter(filter);
    });
  });

  categoryCards.forEach(card => {
    card.addEventListener('click', () => {
      const filter = card.getAttribute('data-category');
      applyMenuFilter(filter);
    });
  });


  // ==========================================================================
  // 8. WISHLIST SYSTEM
  // ==========================================================================

  const wishlistButtons = document.querySelectorAll('.wishlist-btn');

  // Initialize wishlist active states on load
  wishlistButtons.forEach(btn => {
    const cardId = btn.closest('.food-card').getAttribute('data-id');
    if (wishlist.includes(cardId)) {
      btn.classList.add('active');
    }
  });

  // Toggle wishlist state
  wishlistButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation(); // Avoid opening interactive viewer modal
      const cardId = btn.closest('.food-card').getAttribute('data-id');
      const item = products.find(p => p.id === cardId);
      
      const index = wishlist.indexOf(cardId);
      if (index === -1) {
        wishlist.push(cardId);
        btn.classList.add('active');
        showToast(`${item.name} added to wishlist`, '❤️');
      } else {
        wishlist.splice(index, 1);
        btn.classList.remove('active');
        showToast(`${item.name} removed from wishlist`, '💔');
      }
      
      localStorage.setItem('kashif_wishlist', JSON.stringify(wishlist));
    });
  });


  // ==========================================================================
  // 9. 360° PRODUCT VIEWER INTERACTIVE MODAL
  // ==========================================================================

  const viewerModal = document.getElementById('viewer-modal');
  const viewerClose = document.getElementById('viewer-close');
  const canvasDragArea = document.getElementById('canvas-drag-area');
  const viewerMainImg = document.getElementById('viewer-main-img');
  
  // Customization elements inside viewer
  const viewerProductTitle = document.getElementById('viewer-product-title');
  const viewerProductPrice = document.getElementById('viewer-product-price');
  const viewerTotalPrice = document.getElementById('viewer-total-price');
  const viewerIngredientsGrid = document.querySelector('.ingredients-list-grid');
  
  // Controls
  const qtyValElement = document.getElementById('viewer-qty-val');
  const qtyMinusBtn = document.getElementById('viewer-qty-minus');
  const qtyPlusBtn = document.getElementById('viewer-qty-plus');
  const extraCheeseCheckbox = document.getElementById('opt-cheese');
  const extraJalapenosCheckbox = document.getElementById('opt-jalapenos');
  const viewerAddToCartBtn = document.getElementById('viewer-add-to-cart');
  
  // View controls
  const zoomInBtn = document.getElementById('viewer-zoom-in');
  const zoomOutBtn = document.getElementById('viewer-zoom-out');
  const maxBtn = document.getElementById('viewer-maximize');

  // Multi-angle rotation images for simulator
  const angleImages = {
    'zinger-burger': {
      0: 'images/hero/burger.png.png',
      90: 'images/burgers/burger1.png',
      180: 'images/hero/burger.png.png',
      270: 'images/burgers/burger1.png'
    },
    'chicken-burger': {
      0: 'images/burgers/burger1.png',
      90: 'images/hero/burger.png.png',
      180: 'images/burgers/burger1.png',
      270: 'images/hero/burger.png.png'
    },
    'beef-burger': {
      0: 'images/burgers/burger1.png',
      90: 'images/hero/burger.png.png',
      180: 'images/burgers/burger1.png',
      270: 'images/hero/burger.png.png'
    },
    'pizza-fries': {
      0: 'images/fries/fries.png',
      90: 'images/fries/fries.png',
      180: 'images/fries/fries.png',
      270: 'images/fries/fries.png'
    },
    'singaporean-rice': {
      0: 'images/rice/rice.png',
      90: 'images/rice/rice.png',
      180: 'images/rice/rice.png',
      270: 'images/rice/rice.png'
    },
    'thrill-zinger-burger': {
      0: 'images/hero/burger.png.png',
      90: 'images/burgers/burger1.png',
      180: 'images/hero/burger.png.png',
      270: 'images/burgers/burger1.png'
    },
    'classic-wrap': {
      0: 'images/wraps/wrap.png',
      90: 'images/wraps/wrap.png',
      180: 'images/wraps/wrap.png',
      270: 'images/wraps/wrap.png'
    },
    'cold-drink': {
      0: 'images/drinks/drink.png',
      90: 'images/drinks/drink.png',
      180: 'images/drinks/drink.png',
      270: 'images/drinks/drink.png'
    }
  };

  // Open viewer modal on food-card click
  foodCards.forEach(card => {
    card.addEventListener('click', () => {
      const productId = card.getAttribute('data-id');
      openViewerModal(productId);
    });
  });

  // Open viewer function
  function openViewerModal(productId) {
    const item = products.find(p => p.id === productId);
    if (!item) return;

    // Reset viewer state
    viewerState.productId = productId;
    viewerState.quantity = 1;
    viewerState.extraCheese = false;
    viewerState.extraJalapenos = false;
    viewerState.currentAngle = 0;
    viewerState.zoomLevel = 1;

    // Set layout elements
    viewerProductTitle.textContent = item.name;
    viewerProductPrice.textContent = `Rs. ${item.price}`;
    viewerMainImg.src = item.image;
    viewerMainImg.style.transform = `scale(1) rotate(0deg)`;

    // Checkbox resets
    extraCheeseCheckbox.checked = false;
    extraJalapenosCheckbox.checked = false;

    // Ingredients load
    viewerIngredientsGrid.innerHTML = '';
    item.ingredients.forEach(ing => {
      const name = ing.substring(2);
      const icon = ing.substring(0, 2);
      const pill = document.createElement('div');
      pill.className = 'ingredient-pill';
      pill.innerHTML = `<span class="ing-icon">${icon}</span><span class="ing-name">${name}</span>`;
      viewerIngredientsGrid.appendChild(pill);
    });

    // Update quantities and price indicators
    updateViewerTotals();

    // Setup thumbnails active classes
    const thumbCards = document.querySelectorAll('.thumb-card');
    thumbCards.forEach((thumb, idx) => {
      const img = thumb.querySelector('img');
      const angle = parseInt(thumb.getAttribute('data-angle'));
      img.src = angleImages[productId] ? angleImages[productId][angle] : item.image;
      thumb.classList.toggle('active', idx === 0);
    });

    // Open modal backdrop
    viewerModal.classList.add('open');
    document.body.style.overflow = 'hidden'; // Stop background scroll
  }

  // Recalculate price in viewer
  function updateViewerTotals() {
    const item = products.find(p => p.id === viewerState.productId);
    if (!item) return;

    let base = item.price;
    if (viewerState.extraCheese) base += 50;
    if (viewerState.extraJalapenos) base += 30;

    const total = base * viewerState.quantity;
    
    qtyValElement.textContent = viewerState.quantity;
    viewerTotalPrice.textContent = `Rs. ${total.toLocaleString()}`;
  }

  // Adjust quantities triggers
  qtyPlusBtn.addEventListener('click', () => {
    viewerState.quantity++;
    updateViewerTotals();
  });

  qtyMinusBtn.addEventListener('click', () => {
    if (viewerState.quantity > 1) {
      viewerState.quantity--;
      updateViewerTotals();
    }
  });

  extraCheeseCheckbox.addEventListener('change', (e) => {
    viewerState.extraCheese = e.target.checked;
    updateViewerTotals();
  });

  extraJalapenosCheckbox.addEventListener('change', (e) => {
    viewerState.extraJalapenos = e.target.checked;
    updateViewerTotals();
  });

  // Modal Close Action
  viewerClose.addEventListener('click', () => {
    viewerModal.classList.remove('open');
    document.body.style.overflow = '';
  });

  // Modal Close on overlay click
  viewerModal.addEventListener('click', (e) => {
    if (e.target === viewerModal) {
      viewerModal.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // Interactive Drag-to-Rotate calculations
  let isDragging = false;
  let startX = 0;
  let currentRotationAngle = 0;

  canvasDragArea.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startX;
    
    // Rotate model slightly on drag
    const sensitivity = 0.5;
    currentRotationAngle += deltaX * sensitivity;
    
    // Normalize rotation bounds for layout
    let angleNormalized = Math.round(currentRotationAngle) % 360;
    if (angleNormalized < 0) angleNormalized += 360;

    // Swap model image relative to current angle threshold (0, 90, 180, 270)
    let closestStep = 0;
    if (angleNormalized >= 45 && angleNormalized < 135) closestStep = 90;
    else if (angleNormalized >= 135 && angleNormalized < 225) closestStep = 180;
    else if (angleNormalized >= 225 && angleNormalized < 315) closestStep = 270;

    const angleConfig = angleImages[viewerState.productId];
    if (angleConfig) {
      viewerMainImg.src = angleConfig[closestStep];
    }

    // Apply rotation transforms
    viewerMainImg.style.transform = `scale(${viewerState.zoomLevel}) rotateY(${currentRotationAngle}deg)`;
    startX = e.clientX;

    // Highlight thumbnail based on close match
    const thumbCards = document.querySelectorAll('.thumb-card');
    thumbCards.forEach(thumb => {
      const thumbAngle = parseInt(thumb.getAttribute('data-angle'));
      thumb.classList.toggle('active', thumbAngle === closestStep);
    });
  });

  document.addEventListener('mouseup', () => {
    isDragging = false;
  });

  // Support Touch Events for Drag-to-Rotate on Mobile
  canvasDragArea.addEventListener('touchstart', (e) => {
    isDragging = true;
    startX = e.touches[0].clientX;
  });

  canvasDragArea.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const deltaX = e.touches[0].clientX - startX;
    const sensitivity = 0.6;
    currentRotationAngle += deltaX * sensitivity;
    
    let angleNormalized = Math.round(currentRotationAngle) % 360;
    if (angleNormalized < 0) angleNormalized += 360;

    let closestStep = 0;
    if (angleNormalized >= 45 && angleNormalized < 135) closestStep = 90;
    else if (angleNormalized >= 135 && angleNormalized < 225) closestStep = 180;
    else if (angleNormalized >= 225 && angleNormalized < 315) closestStep = 270;

    const angleConfig = angleImages[viewerState.productId];
    if (angleConfig) {
      viewerMainImg.src = angleConfig[closestStep];
    }

    viewerMainImg.style.transform = `scale(${viewerState.zoomLevel}) rotateY(${currentRotationAngle}deg)`;
    startX = e.touches[0].clientX;
  });

  canvasDragArea.addEventListener('touchend', () => {
    isDragging = false;
  });

  // Handle Thumbnail clicks
  const thumbCards = document.querySelectorAll('.thumb-card');
  thumbCards.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbCards.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      
      const angle = parseInt(thumb.getAttribute('data-angle'));
      viewerState.currentAngle = angle;
      currentRotationAngle = angle;

      const angleConfig = angleImages[viewerState.productId];
      if (angleConfig) {
        viewerMainImg.src = angleConfig[angle];
        viewerMainImg.style.transform = `scale(${viewerState.zoomLevel}) rotateY(${angle}deg)`;
      }
    });
  });

  // Viewer Zoom Controls
  zoomInBtn.addEventListener('click', () => {
    if (viewerState.zoomLevel < 1.4) {
      viewerState.zoomLevel += 0.1;
      viewerMainImg.style.transform = `scale(${viewerState.zoomLevel}) rotateY(${currentRotationAngle}deg)`;
    }
  });

  zoomOutBtn.addEventListener('click', () => {
    if (viewerState.zoomLevel > 0.8) {
      viewerState.zoomLevel -= 0.1;
      viewerMainImg.style.transform = `scale(${viewerState.zoomLevel}) rotateY(${currentRotationAngle}deg)`;
    }
  });

  maxBtn.addEventListener('click', () => {
    viewerState.zoomLevel = 1;
    currentRotationAngle = 0;
    viewerMainImg.style.transform = `scale(1) rotateY(0deg)`;
  });


  // ==========================================================================
  // 10. SHOPPING CART FUNCTIONALITY
  // ==========================================================================

  const cartTrigger = document.getElementById('cart-trigger');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const cartEmptyState = document.getElementById('cart-empty-state');
  const cartItemsList = document.getElementById('cart-items-list');
  const cartSubtotal = document.getElementById('cart-subtotal');
  const cartGrandtotal = document.getElementById('cart-grandtotal');
  const cartCountBadge = document.getElementById('cart-count-badge');
  const cartBtnSubtotal = document.getElementById('cart-btn-subtotal');
  const checkoutActionBtn = document.getElementById('checkout-action-btn');

  // Toggle Cart Drawer
  cartTrigger.addEventListener('click', () => {
    cartDrawer.classList.add('open');
  });

  cartCloseBtn.addEventListener('click', () => {
    cartDrawer.classList.remove('open');
  });

  cartDrawer.addEventListener('click', (e) => {
    if (e.target === cartDrawer) {
      cartDrawer.classList.remove('open');
    }
  });

  // Quick Add Button clicks from Menu list directly
  const quickAddButtons = document.querySelectorAll('.add-to-cart-btn-circle');
  quickAddButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation(); // Avoid opening viewer modal
      const productId = btn.closest('.food-card').getAttribute('data-id');
      const item = products.find(p => p.id === productId);
      
      addToCart(item, 1, { extraCheese: false, extraJalapenos: false });
    });
  });

  // Combo adds
  const comboAddBtns = document.querySelectorAll('.btn-deal-add');
  comboAddBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const name = btn.getAttribute('data-name');
      const price = parseInt(btn.getAttribute('data-price'));
      
      const item = {
        id: id,
        name: name,
        price: price,
        image: id === 'double-zinger-combo' ? 'images/hero/burger.png.png' : 'images/burgers/burger1.png'
      };

      addToCart(item, 1, { extraCheese: false, extraJalapenos: false });
    });
  });

  // Modal Add to Cart Action click handler
  viewerAddToCartBtn.addEventListener('click', () => {
    const item = products.find(p => p.id === viewerState.productId);
    if (!item) return;

    addToCart(item, viewerState.quantity, {
      extraCheese: viewerState.extraCheese,
      extraJalapenos: viewerState.extraJalapenos
    });
    
    // Close modal
    viewerModal.classList.remove('open');
    document.body.style.overflow = '';
  });

  // Add Item to cart function
  function addToCart(product, quantity, options) {
    // Generate a unique card identifier based on customized features
    const optionKey = `${product.id}-${options.extraCheese ? 'cheese' : 'no'}-${options.extraJalapenos ? 'jalapeno' : 'no'}`;
    
    // Calculate final unit price including additions
    let unitPrice = product.price;
    const addOns = [];
    if (options.extraCheese) {
      unitPrice += 50;
      addOns.push('Extra Cheese');
    }
    if (options.extraJalapenos) {
      unitPrice += 30;
      addOns.push('Jalapenos');
    }

    const existingIndex = cart.findIndex(item => item.optionKey === optionKey);
    if (existingIndex > -1) {
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        optionKey: optionKey,
        name: product.name,
        basePrice: product.price,
        unitPrice: unitPrice,
        quantity: quantity,
        image: product.image,
        addOns: addOns
      });
    }

    // Save to state
    updateCartUI();
    showToast(`${product.name} added to Shopping Bag`, '🛍️');
    
    // Open drawer automatically
    setTimeout(() => {
      cartDrawer.classList.add('open');
    }, 200);
  }

  // Update Cart interface
  function updateCartUI() {
    // Write state back to storage
    localStorage.setItem('kashif_cart', JSON.stringify(cart));

    // Render items list
    if (cart.length === 0) {
      cartEmptyState.style.display = 'flex';
      cartItemsList.style.display = 'none';
      checkoutActionBtn.disabled = true;
    } else {
      cartEmptyState.style.display = 'none';
      cartItemsList.style.display = 'flex';
      checkoutActionBtn.disabled = false;
      
      cartItemsList.innerHTML = '';
      cart.forEach(item => {
        const itemCard = document.createElement('div');
        itemCard.className = 'cart-item';
        
        const addOnsStr = item.addOns.length > 0 ? `<span style="font-size:0.7rem; color:var(--primary); display:block; margin-top:2px;">+ ${item.addOns.join(', ')}</span>` : '';
        
        itemCard.innerHTML = `
          <div class="cart-item-img-wrap">
            <img src="${item.image}" alt="${item.name}">
          </div>
          <div class="cart-item-details">
            <h4>${item.name}</h4>
            <span class="cart-item-price">Rs. ${item.unitPrice}</span>
            ${addOnsStr}
            <div class="cart-item-controls">
              <div class="cart-item-qty-selector">
                <button class="cart-qty-minus" data-key="${item.optionKey}">−</button>
                <span class="cart-item-qty-num">${item.quantity}</span>
                <button class="cart-qty-plus" data-key="${item.optionKey}">+</button>
              </div>
              <button class="cart-item-remove-btn" data-key="${item.optionKey}" aria-label="Delete">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                </svg>
              </button>
            </div>
          </div>
        `;
        cartItemsList.appendChild(itemCard);
      });
    }

    // Calculations
    let subtotal = 0;
    let count = 0;
    cart.forEach(item => {
      subtotal += item.unitPrice * item.quantity;
      count += item.quantity;
    });

    const delivery = subtotal > 0 ? 150 : 0;
    const grandtotal = subtotal + delivery;

    // Update markup
    cartSubtotal.textContent = subtotal.toLocaleString();
    cartGrandtotal.textContent = grandtotal.toLocaleString();
    cartCountBadge.textContent = count;
    cartBtnSubtotal.textContent = subtotal.toLocaleString();

    // Add list control event listeners dynamically
    bindCartControls();
  }

  // Bind controls inside cart list
  function bindCartControls() {
    // Plus button
    document.querySelectorAll('.cart-qty-plus').forEach(btn => {
      btn.addEventListener('click', () => {
        const optionKey = btn.getAttribute('data-key');
        const item = cart.find(item => item.optionKey === optionKey);
        if (item) {
          item.quantity++;
          updateCartUI();
        }
      });
    });

    // Minus button
    document.querySelectorAll('.cart-qty-minus').forEach(btn => {
      btn.addEventListener('click', () => {
        const optionKey = btn.getAttribute('data-key');
        const item = cart.find(item => item.optionKey === optionKey);
        if (item && item.quantity > 1) {
          item.quantity--;
          updateCartUI();
        }
      });
    });

    // Remove item trigger
    document.querySelectorAll('.cart-item-remove-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const optionKey = btn.getAttribute('data-key');
        const item = cart.find(item => item.optionKey === optionKey);
        cart = cart.filter(item => item.optionKey !== optionKey);
        updateCartUI();
        showToast(`${item.name} removed from Shopping Bag`, '💔');
      });
    });
  }

  // Proceed Checkout Button Action
  checkoutActionBtn.addEventListener('click', () => {
    showToast('Placing your gourmet order... Thank you!', '🎉');
    cart = [];
    updateCartUI();
    setTimeout(() => {
      cartDrawer.classList.remove('open');
    }, 1500);
  });

  // Empty cart CTA click handler
  document.getElementById('cart-empty-cta').addEventListener('click', () => {
    cartDrawer.classList.remove('open');
  });

  // Initialize Cart UI on loading complete
  updateCartUI();


  // ==========================================================================
  // 11. SEARCH OVERLAY & REAL-TIME MENU SEARCH FILTER
  // ==========================================================================

  const searchTrigger = document.getElementById('search-trigger');
  const searchOverlay = document.getElementById('search-overlay');
  const searchClose = document.getElementById('search-close');
  const searchInput = document.getElementById('search-input');
  const searchResultsGrid = document.getElementById('search-results-grid');
  const searchResultsHeading = document.getElementById('search-results-heading');

  searchTrigger.addEventListener('click', () => {
    searchOverlay.classList.add('open');
    searchInput.focus();
    document.body.style.overflow = 'hidden';
  });

  searchClose.addEventListener('click', () => {
    searchOverlay.classList.remove('open');
    document.body.style.overflow = '';
    searchInput.value = '';
    searchResultsGrid.innerHTML = '';
  });

  searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) {
      searchOverlay.classList.remove('open');
      document.body.style.overflow = '';
      searchInput.value = '';
      searchResultsGrid.innerHTML = '';
    }
  });

  // Real-time search filtering loop
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (query.length === 0) {
      searchResultsHeading.textContent = 'Start typing to search...';
      searchResultsGrid.innerHTML = '';
      return;
    }

    const matches = products.filter(p => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query));
    
    if (matches.length === 0) {
      searchResultsHeading.textContent = `No delicacies found matching "${query}"`;
      searchResultsGrid.innerHTML = '';
    } else {
      searchResultsHeading.textContent = `Delicacies found (${matches.length})`;
      searchResultsGrid.innerHTML = '';

      matches.forEach(item => {
        const resultCard = document.createElement('div');
        resultCard.className = 'food-card';
        resultCard.setAttribute('data-id', item.id);
        resultCard.style.padding = '1rem';
        resultCard.style.cursor = 'pointer';

        resultCard.innerHTML = `
          <div class="food-card-img-wrap" style="height: 100px; padding: 0.5rem 0;">
            <img src="${item.image}" alt="${item.name}" style="max-height: 80px;">
          </div>
          <div class="food-card-details">
            <h4 class="food-title" style="font-size: 0.95rem; margin-bottom: 0.2rem;">${item.name}</h4>
            <span class="food-price" style="font-size: 1rem; color: var(--secondary)">Rs. ${item.price}</span>
          </div>
        `;

        // Direct modal preview trigger from search results list
        resultCard.addEventListener('click', () => {
          searchOverlay.classList.remove('open');
          document.body.style.overflow = '';
          openViewerModal(item.id);
        });

        searchResultsGrid.appendChild(resultCard);
      });
    }
  });


  // ==========================================================================
  // 12. TESTIMONIALS SLIDER CAROUSEL
  // ==========================================================================

  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('testi-prev');
  const nextBtn = document.getElementById('testi-next');
  let currentSlide = 0;

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    
    currentSlide = index;
    if (currentSlide >= slides.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = slides.length - 1;

    slides[currentSlide].classList.add('active');
  }

  nextBtn.addEventListener('click', () => {
    showSlide(currentSlide + 1);
  });

  prevBtn.addEventListener('click', () => {
    showSlide(currentSlide - 1);
  });

  // Autoplay reviews carousel slowly
  let testInterval = setInterval(() => {
    showSlide(currentSlide + 1);
  }, 7500);

  // Pause autoplay on mouse controls hover
  const sliderWrapper = document.getElementById('testimonials-slider');
  sliderWrapper.addEventListener('mouseenter', () => clearInterval(testInterval));
  sliderWrapper.addEventListener('mouseleave', () => {
    testInterval = setInterval(() => {
      showSlide(currentSlide + 1);
    }, 7500);
  });


  // ==========================================================================
  // 13. STATISTICAL COUNT-UP NUMBERS TRIGGER
  // ==========================================================================

  let countersStarted = false;

  function triggerStatsCountUp() {
    if (countersStarted) return;
    
    const statsContainer = document.querySelector('.about-stats-container');
    if (!statsContainer) return;

    const rect = statsContainer.getBoundingClientRect();
    const isVisible = (rect.top <= window.innerHeight - 50);

    if (isVisible) {
      countersStarted = true;
      const statNumbers = document.querySelectorAll('.stat-number');
      
      statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const stepTime = Math.abs(Math.floor(duration / target));
        let currentNum = 0;

        const timer = setInterval(() => {
          currentNum += Math.ceil(target / 40); // increment chunk size
          if (currentNum >= target) {
            stat.textContent = target + (stat.textContent.includes('%') || target === 99 ? '%' : '+');
            clearInterval(timer);
          } else {
            stat.textContent = currentNum + (stat.textContent.includes('%') || target === 99 ? '%' : '+');
          }
        }, 30);
      });
    }
  }


  // ==========================================================================
  // 14. FORMS SUBMISSIONS (NEWSLETTER & CONTACT)
  // ==========================================================================

  const newsletterForm = document.getElementById('newsletter-form');
  const contactForm = document.getElementById('contact-form');

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = newsletterForm.querySelector('input');
    showToast(`Subscribed successfully with ${emailInput.value}!`, '✉️');
    emailInput.value = '';
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('contact-name');
    showToast(`Thank you, ${nameInput.value}. Message sent successfully!`, '✉️');
    contactForm.reset();
  });


  // ==========================================================================
  // 15. MOBILE NAVIGATION DRAWER
  // ==========================================================================

  const hamburgerMenu = document.getElementById('hamburger-menu');
  const navMenu = document.getElementById('nav-menu');

  hamburgerMenu.addEventListener('click', () => {
    hamburgerMenu.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  // Close nav on menu links click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburgerMenu.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });


  // ==========================================================================
  // 16. GLOBAL TOAST NOTIFICATION UTILITY
  // ==========================================================================

  const toastContainer = document.getElementById('toast-container');

  function showToast(message, icon = '🔔') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <span class="toast-icon">${icon}</span>
      <span class="toast-msg">${message}</span>
    `;

    toastContainer.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
      toast.classList.add('show');
    }, 10);

    // Auto animate out after 3.5s
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        toast.remove();
      }, 400);
    }, 3500);
  }

});
