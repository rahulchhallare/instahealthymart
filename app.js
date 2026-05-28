// App JS for InstaHealthyMart

/* ----------------------------------------------------
   1. PRODUCT DATABASE
---------------------------------------------------- */
const PRODUCTS = [
  {
    id: 1,
    name: "Organic Crunchy Granola (Almonds & Raisins)",
    brand: "Nature's Harvest",
    category: "Breakfast & Cereals",
    price: 349,
    rating: 4.8,
    reviewsCount: 124,
    image: "assets/granola.png",
    purityBadge: "Pesticide Free",
    promise: "100% Organic oats, honey sweetened",
    description: "Start your morning with crunchy golden clusters of organic whole grain oats, toasted almonds, and organic sun-dried raisins. Gently sweetened with organic wild honey—zero high fructose corn syrup or synthetic preservatives.",
    ingredients: "Organic Rolled Oats, Organic Almonds, Organic Sun-dried Raisins, Organic Wild Honey, Organic Cold-pressed Sunflower Oil, Sea Salt.",
    nutrition: {
      "Serving Size": "40g",
      "Calories": "160 kcal",
      "Total Fat": "5g",
      "Sodium": "10mg",
      "Total Carb": "26g",
      "Dietary Fiber": "4g",
      "Sugars": "7g (Natural)",
      "Protein": "4g"
    },
    reviews: [
      { name: "Priya M.", rating: 5, date: "May 12, 2026", text: "Truly chemical-free taste. Most granolas are overly sweet, but this one is perfectly balanced and clean!" },
      { name: "Rohan K.", rating: 4, date: "April 28, 2026", text: "Amazing crunchiness. Holds up well in cold milk. Will buy again." }
    ]
  },
  {
    id: 2,
    name: "Pure Chamomile Herbal Tea (Whole Flower Blend)",
    brand: "Fleur De Lune",
    category: "Herbal Teas & Drinks",
    price: 299,
    rating: 4.9,
    reviewsCount: 89,
    image: "assets/tea.png",
    purityBadge: "Zero Preservatives",
    promise: "Whole flower chamomile, caffeine-free",
    description: "Unwind after a busy day with our premium chamomile tea. Sourced directly from certified pesticide-free organic fields in India, we use only whole dried flower heads to ensure maximum essential oils, rich flavor, and soothing botanical therapy.",
    ingredients: "100% Organic Chamomile Flowers (Matricaria recutita). No added flavors, colors, or stabilizers.",
    nutrition: {
      "Serving Size": "1 Cup (200ml)",
      "Calories": "2 kcal",
      "Total Fat": "0g",
      "Sodium": "0mg",
      "Total Carb": "0.5g",
      "Sugars": "0g",
      "Protein": "0g"
    },
    reviews: [
      { name: "Anjali S.", rating: 5, date: "May 20, 2026", text: "The floral aroma is wonderful. Clears my anxiety immediately before bed. Top quality!" },
      { name: "Devansh P.", rating: 5, date: "May 05, 2026", text: "You can see they are whole flowers, not powder sweeps. Highly recommended for tea lovers." }
    ]
  },
  {
    id: 3,
    name: "Organic Mixed Nuts (Premium Raw Blend)",
    brand: "Nature's Harvest",
    category: "Nuts & Superfoods",
    price: 499,
    rating: 4.7,
    reviewsCount: 156,
    image: "assets/nuts.png",
    purityBadge: "Lab Tested",
    promise: "No chemical bleaching or gas pasteurization",
    description: "A nourishing mix of pesticide-free almonds, raw cashews, crunchy walnuts, and rich pecans. Our nuts undergo zero sulfur gas treatment or chemical washing. Just pure, sun-dried goodness packed with healthy fats and trace minerals.",
    ingredients: "Organic Raw Almonds, Organic Raw Cashews, Organic Raw Walnuts, Organic Raw Pecans.",
    nutrition: {
      "Serving Size": "30g",
      "Calories": "185 kcal",
      "Total Fat": "16g",
      "Sodium": "5mg",
      "Total Carb": "6g",
      "Dietary Fiber": "3g",
      "Sugars": "1g",
      "Protein": "5g"
    },
    reviews: [
      { name: "Vikram R.", rating: 5, date: "May 18, 2026", text: "Every nut feels fresh and sweet. None of that typical rancid oil taste you get from plastic commercial packs." },
      { name: "Neha G.", rating: 4, date: "April 15, 2026", text: "Love the glass jar packaging. Excellent product, though a bit expensive." }
    ]
  },
  {
    id: 4,
    name: "Organic Quinoa (White & Red Whole Grain Blend)",
    brand: "Terra Harvest",
    category: "Whole Grains",
    price: 399,
    rating: 4.6,
    reviewsCount: 72,
    image: "assets/quinoa.png",
    purityBadge: "Non-GMO Verified",
    promise: "Pre-washed saponin-free ancient grain",
    description: "Our dual-color premium quinoa is grown sustainably in chemical-free soil. Pre-washed three times to naturally remove bitter saponin coating without chemical solvents. Excellent source of plant-based complete protein containing all 9 essential amino acids.",
    ingredients: "Organic Whole Grain White Quinoa, Organic Whole Grain Red Quinoa.",
    nutrition: {
      "Serving Size": "45g dry",
      "Calories": "170 kcal",
      "Total Fat": "2.5g",
      "Sodium": "0mg",
      "Total Carb": "29g",
      "Dietary Fiber": "3g",
      "Sugars": "0g",
      "Protein": "6g"
    },
    reviews: [
      { name: "Suresh C.", rating: 4, date: "May 25, 2026", text: "Cooks beautifully. Very fluffy. Best organic brand for grains." },
      { name: "Kirti T.", rating: 5, date: "May 09, 2026", text: "Clean and neat. No pebbles or bitter taste. Perfect base for healthy salad bowls." }
    ]
  },
  {
    id: 5,
    name: "Organic Hibiscus Wellness Tea (Ruby Blend)",
    brand: "Fleur De Lune",
    category: "Herbal Teas & Drinks",
    price: 329,
    rating: 4.8,
    reviewsCount: 42,
    image: "assets/tea.png",
    purityBadge: "Zero Preservatives",
    promise: "Tart organic hibiscus petals, rich in Vitamin C",
    description: "An antioxidant-rich wellness tea made from organic crimson hibiscus sepals. Naturally caffeine-free and pesticide-free, brewing into a deep ruby infusion with a tart, refreshing flavor profile resembling cranberries. Can be served hot or iced.",
    ingredients: "100% Organic Hibiscus Petals (Sabdariffa). No added sugar, colors, or chemical preservatives.",
    nutrition: {
      "Serving Size": "1 Cup (200ml)",
      "Calories": "3 kcal",
      "Total Fat": "0g",
      "Sodium": "0mg",
      "Total Carb": "0.7g",
      "Sugars": "0g",
      "Protein": "0g"
    },
    reviews: [
      { name: "Meera J.", rating: 5, date: "May 14, 2026", text: "Beautiful red color and so refreshing as an iced tea! Very clean taste." },
      { name: "Arjun V.", rating: 4, date: "May 02, 2026", text: "Tart and delicious. Helps me manage my blood pressure naturally." }
    ]
  },
  {
    id: 6,
    name: "Raw Premium Almonds (Direct Farm Sourced)",
    brand: "Nature's Harvest",
    category: "Nuts & Superfoods",
    price: 459,
    rating: 4.9,
    reviewsCount: 98,
    image: "assets/nuts.png",
    purityBadge: "Lab Tested",
    promise: "Sun-dried raw California style almonds",
    description: "Premium chemical-free raw almonds sourced from sustainable orchard farms. Grown without synthetic fertilizers and sun-dried to lock in maximum vitamin E, dietary fibers, and magnesium. Ideal for soaking overnight to make almond milk.",
    ingredients: "100% Organic Raw Almonds.",
    nutrition: {
      "Serving Size": "30g",
      "Calories": "170 kcal",
      "Total Fat": "15g",
      "Sodium": "0mg",
      "Total Carb": "6g",
      "Dietary Fiber": "3.5g",
      "Sugars": "1g",
      "Protein": "6g"
    },
    reviews: [
      { name: "Sameer D.", rating: 5, date: "May 26, 2026", text: "Huge almonds, perfectly crunchy when soaked. Happy to buy a chemical-free product." }
    ]
  }
];

/* ----------------------------------------------------
   2. APP STATE
---------------------------------------------------- */
let cart = JSON.parse(localStorage.getItem("instahealthymart_cart")) || [];
let activeFilters = {
  category: "all",
  brand: "all",
  search: "",
  sort: "featured"
};
let appliedCoupon = null;

// Mock Coupon Database
const COUPONS = {
  "HEALTHY10": 0.10 // 10% Discount
};

/* ----------------------------------------------------
   3. DOM ELEMENT REFERENCES
---------------------------------------------------- */
const productsGrid = document.getElementById("products-grid");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const brandFilter = document.getElementById("brand-filter");
const sortSelect = document.getElementById("sort-select");

const activeFiltersTags = document.getElementById("active-filters-tags");
const tagsContainer = document.getElementById("tags-container");
const clearFiltersBtn = document.getElementById("clear-filters-btn");

const cartOverlay = document.getElementById("cart-overlay");
const cartSidebar = document.getElementById("cart-sidebar");
const openCartBtn = document.getElementById("open-cart-btn");
const closeCartBtn = document.getElementById("close-cart-btn");
const cartCountBadge = document.getElementById("cart-count");
const cartItemsList = document.getElementById("cart-items-list");
const couponCodeInput = document.getElementById("coupon-code");
const applyCouponBtn = document.getElementById("apply-coupon-btn");
const couponStatusMsg = document.getElementById("coupon-status-msg");
const summarySubtotal = document.getElementById("summary-subtotal");
const summaryShipping = document.getElementById("summary-shipping");
const summaryDiscount = document.getElementById("summary-discount");
const discountRow = document.getElementById("discount-row");
const summaryTotal = document.getElementById("summary-total");
const checkoutTriggerBtn = document.getElementById("checkout-trigger-btn");

const productModal = document.getElementById("product-modal");
const closeProductModal = document.getElementById("close-product-modal");
const productModalContent = document.getElementById("product-modal-content");

const checkoutModal = document.getElementById("checkout-modal");
const closeCheckoutModal = document.getElementById("close-checkout-modal");
const shippingForm = document.getElementById("shipping-form");
const cardPaymentForm = document.getElementById("card-payment-form");
const payCompleteBtn = document.getElementById("pay-complete-btn");
const checkoutStep1 = document.getElementById("checkout-step-1");
const checkoutStep2 = document.getElementById("checkout-step-2");
const checkoutStep3 = document.getElementById("checkout-step-3");
const stepHeader1 = document.getElementById("step-header-1");
const stepHeader2 = document.getElementById("step-header-2");
const stepHeader3 = document.getElementById("step-header-3");
const paymentUpiAmount = document.getElementById("payment-upi-amount");
const upiIdInput = document.getElementById("upi-id-input");
const verifyUpiBtn = document.getElementById("verify-upi-btn");
const backToStep1 = document.getElementById("back-to-step-1");
const successDoneBtn = document.getElementById("success-done-btn");

const successOrderId = document.getElementById("success-order-id");
const successShippingName = document.getElementById("success-shipping-name");
const successDeliveryDate = document.getElementById("success-delivery-date");
const successOrderTotal = document.getElementById("success-order-total");

/* ----------------------------------------------------
   4. CATALOG INIT & RENDERING
---------------------------------------------------- */
function initCatalog() {
  renderProducts();
  setupFilterListeners();
}

function renderProducts() {
  // Clear Grid
  productsGrid.innerHTML = "";

  // Filter Catalog
  let filtered = PRODUCTS.filter(prod => {
    // Category match
    const categoryMatch = activeFilters.category === "all" || prod.category === activeFilters.category;
    // Brand match
    const brandMatch = activeFilters.brand === "all" || prod.brand === activeFilters.brand;
    // Search match
    const searchMatch = activeFilters.search === "" || 
      prod.name.toLowerCase().includes(activeFilters.search.toLowerCase()) || 
      prod.brand.toLowerCase().includes(activeFilters.search.toLowerCase()) ||
      prod.description.toLowerCase().includes(activeFilters.search.toLowerCase());
    
    return categoryMatch && brandMatch && searchMatch;
  });

  // Sort Catalog
  if (activeFilters.sort === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (activeFilters.sort === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (activeFilters.sort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  // Render HTML
  if (filtered.length === 0) {
    productsGrid.innerHTML = `
      <div class="no-results">
        <i class="fa-solid fa-cookie-bite"></i>
        <h3>No Foods Found</h3>
        <p>Try refining your search terms or clearing filters to discover clean packaged foods.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(prod => {
    const card = document.createElement("article");
    card.className = "product-card animate-fadeIn";
    card.innerHTML = `
      <span class="card-badge">${prod.purityBadge}</span>
      <div class="product-image-container" onclick="openDetails(${prod.id})" style="cursor: pointer;">
        <img src="${prod.image}" alt="${prod.name}" class="product-card-img" loading="lazy">
      </div>
      <div class="product-card-info">
        <span class="product-brand">${prod.brand}</span>
        <h3 class="product-title" onclick="openDetails(${prod.id})" style="cursor: pointer;">${prod.name}</h3>
        <div class="product-purity-promise">
          <i class="fa-solid fa-shield-halved"></i> ${prod.promise}
        </div>
        <div class="product-rating">
          <i class="fa-solid fa-star"></i>
          <span>${prod.rating} (${prod.reviewsCount} reviews)</span>
        </div>
        <div class="card-footer-price-btn">
          <div class="product-price-wrapper">
            <span>Market Price</span>
            <span class="product-price">₹${prod.price}</span>
          </div>
          <div class="card-actions">
            <button class="btn-card-icon" onclick="openDetails(${prod.id})" aria-label="Quick View Details">
              <i class="fa-solid fa-eye"></i>
            </button>
            <button class="btn-add-cart" onclick="addToCart(${prod.id})">
              <i class="fa-solid fa-cart-plus"></i> Add
            </button>
          </div>
        </div>
      </div>
    `;
    productsGrid.appendChild(card);
  });

  updateFilterTags();
}

/* ----------------------------------------------------
   5. FILTER & SEARCH HANDLERS
---------------------------------------------------- */
function setupFilterListeners() {
  // Category dropdown
  categoryFilter.addEventListener("change", (e) => {
    activeFilters.category = e.target.value;
    renderProducts();
  });

  // Brand dropdown
  brandFilter.addEventListener("change", (e) => {
    activeFilters.brand = e.target.value;
    renderProducts();
  });

  // Sort dropdown
  sortSelect.addEventListener("change", (e) => {
    activeFilters.sort = e.target.value;
    renderProducts();
  });

  // Search input with basic debounce
  let searchTimeout;
  searchInput.addEventListener("input", (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      activeFilters.search = e.target.value.trim();
      renderProducts();
    }, 300);
  });

  // Clear filters button
  clearFiltersBtn.addEventListener("click", () => {
    resetFilters();
  });
}

function resetFilters() {
  activeFilters.category = "all";
  activeFilters.brand = "all";
  activeFilters.search = "";
  activeFilters.sort = "featured";

  categoryFilter.value = "all";
  brandFilter.value = "all";
  searchInput.value = "";
  sortSelect.value = "featured";

  renderProducts();
}

function removeFilterTag(key) {
  activeFilters[key] = "all";
  if (key === "search") activeFilters.search = "";
  
  if (key === "category") categoryFilter.value = "all";
  if (key === "brand") brandFilter.value = "all";
  if (key === "search") searchInput.value = "";

  renderProducts();
}

function updateFilterTags() {
  tagsContainer.innerHTML = "";
  let hasActiveTags = false;

  if (activeFilters.category !== "all") {
    createTag("Category", activeFilters.category, () => removeFilterTag("category"));
    hasActiveTags = true;
  }
  if (activeFilters.brand !== "all") {
    createTag("Brand", activeFilters.brand, () => removeFilterTag("brand"));
    hasActiveTags = true;
  }
  if (activeFilters.search !== "") {
    createTag("Query", `"${activeFilters.search}"`, () => removeFilterTag("search"));
    hasActiveTags = true;
  }

  if (hasActiveTags) {
    activeFiltersTags.classList.remove("hidden");
  } else {
    activeFiltersTags.classList.add("hidden");
  }
}

function createTag(label, value, clickHandler) {
  const tag = document.createElement("div");
  tag.className = "filter-tag";
  tag.innerHTML = `
    <span>${label}: <strong>${value}</strong></span>
    <button aria-label="Remove filter"><i class="fa-solid fa-xmark"></i></button>
  `;
  tag.querySelector("button").addEventListener("click", clickHandler);
  tagsContainer.appendChild(tag);
}

// Accessible category selection from Footer
window.selectCategory = function(catName) {
  activeFilters.category = catName;
  categoryFilter.value = catName;
  renderProducts();
  document.getElementById("catalog").scrollIntoView();
};

/* ----------------------------------------------------
   6. SHOPPING CART MANAGEMENT
---------------------------------------------------- */
function updateCartCount() {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountBadge.textContent = totalCount;
}

window.addToCart = function(productId, qty = 1) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += qty;
  } else {
    cart.push({
      id: prod.id,
      name: prod.name,
      brand: prod.brand,
      price: prod.price,
      image: prod.image,
      quantity: qty
    });
  }

  saveCart();
  renderCart();
  triggerCartDrawer(true);
};

function saveCart() {
  localStorage.setItem("instahealthymart_cart", JSON.stringify(cart));
  updateCartCount();
}

function renderCart() {
  cartItemsList.innerHTML = "";

  if (cart.length === 0) {
    cartItemsList.innerHTML = `
      <div class="empty-cart-state">
        <i class="fa-solid fa-basket-shopping"></i>
        <p>Your basket is currently empty.</p>
        <a href="#catalog" class="btn btn-primary" id="start-shopping-btn">Explore Catalog</a>
      </div>
    `;
    // Bind start shopping click inside empty state
    document.getElementById("start-shopping-btn").addEventListener("click", () => {
      triggerCartDrawer(false);
    });
    
    // Disable checkout trigger
    checkoutTriggerBtn.disabled = true;
    checkoutTriggerBtn.style.opacity = 0.5;
    
    // Reset pricing values
    summarySubtotal.textContent = "₹0";
    summaryShipping.textContent = "₹0";
    discountRow.classList.add("hidden");
    summaryTotal.textContent = "₹0";
    return;
  }

  checkoutTriggerBtn.disabled = false;
  checkoutTriggerBtn.style.opacity = 1;

  // Render items
  cart.forEach(item => {
    const itemEl = document.createElement("div");
    itemEl.className = "cart-item";
    itemEl.innerHTML = `
      <div class="cart-item-img-wrapper">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
      </div>
      <div class="cart-item-details">
        <span class="cart-item-brand">${item.brand}</span>
        <h4 class="cart-item-title">${item.name}</h4>
        <div class="cart-item-price">₹${item.price}</div>
        <div class="cart-item-actions">
          <div class="qty-selector">
            <button class="qty-btn minus-btn" onclick="updateQty(${item.id}, -1)" aria-label="Decrease quantity"><i class="fa-solid fa-minus"></i></button>
            <span class="qty-val">${item.quantity}</span>
            <button class="qty-btn plus-btn" onclick="updateQty(${item.id}, 1)" aria-label="Increase quantity"><i class="fa-solid fa-plus"></i></button>
          </div>
          <button class="remove-item-btn" onclick="removeCartItem(${item.id})" aria-label="Delete item from cart">
            <i class="fa-regular fa-trash-can"></i>
          </button>
        </div>
      </div>
    `;
    cartItemsList.appendChild(itemEl);
  });

  calculateCartTotals();
}

window.updateQty = function(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeCartItem(productId);
  } else {
    saveCart();
    renderCart();
  }
};

window.removeCartItem = function(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  renderCart();
};

function calculateCartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  // Shipping: Free above ₹499, otherwise ₹49
  const shipping = subtotal >= 499 ? 0 : 49;
  
  // Calculate discount
  let discountAmount = 0;
  if (appliedCoupon) {
    const rate = COUPONS[appliedCoupon];
    discountAmount = Math.round(subtotal * rate);
    discountRow.classList.remove("hidden");
    summaryDiscount.textContent = `-₹${discountAmount}`;
  } else {
    discountRow.classList.add("hidden");
  }

  const grandTotal = subtotal + shipping - discountAmount;

  summarySubtotal.textContent = `₹${subtotal}`;
  summaryShipping.textContent = shipping === 0 ? "FREE" : `₹${shipping}`;
  summaryTotal.textContent = `₹${grandTotal}`;
}

// Coupon apply logic
applyCouponBtn.addEventListener("click", () => {
  const code = couponCodeInput.value.trim().toUpperCase();
  if (code === "") return;

  if (COUPONS[code] !== undefined) {
    appliedCoupon = code;
    couponStatusMsg.textContent = `Coupon "${code}" applied successfully! 10% discount subtracted.`;
    couponStatusMsg.className = "coupon-status success";
    calculateCartTotals();
  } else {
    couponStatusMsg.textContent = "Invalid Coupon Code.";
    couponStatusMsg.className = "coupon-status error";
  }
});

function triggerCartDrawer(isOpen) {
  if (isOpen) {
    cartOverlay.classList.add("active");
    cartSidebar.classList.add("active");
  } else {
    cartOverlay.classList.remove("active");
    cartSidebar.classList.remove("active");
  }
}

// Listeners for cart open/close
openCartBtn.addEventListener("click", () => triggerCartDrawer(true));
closeCartBtn.addEventListener("click", () => triggerCartDrawer(false));
cartOverlay.addEventListener("click", () => triggerCartDrawer(false));

/* ----------------------------------------------------
   7. DETAIL MODAL QUICK VIEW
---------------------------------------------------- */
window.openDetails = function(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  // Build reviews markup
  let reviewsMarkup = "";
  prod.reviews.forEach(r => {
    let stars = "";
    for (let i = 1; i <= 5; i++) {
      stars += `<i class="${i <= r.rating ? 'fa-solid' : 'fa-regular'} fa-star" style="color: #fbbf24; font-size: 0.8rem;"></i>`;
    }
    reviewsMarkup += `
      <div style="border-bottom: 1px solid var(--border-color); padding: 12px 0; font-size: 0.88rem;">
        <div style="display:flex; justify-content:space-between; margin-bottom: 4px;">
          <strong>${r.name}</strong>
          <span style="color: var(--text-light); font-size: 0.8rem;">${r.date}</span>
        </div>
        <div style="margin-bottom: 6px;">${stars}</div>
        <p style="color: var(--text-muted);">${r.text}</p>
      </div>
    `;
  });

  // Build nutrition facts rows
  let nutritionRows = "";
  for (const [key, value] of Object.entries(prod.nutrition)) {
    nutritionRows += `
      <tr>
        <td><strong>${key}</strong></td>
        <td>${value}</td>
      </tr>
    `;
  }

  // Populate Modal content
  productModalContent.innerHTML = `
    <div class="modal-product-gallery">
      <img src="${prod.image}" alt="${prod.name}" class="modal-product-img">
    </div>
    <div class="modal-product-info">
      <span class="modal-product-brand">${prod.brand}</span>
      <h2 class="modal-product-title">${prod.name}</h2>
      
      <div class="modal-product-rating">
        <i class="fa-solid fa-star"></i>
        <strong>${prod.rating}</strong>
        <span>(${prod.reviewsCount} verified reviews)</span>
      </div>

      <div class="modal-product-price">₹${prod.price}</div>

      <p class="modal-product-desc">${prod.description}</p>

      <div class="purity-badges-modal">
        <div class="purity-badge-item">
          <i class="fa-solid fa-shield-halved"></i> Lab Certified
        </div>
        <div class="purity-badge-item">
          <i class="fa-solid fa-ban"></i> No Chemicals
        </div>
        <div class="purity-badge-item">
          <i class="fa-solid fa-certificate"></i> ${prod.purityBadge}
        </div>
      </div>

      <div class="modal-purchase-row">
        <div class="modal-qty-wrapper">
          <label>Quantity</label>
          <div class="modal-qty">
            <button class="modal-qty-btn" id="modal-qty-minus"><i class="fa-solid fa-minus"></i></button>
            <span class="modal-qty-val" id="modal-qty-val">1</span>
            <button class="modal-qty-btn" id="modal-qty-plus"><i class="fa-solid fa-plus"></i></button>
          </div>
        </div>
        <button class="btn btn-primary modal-add-cart-btn" id="modal-add-btn">
          Add To Basket <i class="fa-solid fa-bag-shopping"></i>
        </button>
      </div>

      <!-- Tabbed collapsible sections -->
      <div class="modal-tabs">
        <div class="tab-accordion">
          <button class="tab-trigger active" onclick="toggleTab(this, 'tab-ingredients')">
            <span>Ingredients & Certification</span>
            <i class="fa-solid fa-chevron-down"></i>
          </button>
          <div class="tab-panel active" id="tab-ingredients" style="max-height: 1000px;">
            <p style="padding: 12px 0; color: var(--text-muted); font-size: 0.9rem; line-height: 1.5;">
              <strong>Ingredients:</strong> ${prod.ingredients}
            </p>
            <div style="background-color: var(--accent-light); padding: 12px; border-radius: var(--radius-md); font-size: 0.85rem; color: var(--primary-color);">
              <i class="fa-solid fa-check-circle"></i> <strong>Certified Chemical-Free:</strong> Tested against 140+ pesticides and heavy metal impurities in compliance with FSSAI Jaivik standards.
            </div>
          </div>
        </div>

        <div class="tab-accordion">
          <button class="tab-trigger" onclick="toggleTab(this, 'tab-nutrition')">
            <span>Nutrition Facts</span>
            <i class="fa-solid fa-chevron-down"></i>
          </button>
          <div class="tab-panel" id="tab-nutrition">
            <table class="nutrition-table">
              <thead>
                <tr>
                  <th>Nutrient</th>
                  <th>Amount per Serving</th>
                </tr>
              </thead>
              <tbody>
                ${nutritionRows}
              </tbody>
            </table>
          </div>
        </div>

        <div class="tab-accordion">
          <button class="tab-trigger" onclick="toggleTab(this, 'tab-reviews')">
            <span>Verified Customer Reviews (${prod.reviewsCount})</span>
            <i class="fa-solid fa-chevron-down"></i>
          </button>
          <div class="tab-panel" id="tab-reviews">
            <div style="display:flex; flex-direction:column; gap:12px; padding: 10px 0;">
              ${reviewsMarkup}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Bind Add to Cart & Qty inside Modal
  let currentModalQty = 1;
  const modalQtyVal = document.getElementById("modal-qty-val");
  const modalAddBtn = document.getElementById("modal-add-btn");

  document.getElementById("modal-qty-minus").addEventListener("click", () => {
    if (currentModalQty > 1) {
      currentModalQty--;
      modalQtyVal.textContent = currentModalQty;
    }
  });

  document.getElementById("modal-qty-plus").addEventListener("click", () => {
    currentModalQty++;
    modalQtyVal.textContent = currentModalQty;
  });

  modalAddBtn.addEventListener("click", () => {
    addToCart(prod.id, currentModalQty);
    closeProductDetails();
  });

  productModal.classList.add("active");
};

function closeProductDetails() {
  productModal.classList.remove("active");
}

closeProductModal.addEventListener("click", closeProductDetails);
productModal.addEventListener("click", (e) => {
  if (e.target === productModal) closeProductDetails();
});

// Accordion triggers inside Modal
window.toggleTab = function(trigger, panelId) {
  const panel = document.getElementById(panelId);
  const isActive = panel.classList.contains("active");

  // Toggle active
  if (isActive) {
    panel.classList.remove("active");
    panel.style.maxHeight = null;
    trigger.classList.remove("active");
  } else {
    panel.classList.add("active");
    panel.style.maxHeight = panelId === "tab-reviews" ? "300px" : "1000px";
    trigger.classList.add("active");
  }
};

/* ----------------------------------------------------
   8. INTERACTIVE CHECKOUT & STEPPER
---------------------------------------------------- */
function openCheckout() {
  // Close Cart Drawer
  triggerCartDrawer(false);
  
  // Calculate Totals to verify price
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal >= 499 ? 0 : 49;
  let discount = 0;
  if (appliedCoupon) {
    discount = Math.round(subtotal * COUPONS[appliedCoupon]);
  }
  const finalTotal = subtotal + shipping - discount;

  // Set checkout payment label total
  paymentUpiAmount.textContent = `₹${finalTotal}`;

  // Reset stepper steps UI
  stepHeader1.className = "step active";
  stepHeader2.className = "step";
  stepHeader3.className = "step";

  checkoutStep1.classList.add("active");
  checkoutStep2.classList.remove("active");
  checkoutStep3.classList.remove("active");

  checkoutModal.classList.add("active");
}

function closeCheckout() {
  checkoutModal.classList.remove("active");
}

checkoutTriggerBtn.addEventListener("click", openCheckout);
closeCheckoutModal.addEventListener("click", closeCheckout);
checkoutModal.addEventListener("click", (e) => {
  if (e.target === checkoutModal) closeCheckout();
});

// Step 1: Submit shipping form
shippingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  // Save details for success screen
  const nameVal = document.getElementById("shipping-name").value;
  successShippingName.textContent = nameVal;

  // Progress UI
  stepHeader1.className = "step completed";
  stepHeader2.className = "step active";
  
  checkoutStep1.classList.remove("active");
  checkoutStep2.classList.add("active");
});

// Dynamic Payment Options toggle inputs
const paymentRadioGroup = document.getElementsByName("payment-method");
const paymentInputUpi = document.getElementById("payment-input-upi");
const paymentInputCard = document.getElementById("payment-input-card");
const paymentInputCod = document.getElementById("payment-input-cod");

paymentRadioGroup.forEach(radio => {
  radio.addEventListener("change", (e) => {
    // Remove active class from label wrapper
    document.querySelectorAll(".payment-method-card").forEach(c => c.classList.remove("active"));
    e.target.closest(".payment-method-card").classList.add("active");

    const method = e.target.value;
    paymentInputUpi.classList.add("hidden");
    paymentInputCard.classList.add("hidden");
    paymentInputCod.classList.add("hidden");

    if (method === "upi") paymentInputUpi.classList.remove("hidden");
    if (method === "card") paymentInputCard.classList.remove("hidden");
    if (method === "cod") paymentInputCod.classList.remove("hidden");
  });
});

// Verify UPI ID button simulation
verifyUpiBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const upiId = upiIdInput.value.trim();
  if (upiId === "") return;

  verifyUpiBtn.textContent = "Verifying...";
  verifyUpiBtn.disabled = true;

  setTimeout(() => {
    verifyUpiBtn.textContent = "Verified ✓";
    verifyUpiBtn.style.backgroundColor = "var(--success-color)";
    verifyUpiBtn.style.color = "white";
  }, 1000);
});

// Step 2 Back Button
backToStep1.addEventListener("click", (e) => {
  e.preventDefault();
  stepHeader1.className = "step active";
  stepHeader2.className = "step";
  checkoutStep2.classList.remove("active");
  checkoutStep1.classList.add("active");
});

// Step 2 Complete purchase
payCompleteBtn.addEventListener("click", () => {
  // Generate random order details
  const randomRef = `IHM-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(10 + Math.random() * 89)}`;
  successOrderId.textContent = randomRef;

  // Generate delivery date (approx 3 days out)
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 3);
  const options = { weekday: 'long', month: 'long', day: 'numeric' };
  successDeliveryDate.textContent = deliveryDate.toLocaleDateString('en-IN', options);

  // Set total charged
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal >= 499 ? 0 : 49;
  let discount = 0;
  if (appliedCoupon) {
    discount = Math.round(subtotal * COUPONS[appliedCoupon]);
  }
  const finalTotal = subtotal + shipping - discount;
  successOrderTotal.textContent = `₹${finalTotal}`;

  // Complete Stepper UI
  stepHeader2.className = "step completed";
  stepHeader3.className = "step completed";

  checkoutStep2.classList.remove("active");
  checkoutStep3.classList.add("active");

  // Confetti Simulation
  triggerConfetti();

  // Clear Basket
  cart = [];
  appliedCoupon = null;
  couponCodeInput.value = "";
  couponStatusMsg.classList.remove("success", "error");
  couponStatusMsg.textContent = "";
  saveCart();
  renderCart();
});

// Close button on Success screen
successDoneBtn.addEventListener("click", () => {
  closeCheckout();
});

/* ----------------------------------------------------
   9. CONFETTI PARTICLES SIMULATION
---------------------------------------------------- */
function triggerConfetti() {
  const container = document.querySelector(".success-confetti-anchor");
  if (!container) return;

  container.innerHTML = "";
  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 400;
  canvas.style.position = "absolute";
  canvas.style.top = "0";
  canvas.style.left = "0";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = "1";
  container.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const particles = [];
  const colors = ["#1b4332", "#40916c", "#d4a373", "#faedcd", "#2a9d8f", "#e76f51"];

  for (let i = 0; i < 120; i++) {
    particles.push({
      x: canvas.width / 2,
      y: canvas.height / 2 - 50,
      r: Math.random() * 4 + 3,
      d: Math.random() * canvas.width,
      color: colors[Math.floor(Math.random() * colors.length)],
      angle: Math.random() * Math.PI * 2,
      speed: Math.random() * 5 + 3,
      friction: 0.96,
      gravity: 0.15,
      alpha: 1,
      decay: Math.random() * 0.015 + 0.01
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let active = false;

    particles.forEach(p => {
      if (p.alpha <= 0) return;
      active = true;

      p.speed *= p.friction;
      p.x += Math.cos(p.angle) * p.speed;
      p.y += Math.sin(p.angle) * p.speed + p.gravity;
      p.alpha -= p.decay;

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2, true);
      ctx.fill();
      ctx.restore();
    });

    if (active) {
      requestAnimationFrame(draw);
    } else {
      canvas.remove();
    }
  }

  draw();
}

/* ----------------------------------------------------
   10. FAQ ACCORDION ACCESSIBILITY
---------------------------------------------------- */
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
  const trigger = item.querySelector(".faq-trigger");
  const panel = item.querySelector(".faq-panel");

  trigger.addEventListener("click", () => {
    const isActive = item.classList.contains("active");

    // Close other FAQ items
    faqItems.forEach(other => {
      other.classList.remove("active");
      other.querySelector(".faq-panel").style.maxHeight = null;
    });

    if (!isActive) {
      item.classList.add("active");
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
});

/* ----------------------------------------------------
   11. APPLICATION BOOTSTRAP
---------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  initCatalog();
  updateCartCount();
  renderCart();
});
