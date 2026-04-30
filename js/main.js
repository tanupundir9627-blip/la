/**
 * LuxeAura Jewelry - Main JavaScript Engine
 * Handles products, cart, wishlist, filters, animations, and sliders.
 */

// --- PRODUCT DATA (Mock) ---
const products = [
    {
        id: 1,
        name: "Celestial Diamond Solitaire",
        category: "rings",
        price: 2450,
        originalPrice: 2900,
        rating: 5,
        reviews: 128,
        image: "images/hero-ring.png",
        hoverImage: "images/hero-banner.png",
        metal: "platinum",
        stone: "diamond",
        badge: "new",
        isFeatured: true
    },
    {
        id: 2,
        name: "Ethereal Gold Pendant",
        category: "necklaces",
        price: 1200,
        rating: 4.8,
        reviews: 94,
        image: "images/hero-necklace.png",
        hoverImage: "images/product-earrings.png",
        metal: "gold",
        stone: "none",
        badge: "best",
        isFeatured: true
    },
    {
        id: 3,
        name: "Midnight Sparkle Bracelet",
        category: "bracelets",
        price: 850,
        originalPrice: 1100,
        rating: 4.9,
        reviews: 76,
        image: "images/hero-bracelet.png",
        hoverImage: "images/hero-ring.png",
        metal: "gold",
        stone: "diamond",
        badge: "sale",
        isFeatured: true
    },
    {
        id: 4,
        name: "Luminous Pearl Drops",
        category: "earrings",
        price: 650,
        rating: 5,
        reviews: 52,
        image: "images/product-earrings.png",
        hoverImage: "images/hero-necklace.png",
        metal: "silver",
        stone: "pearl",
        badge: "",
        isFeatured: true
    },
    {
        id: 5,
        name: "Royal Sapphire Halo Ring",
        category: "rings",
        price: 3200,
        rating: 4.9,
        reviews: 43,
        image: "images/hero-ring.png",
        hoverImage: "images/hero-banner.png",
        metal: "gold",
        stone: "sapphire",
        badge: "best",
        isFeatured: false
    },
    {
        id: 6,
        name: "Eternal Gold Bangle",
        category: "bracelets",
        price: 950,
        rating: 4.7,
        reviews: 112,
        image: "images/hero-bracelet.png",
        hoverImage: "images/hero-necklace.png",
        metal: "gold",
        stone: "none",
        badge: "",
        isFeatured: false
    },
    {
        id: 7,
        name: "Emerald Horizon Necklace",
        category: "necklaces",
        price: 1800,
        rating: 5,
        reviews: 29,
        image: "images/hero-necklace.png",
        hoverImage: "images/product-earrings.png",
        metal: "gold",
        stone: "emerald",
        badge: "new",
        isFeatured: false
    },
    {
        id: 8,
        name: "Classic Diamond Studs",
        category: "earrings",
        price: 1500,
        rating: 4.8,
        reviews: 210,
        image: "images/product-earrings.png",
        hoverImage: "images/hero-ring.png",
        metal: "platinum",
        stone: "diamond",
        badge: "best",
        isFeatured: false
    },
    {
        id: 9,
        name: "Rose Gold Knot Ring",
        category: "rings",
        price: 450,
        rating: 4.7,
        reviews: 88,
        image: "images/hero-ring.png",
        hoverImage: "images/hero-banner.png",
        metal: "rose-gold",
        stone: "none",
        badge: "sale",
        isFeatured: false
    },
    {
        id: 10,
        name: "Modernist Silver Choker",
        category: "necklaces",
        price: 350,
        rating: 4.5,
        reviews: 67,
        image: "images/hero-necklace.png",
        hoverImage: "images/hero-bracelet.png",
        metal: "silver",
        stone: "none",
        badge: "",
        isFeatured: false
    },
    {
        id: 11,
        name: "Ruby Grace Earrings",
        category: "earrings",
        price: 2100,
        rating: 5,
        reviews: 18,
        image: "images/product-earrings.png",
        hoverImage: "images/hero-necklace.png",
        metal: "gold",
        stone: "ruby",
        badge: "new",
        isFeatured: false
    },
    {
        id: 12,
        name: "Infinity Tennis Bracelet",
        category: "bracelets",
        price: 4500,
        rating: 5,
        reviews: 31,
        image: "images/hero-bracelet.png",
        hoverImage: "images/hero-ring.png",
        metal: "platinum",
        stone: "diamond",
        badge: "best",
        isFeatured: false
    }
];

// --- STATE MANAGEMENT ---
let cart = JSON.parse(localStorage.getItem('luxeaura_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('luxeaura_wishlist')) || [];

// --- UTILITIES ---
const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
};

const showToast = (message) => {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    if (toast && toastMessage) {
        toastMessage.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    }
};

const updateBadges = () => {
    document.querySelectorAll('.cart-count').forEach(el => el.textContent = cart.reduce((acc, item) => acc + item.quantity, 0));
    document.querySelectorAll('.wishlist-count').forEach(el => el.textContent = wishlist.length);
};

// --- CORE FUNCTIONS ---

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    if (window.scrollY > 500) {
        backToTop?.classList.add('show');
    } else {
        backToTop?.classList.remove('show');
    }
});

// Mobile Menu
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');
mobileToggle?.addEventListener('click', () => {
    navLinks?.classList.toggle('open');
    mobileToggle.classList.toggle('active');
});

// Search Overlay
const searchToggle = document.getElementById('searchToggle');
const searchOverlay = document.getElementById('searchOverlay');
const searchClose = document.getElementById('searchClose');
searchToggle?.addEventListener('click', () => searchOverlay?.classList.add('active'));
searchClose?.addEventListener('click', () => searchOverlay?.classList.remove('active'));

// Hero Slider
const initHeroSlider = () => {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    if (slides.length === 0) return;

    let currentSlide = 0;
    const nextSlide = () => {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    };

    let slideInterval = setInterval(nextSlide, 6000);

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            clearInterval(slideInterval);
            slides[currentSlide].classList.remove('active');
            dots[currentSlide].classList.remove('active');
            currentSlide = index;
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
            slideInterval = setInterval(nextSlide, 6000);
        });
    });
};

// Render Products (Grid)
const createProductCard = (product) => {
    const isWishlisted = wishlist.includes(product.id);
    return `
        <div class="product-card fade-in">
            <div class="product-img-wrap">
                <a href="product.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.name}" class="product-img-main">
                    <img src="${product.hoverImage}" alt="${product.name}" class="product-img-hover">
                </a>
                ${product.badge ? `<span class="product-badge badge-${product.badge}">${product.badge}</span>` : ''}
                <div class="product-actions">
                    <button class="product-action-btn ${isWishlisted ? 'wishlisted' : ''}" onclick="toggleWishlist(${product.id})" title="Add to Wishlist">
                        <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                    <button class="product-action-btn" onclick="addToCart(${product.id})" title="Add to Cart">
                        <i class="fas fa-shopping-bag"></i>
                    </button>
                    <a href="product.html?id=${product.id}" class="product-action-btn" title="Quick View">
                        <i class="fas fa-eye"></i>
                    </a>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name"><a href="product.html?id=${product.id}">${product.name}</a></h3>
                <div class="product-price">
                    <span class="current">${formatCurrency(product.price)}</span>
                    ${product.originalPrice ? `<span class="original">${formatCurrency(product.originalPrice)}</span>` : ''}
                </div>
                <div class="product-rating">
                    <span class="stars">${'★'.repeat(Math.floor(product.rating))}${product.rating % 1 !== 0 ? '½' : ''}</span>
                    <span class="count">(${product.reviews})</span>
                </div>
                <button class="product-add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `;
};

const renderProducts = (containerId, productList) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = productList.map(p => createProductCard(p)).join('');
    
    // Trigger fade-in animation
    setTimeout(() => {
        container.querySelectorAll('.fade-in').forEach((el, i) => {
            setTimeout(() => el.classList.add('visible'), i * 100);
        });
    }, 50);
};

// --- CART LOGIC ---
window.addToCart = (productId, quantity = 1) => {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);
    
    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }
    
    localStorage.setItem('luxeaura_cart', JSON.stringify(cart));
    updateBadges();
    showToast(`${product.name} added to cart!`);
    if (window.location.pathname.includes('cart.html')) renderCart();
};

window.removeFromCart = (productId) => {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('luxeaura_cart', JSON.stringify(cart));
    updateBadges();
    if (window.location.pathname.includes('cart.html')) renderCart();
};

window.updateQty = (productId, delta) => {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('luxeaura_cart', JSON.stringify(cart));
            updateBadges();
            if (window.location.pathname.includes('cart.html')) renderCart();
        }
    }
};

// --- WISHLIST LOGIC ---
window.toggleWishlist = (productId) => {
    const index = wishlist.indexOf(productId);
    const product = products.find(p => p.id === productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast(`Removed from wishlist`);
    } else {
        wishlist.push(productId);
        showToast(`Added to wishlist!`);
    }
    
    localStorage.setItem('luxeaura_wishlist', JSON.stringify(wishlist));
    updateBadges();
    
    // Update UI on shop page without full re-render
    const btns = document.querySelectorAll(`[onclick="toggleWishlist(${productId})"]`);
    btns.forEach(btn => {
        btn.classList.toggle('wishlisted');
        const icon = btn.querySelector('i');
        if (icon) {
            icon.classList.toggle('fas');
            icon.classList.toggle('far');
        }
    });

    if (window.location.pathname.includes('product.html')) {
        const detailBtn = document.getElementById('addToWishlistDetail');
        if (detailBtn) {
            detailBtn.querySelector('i').className = wishlist.includes(productId) ? 'fas fa-heart' : 'far fa-heart';
        }
    }
};

// --- PAGE SPECIFIC INIT ---

// Home Page
const initHomePage = () => {
    renderProducts('featuredProducts', products.filter(p => p.isFeatured));
    initHeroSlider();
    
    // Testimonial logic
    const track = document.getElementById('testimonialsTrack');
    const nextBtn = document.getElementById('nextTestimonial');
    const prevBtn = document.getElementById('prevTestimonial');
    if (!track) return;

    let index = 0;
    const move = () => {
        const cardWidth = track.querySelector('.testimonial-card').offsetWidth + 20;
        track.style.transform = `translateX(-${index * cardWidth}px)`;
    };

    nextBtn?.addEventListener('click', () => {
        index = (index + 1) % 4; // adjust 4 based on card count
        move();
    });

    prevBtn?.addEventListener('click', () => {
        index = (index - 1 + 4) % 4;
        move();
    });
};

// Shop Page
const initShopPage = () => {
    const shopGrid = document.getElementById('shopProducts');
    if (!shopGrid) return;

    let filtered = [...products];
    
    const applyFilters = () => {
        const cats = Array.from(document.querySelectorAll('.filter-cat:checked')).map(cb => cb.value);
        const prices = Array.from(document.querySelectorAll('.filter-price:checked')).map(cb => cb.value);
        const metals = Array.from(document.querySelectorAll('.filter-metal:checked')).map(cb => cb.value);
        const stones = Array.from(document.querySelectorAll('.filter-stone:checked')).map(cb => cb.value);
        const sort = document.getElementById('sortSelect').value;

        filtered = products.filter(p => {
            const catMatch = cats.length === 0 || cats.includes(p.category);
            const metalMatch = metals.length === 0 || metals.includes(p.metal);
            const stoneMatch = stones.length === 0 || stones.includes(p.stone);
            
            let priceMatch = prices.length === 0;
            if (!priceMatch) {
                priceMatch = prices.some(range => {
                    const [min, max] = range.split('-').map(Number);
                    return p.price >= min && p.price <= max;
                });
            }

            return catMatch && metalMatch && stoneMatch && priceMatch;
        });

        // Sorting
        if (sort === 'price-low') filtered.sort((a,b) => a.price - b.price);
        if (sort === 'price-high') filtered.sort((a,b) => b.price - a.price);
        if (sort === 'rating') filtered.sort((a,b) => b.rating - a.rating);
        if (sort === 'newest') filtered.sort((a,b) => b.id - a.id);

        renderProducts('shopProducts', filtered);
        document.getElementById('resultsCount').textContent = `Showing ${filtered.length} products`;
    };

    // Event Listeners
    document.querySelectorAll('.shop-sidebar input, #sortSelect').forEach(el => {
        el.addEventListener('change', applyFilters);
    });

    document.getElementById('clearFilters')?.addEventListener('click', () => {
        document.querySelectorAll('.shop-sidebar input:checked').forEach(cb => cb.checked = false);
        applyFilters();
    });

    // Handle URL params
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('cat');
    if (catParam) {
        const cb = document.querySelector(`.filter-cat[value="${catParam}"]`);
        if (cb) cb.checked = true;
    }
    
    applyFilters();
};

// Product Detail Page
const initProductPage = () => {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id')) || 1;
    const product = products.find(p => p.id === id);
    if (!product) return;

    // Update Detail Info
    document.getElementById('detailName').textContent = product.name;
    document.getElementById('mainImage').src = product.image;
    document.querySelector('.detail-price').innerHTML = `${formatCurrency(product.price)} ${product.originalPrice ? `<span class="original">${formatCurrency(product.originalPrice)}</span>` : ''}`;
    document.getElementById('breadcrumbProduct').textContent = product.name;
    document.querySelector('.product-category').textContent = `${product.category.charAt(0).toUpperCase() + product.category.slice(1)} Collection`;
    
    // Gallery Thumbs
    const thumbs = document.querySelectorAll('.gallery-thumb');
    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            thumbs.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            document.getElementById('mainImage').src = thumb.dataset.img;
        });
    });

    // Wishlist Button State
    const wishlistBtn = document.getElementById('addToWishlistDetail');
    if (wishlistBtn) {
        wishlistBtn.querySelector('i').className = wishlist.includes(product.id) ? 'fas fa-heart' : 'far fa-heart';
        wishlistBtn.onclick = () => toggleWishlist(product.id);
    }

    // Add to cart detail
    document.getElementById('addToCartDetail')?.addEventListener('click', () => {
        addToCart(product.id);
    });

    // Size Selection
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Related Products
    renderProducts('relatedProducts', products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4));
};

// Cart Page
const renderCart = () => {
    const list = document.getElementById('cartItemsList');
    const layout = document.getElementById('cartContent');
    const empty = document.getElementById('emptyCartMessage');
    
    if (!list) return;

    if (cart.length === 0) {
        layout.style.display = 'none';
        empty.style.display = 'block';
        return;
    }

    layout.style.display = 'grid';
    empty.style.display = 'none';

    let html = '';
    let total = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        html += `
            <tr>
                <td>
                    <div class="cart-item-info">
                        <div class="cart-item-img"><img src="${item.image}" alt="${item.name}"></div>
                        <div>
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-meta">Metal: ${item.metal}</div>
                        </div>
                    </div>
                </td>
                <td>${formatCurrency(item.price)}</td>
                <td>
                    <div class="qty-control">
                        <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                    </div>
                </td>
                <td>${formatCurrency(subtotal)}</td>
                <td><span class="cart-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></span></td>
            </tr>
        `;
    });

    list.innerHTML = html;
    document.getElementById('cartSubtotal').textContent = formatCurrency(total);
    document.getElementById('cartTotal').textContent = formatCurrency(total);
};

const initCartPage = () => {
    renderCart();

    const checkoutBtn = document.getElementById('checkoutBtn');
    const backBtn = document.getElementById('backToCartBtn');
    const cartSection = document.getElementById('cartContent');
    const checkoutSection = document.getElementById('checkoutSection');
    const placeOrderBtn = document.getElementById('placeOrderBtn');

    checkoutBtn?.addEventListener('click', () => {
        cartSection.style.display = 'none';
        checkoutSection.style.display = 'block';
        window.scrollTo(0, 0);
        
        // Render mini summary
        const summaryCont = document.getElementById('checkoutItems');
        if (summaryCont) {
            summaryCont.innerHTML = cart.map(item => `
                <div class="summary-row">
                    <span>${item.name} (x${item.quantity})</span>
                    <span>${formatCurrency(item.price * item.quantity)}</span>
                </div>
            `).join('');
            
            const total = cart.reduce((acc, i) => acc + (i.price * i.quantity), 0);
            document.querySelectorAll('.finalTotal').forEach(el => el.textContent = formatCurrency(total));
        }
    });

    backBtn?.addEventListener('click', () => {
        cartSection.style.display = 'grid';
        checkoutSection.style.display = 'none';
        window.scrollTo(0, 0);
    });

    placeOrderBtn?.addEventListener('click', () => {
        showToast("Order placed successfully! Thank you for choosing LuxeAura.");
        cart = [];
        localStorage.setItem('luxeaura_cart', JSON.stringify(cart));
        updateBadges();
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 3000);
    });

    document.getElementById('clearCartBtn')?.addEventListener('click', () => {
        if (confirm("Are you sure you want to clear your cart?")) {
            cart = [];
            localStorage.setItem('luxeaura_cart', JSON.stringify(cart));
            updateBadges();
            renderCart();
        }
    });
};

// --- GLOBAL INIT ---
document.addEventListener('DOMContentLoaded', () => {
    updateBadges();
    
    // Page detection
    const path = window.location.pathname;
    if (path.includes('index.html') || path === '/' || path.endsWith('/')) initHomePage();
    if (path.includes('shop.html')) initShopPage();
    if (path.includes('product.html')) initProductPage();
    if (path.includes('cart.html')) initCartPage();

    // Generic animations (Intersection Observer)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right').forEach(el => observer.observe(el));

    // Newsletter
    document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast("Thank you for subscribing to our newsletter!");
        e.target.reset();
    });

    // Contact form
    document.getElementById('contactForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast("Message sent! We'll get back to you shortly.");
        e.target.reset();
    });

    // Back to top
    document.getElementById('backToTop')?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Initialize Chatbot Widget
    const initChatbot = () => {
        const chatContainer = document.createElement('div');
        chatContainer.id = 'chatbot-widget';
        chatContainer.innerHTML = `
            <div id="chatbot-window" class="chatbot-window">
                <iframe
                    src="https://www.chatbase.co/chatbot-iframe/ylNeWu1Rl8S4PtBRqWtVY"
                    width="100%"
                    style="height: 100%; border: none;"
                    frameborder="0"
                    allow="microphone"
                ></iframe>
                <button id="chatbot-close" class="chatbot-close" title="Close Chat"><i class="fas fa-times"></i></button>
            </div>
            <button id="chatbot-toggle" class="chatbot-toggle" title="Chat with us">
                <i class="fas fa-comment-dots"></i>
            </button>
        `;
        document.body.appendChild(chatContainer);

        const toggleBtn = document.getElementById('chatbot-toggle');
        const closeBtn = document.getElementById('chatbot-close');
        const chatWindow = document.getElementById('chatbot-window');

        toggleBtn.addEventListener('click', () => {
            chatWindow.classList.toggle('active');
        });

        closeBtn.addEventListener('click', () => {
            chatWindow.classList.remove('active');
        });
    };
    
    initChatbot();
});
