/**
 * Lams (لمس) - Luxury Minimal Abaya E-Commerce
 * Application Logic & Dynamic Interactions
 */

// 1. DATABASE: Premium Products Data Catalog
const PRODUCTS = [
    {
        id: 'gold-creamy-abaya',
        name: 'عباية كريمي مطرزة بالذهب',
        price: 450,
        category: 'classic',
        badge: 'الأكثر طلباً',
        images: [
            'IMG-20260630-WA0025.jpg',
            'IMG-20260630-WA0024.jpg',
            'IMG-20260630-WA0023.jpg',
            'IMG-20260630-WA0022.jpg',
            'IMG-20260630-WA0021.jpg'
        ],
        hoverImage: 'hover_abaya_white_embroidered.jpg',
        fabric: 'كريب صالونا الياباني الفاخر بوزن متوسط وتطريز بخيوط القصب الذهبية.',
        desc: 'عباية كلاسيكية راقية باللون الكريمي الهادئ، مصممة بنقوش تطريز ذهبية يدوية ناعمة تزين الجزء الأمامي والأكمام. تأتي بقصة مستقيمة منسدلة لتمنحك إطلالة تليق بمناسباتكِ الخاصة وتجمعاتكِ العائلية السعيدة.',
        colors: ['كريمي', 'أسود'],
        sizes: ['S', 'M', 'L', 'XL'],
        popularity: 98,
        date: '2026-06-28'
    },
    {
        id: 'blue-striped-abaya',
        name: 'عباية صيفية مقلمة',
        price: 380,
        category: 'daily',
        badge: 'يومي مريح',
        images: [
            'IMG-20260630-WA0024.jpg',
            'IMG-20260630-WA0025.jpg',
            'IMG-20260630-WA0023.jpg',
            'IMG-20260630-WA0022.jpg',
            'IMG-20260630-WA0021.jpg'
        ],
        hoverImage: 'hover_abaya_blue_striped.jpg',
        fabric: 'كتان طبيعي معالج وخفيف الوزن، بارد ومريح جداً للأيام الحارة.',
        desc: 'خياركِ الأمثل لإطلالة يومية عملية ومنعشة. تتميز هذه العباية بقماش الكتان المقلم طولياً باللونين السماوي والأبيض، مما يعطي إحساساً بالطول والانسيابية. مصممة بقصة مريحة وأكمام فضفاضة تسهل عليكِ الحركة طوال اليوم.',
        colors: ['سماوي', 'كريمي'],
        sizes: ['S', 'M', 'L', 'XL'],
        popularity: 89,
        date: '2026-06-25'
    },
    {
        id: 'marble-set-abaya',
        name: 'طقم الحجاب والعباية الرخامي',
        price: 520,
        category: 'sets',
        badge: 'تنسيق متكامل',
        images: [
            'IMG-20260630-WA0023.jpg',
            'IMG-20260630-WA0024.jpg',
            'IMG-20260630-WA0025.jpg',
            'IMG-20260630-WA0022.jpg',
            'IMG-20260630-WA0021.jpg'
        ],
        hoverImage: 'hover_abaya_marble.jpg',
        fabric: 'حرير مغسول ناعم بنقوش رخامية مع فستان داخلي من السي واي الناعم.',
        desc: 'طقم عصري ومميز جداً يتكون من قطعتين: فستان داخلي أبيض ناصع بدون أكمام، وعباية خارجية مفتوحة بنقوش ماربل (رخامية) سوداء فنية. هذا التنسيق يمنحكِ إطلالة لافتة وأنيقة تجمع بين الحشمة التامة وروح الموضة العصرية.',
        colors: ['أسود وأبيض'],
        sizes: ['S', 'M', 'L'],
        popularity: 94,
        date: '2026-06-15'
    },
    {
        id: 'classic-striped-abaya',
        name: 'عباية اليومية المخططة',
        price: 410,
        category: 'daily',
        badge: 'الأكثر مبيعاً',
        images: [
            'IMG-20260630-WA0022.jpg',
            'IMG-20260630-WA0023.jpg',
            'IMG-20260630-WA0024.jpg',
            'IMG-20260630-WA0025.jpg',
            'IMG-20260630-WA0021.jpg'
        ],
        hoverImage: 'hover_abaya_striped_black.jpg',
        fabric: 'كريب ناعم منسدل بخطوط طولية متناسقة ومقاومة للتجعد.',
        desc: 'عباية عملية بتصميم كلاسيكي متميز، تدمج بين اللونين الأسود والرمادي بخطوط طولية أنيقة تعطي قواماً متناسقاً. قماشها العملي لا يحتاج إلى كي متكرر، مما يجعلها العباية المفضلة للعمل والدراسة والمشاوير السريعة.',
        colors: ['بني وأسود'],
        sizes: ['S', 'M', 'L', 'XL'],
        popularity: 91,
        date: '2026-06-20'
    },
    {
        id: 'bronze-pattern-abaya',
        name: 'العباية البرونزية المنقوشة',
        price: 480,
        category: 'classic',
        badge: 'فخامة هادئة',
        images: [
            'IMG-20260630-WA0021.jpg',
            'IMG-20260630-WA0022.jpg',
            'IMG-20260630-WA0023.jpg',
            'IMG-20260630-WA0024.jpg',
            'IMG-20260630-WA0025.jpg'
        ],
        hoverImage: 'hover_abaya_bronze.jpg',
        fabric: 'جاكار برونزي فاخر متداخل مع خيوط الحرير الناعمة.',
        desc: 'جسدي مفهوم الفخامة الهادئة مع هذه العباية المصنوعة من قماش الجاكار الفاخر بنقوش كلاسيكية دافئة وتداخلات خيوط برونزية ناعمة. تتميز بتفاصيل حياكة متقنة وقصة ملكية فضفاضة تعكس التميز والتفرد في إطلالتك.',
        colors: ['برونزي', 'أسود'],
        sizes: ['S', 'M', 'L', 'XL'],
        popularity: 96,
        date: '2026-06-10'
    }
];

// 2. STATE MANAGEMENT
let cart = JSON.parse(localStorage.getItem('lams_cart')) || [];
let activeCategory = 'all';
let activeSort = 'default';
let searchQuery = '';

// Dom Elements Reference
const productsGrid = document.getElementById('products-grid');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-drawer-overlay');
const cartTrigger = document.getElementById('cart-trigger');
const cartCloseBtn = document.getElementById('cart-close-btn');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartCountBadge = document.getElementById('cart-count');
const checkoutBtn = document.getElementById('checkout-btn');

const searchOverlay = document.getElementById('search-overlay');
const searchTrigger = document.getElementById('search-trigger');
const searchCloseBtn = document.getElementById('search-close');
const searchInput = document.getElementById('search-input');

const mobileMenuTrigger = document.getElementById('mobile-menu-trigger');
const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
const mobileNavClose = document.getElementById('mobile-nav-close');

const productDetailView = document.getElementById('product-detail-view');
const productDetailLayout = document.getElementById('product-detail-layout');
const productDetailBack = document.getElementById('product-detail-back');

// 3. INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartCount();
    setupEventListeners();
    setupHeaderScroll();
    setupRevealAnimation();
    setupLookbookScroll();
});

// Setup Scroll Animation Reveal
function setupRevealAnimation() {
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
}

// Shrink Header on Scroll
function setupHeaderScroll() {
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// 4. PRODUCTS RENDER & FILTER/SORT
function renderProducts() {
    if (!productsGrid) return;
    
    // Filter Products
    let filtered = PRODUCTS.filter(prod => {
        const matchesCategory = activeCategory === 'all' || prod.category === activeCategory;
        const matchesSearch = prod.name.includes(searchQuery) || prod.desc.includes(searchQuery) || prod.fabric.includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    // Sort Products
    if (activeSort === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (activeSort === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (activeSort === 'newest') {
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (activeSort === 'popular') {
        filtered.sort((a, b) => b.popularity - a.popularity);
    }

    // Clear Grid
    productsGrid.innerHTML = '';

    if (filtered.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--dark-muted);">
                <p>عذراً، لم نجد أي عبايات تطابق بحثكِ.</p>
            </div>
        `;
        return;
    }

    // Populate
    filtered.forEach((product, idx) => {
        const card = document.createElement('div');
        card.className = `product-card reveal reveal-delay-${(idx % 3) + 1}`;
        card.innerHTML = `
            <div class="product-image-container">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <img class="product-img-main" src="${product.images[0]}" alt="${product.name}" loading="lazy">
                ${product.hoverImage ? `<img class="product-img-hover" src="${product.hoverImage}" alt="${product.name} - تفاصيل" loading="lazy">` : ''}
                <button class="product-overlay-btn" data-id="${product.id}">عرض التفاصيل</button>
            </div>
            <div class="product-info">
                <a href="#shop" class="product-name" data-id="${product.id}">${product.name}</a>
                <span class="product-price">${product.price} ج.م</span>
            </div>
        `;

        // Attach details trigger on title click or button click
        const triggers = card.querySelectorAll('[data-id]');
        triggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                openProductDetail(product.id);
            });
        });

        productsGrid.appendChild(card);
    });

    // Re-initialize reveal animations for dynamically injected cards
    setTimeout(() => {
        const newReveals = productsGrid.querySelectorAll('.reveal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.1 });
        newReveals.forEach(el => observer.observe(el));
    }, 50);
}

// 5. EVENT LISTENERS SETUP
function setupEventListeners() {
    // Category tabs click
    const catFilters = document.getElementById('category-filters');
    if (catFilters) {
        catFilters.addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-btn')) {
                // Toggle active class
                catFilters.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');

                activeCategory = e.target.dataset.category;
                renderProducts();
            }
        });
    }

    // Sort select change
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            activeSort = e.target.value;
            renderProducts();
        });
    }

    // Cart Drawer Toggle
    cartTrigger.addEventListener('click', () => toggleCartDrawer(true));
    cartCloseBtn.addEventListener('click', () => toggleCartDrawer(false));
    cartOverlay.addEventListener('click', () => toggleCartDrawer(false));

    // Search Trigger Toggle
    searchTrigger.addEventListener('click', () => toggleSearchOverlay(true));
    searchCloseBtn.addEventListener('click', () => toggleSearchOverlay(false));
    
    // Press Escape to close search
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            toggleSearchOverlay(false);
            toggleCartDrawer(false);
            toggleMobileMenu(false);
            closeProductDetail();
        }
    });

    // Handle Search Submit/Input
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.trim();
        renderProducts();
    });

    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            toggleSearchOverlay(false);
            document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
        }
    });

    // Mobile Menu Triggers
    mobileMenuTrigger.addEventListener('click', () => toggleMobileMenu(true));
    mobileNavClose.addEventListener('click', () => toggleMobileMenu(false));
    mobileNavOverlay.addEventListener('click', () => toggleMobileMenu(false));

    // Mobile Nav links click to scroll & close drawer
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('data-target');
            toggleMobileMenu(false);
            
            if (targetId === 'home') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                const sec = document.getElementById(targetId);
                if (sec) sec.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Desktop Header links active highlight & scroll mapping
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Back to shop button in product view
    productDetailBack.addEventListener('click', closeProductDetail);

    // Newsletter Subscribe Form
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('.newsletter-input');
            showToast('شكراً لانضمامكِ إلى عائلة لمس. سنبقيكِ على اطلاع.', 'success');
            emailInput.value = '';
        });
    }

    // Checkout Button Click Action
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('سلة التسوق فارغة حالياً.', 'error');
            return;
        }
        
        checkoutBtn.textContent = 'جاري التحميل...';
        checkoutBtn.style.pointerEvents = 'none';

        setTimeout(() => {
            showToast('تم إرسال طلبكِ بنجاح! شكراً للتسوق من لمس.', 'success');
            cart = [];
            saveCart();
            renderCart();
            toggleCartDrawer(false);
            checkoutBtn.textContent = 'إتمـام الطلب';
            checkoutBtn.style.pointerEvents = 'auto';
        }, 1500);
    });
}

// 6. TOGGLE INTERFACES
function toggleCartDrawer(open) {
    if (open) {
        renderCart();
        cartDrawer.classList.add('open');
        cartOverlay.classList.add('open');
        document.body.style.overflow = 'hidden'; // Lock background scroll
    } else {
        cartDrawer.classList.remove('open');
        cartOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }
}

function toggleSearchOverlay(open) {
    if (open) {
        searchOverlay.classList.add('open');
        setTimeout(() => searchInput.focus(), 150);
        document.body.style.overflow = 'hidden';
    } else {
        searchOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }
}

function toggleMobileMenu(open) {
    if (open) {
        mobileNavDrawer.classList.add('open');
        mobileNavOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    } else {
        mobileNavDrawer.classList.remove('open');
        mobileNavOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }
}

// 7. TOAST NOTIFICATION
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    const toastIcon = document.getElementById('toast-icon');

    toastMessage.textContent = message;
    
    // Change icon style based on success/error
    if (type === 'error') {
        toast.style.borderRightColor = '#CC4444';
        toastIcon.style.color = '#CC4444';
        toastIcon.innerHTML = `
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        `;
    } else {
        toast.style.borderRightColor = 'var(--accent-color)';
        toastIcon.style.color = 'var(--accent-color)';
        toastIcon.innerHTML = `
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        `;
    }

    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3500);
}

// 8. CART OPERATIONS
function saveCart() {
    localStorage.setItem('lams_cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.qty, 0);
    cartCountBadge.textContent = count;
    
    // Bounce animation on update
    cartCountBadge.style.transform = 'translate(25%, -25%) scale(1.2)';
    setTimeout(() => {
        cartCountBadge.style.transform = 'translate(25%, -25%) scale(1)';
    }, 200);
}

function addToCart(productId, color, size, qty) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    // Check if item already exists in cart with same size & color
    const existingIndex = cart.findIndex(item => 
        item.productId === productId && 
        item.color === color && 
        item.size === size
    );

    if (existingIndex > -1) {
        cart[existingIndex].qty += qty;
    } else {
        cart.push({
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.images[0],
            color: color,
            size: size,
            qty: qty
        });
    }

    saveCart();
    renderCart();
    toggleCartDrawer(true);
    showToast(`تمت إضافة "${product.name}" إلى السلة بنجاح.`);
}

function updateQty(index, change) {
    if (index < 0 || index >= cart.length) return;
    
    cart[index].qty += change;
    
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
        showToast('تمت إزالة المنتج من السلة.', 'error');
    }
    
    saveCart();
    renderCart();
}

function removeFromCart(index) {
    if (index < 0 || index >= cart.length) return;
    
    const removedItemName = cart[index].name;
    cart.splice(index, 1);
    
    saveCart();
    renderCart();
    showToast(`تمت إزالة "${removedItemName}" من السلة.`, 'error');
}

function renderCart() {
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty-state">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <p>سلتكِ فارغة حالياً.</p>
                <button class="hero-cta" style="color: var(--text-color); border-color: var(--text-color); padding: 8px 24px; font-size: 13px;" onclick="toggleCartDrawer(false)">متابعة التسوق</button>
            </div>
        `;
        cartSubtotal.textContent = '0 ج.م';
        return;
    }

    let subtotalVal = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.qty;
        subtotalVal += itemTotal;

        const cartItemDiv = document.createElement('div');
        cartItemDiv.className = 'cart-item';
        cartItemDiv.innerHTML = `
            <div class="cart-item-img">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <div>
                    <h4 class="cart-item-name">${item.name}</h4>
                    <p class="cart-item-meta">المقاس: ${item.size} | اللون: ${item.color}</p>
                </div>
                
                <div class="cart-item-actions">
                    <!-- Qty Stepper -->
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateQty(${index}, -1)">-</button>
                        <span class="qty-val">${item.qty}</span>
                        <button class="qty-btn" onclick="updateQty(${index}, 1)">+</button>
                    </div>
                    <!-- Remove Link -->
                    <button class="cart-item-remove" onclick="removeFromCart(${index})">إزالة</button>
                </div>
            </div>
            <div style="text-align: left; display: flex; flex-direction: column; justify-content: space-between;">
                <span class="cart-item-price">${itemTotal} ج.م</span>
            </div>
        `;
        cartItemsContainer.appendChild(cartItemDiv);
    });

    cartSubtotal.textContent = `${subtotalVal} ج.م`;
}

// Global scope mapping for onclick functions within cart
window.updateQty = updateQty;
window.removeFromCart = removeFromCart;
window.toggleCartDrawer = toggleCartDrawer;

// 9. PRODUCT DETAIL INTERACTION
function openProductDetail(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    // Build internal template content
    productDetailLayout.innerHTML = `
        <!-- Left Side: Image Gallery -->
        <div class="gallery-container">
            <div class="gallery-thumbnails">
                ${product.images.map((imgUrl, i) => `
                    <button class="thumbnail-btn ${i === 0 ? 'active' : ''}" data-index="${i}">
                        <img src="${imgUrl}" alt="${product.name} - صورة ${i+1}">
                    </button>
                `).join('')}
            </div>
            <div class="gallery-main-view">
                <img src="${product.images[0]}" alt="${product.name}" id="main-product-img">
            </div>
        </div>

        <!-- Right Side: Details & Selectors -->
        <div class="product-detail-info">
            <div class="detail-breadcrumbs">
                <span>الرئيسية</span> / <span>عبايات</span> / <span style="color: var(--accent-color);">${product.name}</span>
            </div>
            
            <div class="detail-header">
                <h1 class="detail-title">${product.name}</h1>
                <span class="detail-price">${product.price} ج.م</span>
            </div>

            <p class="detail-desc">${product.desc}</p>

            <!-- Color Options -->
            <div class="swatch-group">
                <span class="swatch-title">اللون المتاح:</span>
                <div class="swatches-list">
                    ${product.colors.map((color, i) => `
                        <label class="swatch-item">
                            <input type="radio" name="color-select" class="swatch-input" value="${color}" ${i === 0 ? 'checked' : ''}>
                            <span class="swatch-box">${color}</span>
                        </label>
                    `).join('')}
                </div>
            </div>

            <!-- Size Options -->
            <div class="size-group">
                <div class="size-header">
                    <span class="swatch-title">المقاس:</span>
                    <button class="size-guide-btn" onclick="toggleSizeGuideAccordion()">دليل المقاسات</button>
                </div>
                <div class="sizes-list">
                    ${product.sizes.map((size, i) => `
                        <label class="size-item">
                            <input type="radio" name="size-select" class="size-input" value="${size}" ${i === 1 ? 'checked' : ''}>
                            <span class="size-box">${size}</span>
                        </label>
                    `).join('')}
                </div>
            </div>

            <!-- Controls Stepper & Actions -->
            <div class="purchase-controls">
                <div class="stepper-control">
                    <button class="stepper-btn" id="stepper-dec">-</button>
                    <span class="stepper-val" id="stepper-val">1</span>
                    <button class="stepper-btn" id="stepper-inc">+</button>
                </div>
                
                <button class="detail-add-btn" id="detail-add-to-cart">أضيفي إلى السلة</button>
                
                <button class="detail-wishlist-btn" id="detail-wishlist-trigger" aria-label="أضيفي للمفضلة">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                </button>
            </div>

            <!-- Accordions (Details, Guide, Shipping) -->
            <div class="accordions-container">
                <!-- Accordion 1: details -->
                <div class="accordion-item active">
                    <button class="accordion-trigger" data-accordion="details">
                        <span>تفاصيل المنتج</span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                    <div class="accordion-content" style="max-height: 200px;">
                        <div class="accordion-content-inner">
                            <p><strong>نوع القماش:</strong> ${product.fabric}</p>
                            <p style="margin-top: 8px;">كل قطعة من عبايات "لمس" تصنع يدوياً بالكامل في ورشنا المحلية. نقوم بإنهاء الحواف والدرزات بعناية فائقة لضمان المتانة والأناقة المستدامة، مع تنظيف دقيق قبل تعبئتها بعبوة الهدايا البرونزية الحصرية الخاصة بنا.</p>
                        </div>
                    </div>
                </div>

                <!-- Accordion 2: Size Table -->
                <div class="accordion-item" id="size-guide-accordion">
                    <button class="accordion-trigger" data-accordion="guide">
                        <span>دليل المقاسات</span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                    <div class="accordion-content">
                        <div class="accordion-content-inner">
                            <table class="size-table">
                                <thead>
                                    <tr>
                                        <th>المقاس</th>
                                        <th>الطول (إنش)</th>
                                        <th>العرض (إنش)</th>
                                        <th>طول الكم (إنش)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>S</td>
                                        <td>52</td>
                                        <td>22</td>
                                        <td>26</td>
                                    </tr>
                                    <tr>
                                        <td>M</td>
                                        <td>54</td>
                                        <td>24</td>
                                        <td>27</td>
                                    </tr>
                                    <tr>
                                        <td>L</td>
                                        <td>56</td>
                                        <td>26</td>
                                        <td>28</td>
                                    </tr>
                                    <tr>
                                        <td>XL</td>
                                        <td>58</td>
                                        <td>28</td>
                                        <td>29</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <!-- Accordion 3: Shipping -->
                <div class="accordion-item">
                    <button class="accordion-trigger" data-accordion="shipping">
                        <span>الشحن والإرجاع</span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                    <div class="accordion-content">
                        <div class="accordion-content-inner">
                            <p><strong>التوصيل المحلي:</strong> شحن مجاني لكافة مدن مصر للطلبات فوق 500 ج.م. يستغرق التوصيل من 3 إلى 5 أيام عمل.</p>
                            <p style="margin-top: 8px;"><strong>سياسة الاستبدال والاسترجاع:</strong> نقبل الترجيع المجاني غير المشروط خلال 7 أيام من استلام الشحنة، شريطة أن تكون القطعة في حالتها الأصلية وبطاقتها المرفقة لم تزل.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Bind interaction logic for new template HTML:
    // Gallery Thumbnails Click
    const thumbs = productDetailLayout.querySelectorAll('.thumbnail-btn');
    const mainImg = productDetailLayout.querySelector('#main-product-img');
    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            thumbs.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            
            const idx = thumb.dataset.index;
            mainImg.style.opacity = '0';
            setTimeout(() => {
                mainImg.src = product.images[idx];
                mainImg.style.opacity = '1';
            }, 150);
        });
    });

    // Stepper logic
    let qtyVal = 1;
    const stepperVal = productDetailLayout.querySelector('#stepper-val');
    const btnInc = productDetailLayout.querySelector('#stepper-inc');
    const btnDec = productDetailLayout.querySelector('#stepper-dec');

    btnInc.addEventListener('click', () => {
        qtyVal++;
        stepperVal.textContent = qtyVal;
    });

    btnDec.addEventListener('click', () => {
        if (qtyVal > 1) {
            qtyVal--;
            stepperVal.textContent = qtyVal;
        }
    });

    // Wishlist Toggle
    const wishlistBtn = productDetailLayout.querySelector('#detail-wishlist-trigger');
    wishlistBtn.addEventListener('click', () => {
        wishlistBtn.classList.toggle('active');
        if (wishlistBtn.classList.contains('active')) {
            showToast('تمت إضافة المنتج إلى قائمة المفضلة.');
        } else {
            showToast('تم إزالة المنتج من قائمة المفضلة.', 'error');
        }
    });

    // Accordions triggers
    const accordions = productDetailLayout.querySelectorAll('.accordion-item');
    accordions.forEach(item => {
        const trigger = item.querySelector('.accordion-trigger');
        const content = item.querySelector('.accordion-content');
        trigger.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close other accordions
            accordions.forEach(acc => {
                acc.classList.remove('active');
                acc.querySelector('.accordion-content').style.maxHeight = '0';
            });

            if (!isActive) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });

    // Add To Cart Action inside detail
    const detailAddBtn = productDetailLayout.querySelector('#detail-add-to-cart');
    detailAddBtn.addEventListener('click', () => {
        const selectedColor = productDetailLayout.querySelector('input[name="color-select"]:checked').value;
        const selectedSize = productDetailLayout.querySelector('input[name="size-select"]:checked').value;
        
        addToCart(product.id, selectedColor, selectedSize, qtyVal);
        closeProductDetail();
    });

    // Open detail layout view overlay
    productDetailView.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Push state to browser history for native back-button experience
    history.pushState({ view: 'product-detail', id: productId }, '', `#product-${productId}`);
}

function closeProductDetail() {
    productDetailView.classList.remove('open');
    if (!cartDrawer.classList.contains('open')) {
        document.body.style.overflow = '';
    }
    // Clean up url hash if relevant
    if (window.location.hash.startsWith('#product-')) {
        history.pushState({ view: 'catalog' }, '', window.location.pathname);
    }
}

// Window Popstate Listener for Back Navigation
window.addEventListener('popstate', (e) => {
    if (e.state && e.state.view === 'product-detail') {
        openProductDetail(e.state.id);
    } else {
        closeProductDetail();
    }
});

// Shortcut function for size guide toggler button
function toggleSizeGuideAccordion() {
    const acc = document.getElementById('size-guide-accordion');
    if (acc) {
        const content = acc.querySelector('.accordion-content');
        const isActive = acc.classList.contains('active');
        
        if (!isActive) {
            // Close others
            const accordions = document.querySelectorAll('.accordion-item');
            accordions.forEach(a => {
                a.classList.remove('active');
                a.querySelector('.accordion-content').style.maxHeight = '0';
            });
            
            acc.classList.add('active');
            content.style.maxHeight = content.scrollHeight + 'px';
            acc.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
}
window.toggleSizeGuideAccordion = toggleSizeGuideAccordion;

// 10. HORIZONTAL SCROLL FOR LOOKBOOK
function setupLookbookScroll() {
    const scrollContainer = document.getElementById('lookbook-scroll');
    if (!scrollContainer) return;

    let isDown = false;
    let startX;
    let scrollLeft;

    scrollContainer.addEventListener('mousedown', (e) => {
        isDown = true;
        scrollContainer.classList.add('active');
        startX = e.pageX - scrollContainer.offsetLeft;
        scrollLeft = scrollContainer.scrollLeft;
    });

    scrollContainer.addEventListener('mouseleave', () => {
        isDown = false;
        scrollContainer.classList.remove('active');
    });

    scrollContainer.addEventListener('mouseup', () => {
        isDown = false;
        scrollContainer.classList.remove('active');
    });

    scrollContainer.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - scrollContainer.offsetLeft;
        const walk = (x - startX) * 2; // scroll speed factor
        scrollContainer.scrollLeft = scrollLeft - walk;
    });
}
