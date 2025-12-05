/* ========================================
   Aetherium - Luxury Umbrella Brand
   JavaScript
   ======================================== */

// 產品資料
const products = [
    {
        id: 1,
        name: "The Westminster",
        subtitle: "經典紳士系列",
        price: 28800,
        image: "images/Gemini_Generated_Image_k0ka61k0ka61k0ka.png",
        tag: "經典款",
        description: "靈感源自英國國會大廈的莊嚴與永恆，The Westminster 是 Aetherium 最具代表性的經典之作。採用百年黑檀木手工雕琢傘柄，搭配頂級防潑水傘面，專為追求極致品味的紳士打造。",
        features: [
            "傘柄材質：非洲黑檀木",
            "傘面材質：日本高密度防潑水布料",
            "骨架：16骨碳纖維結構",
            "直徑：105cm",
            "收納長度：88cm",
            "重量：520g",
            "附贈皮革傘套"
        ]
    },
    {
        id: 2,
        name: "The Mayfair",
        subtitle: "都會雅致系列",
        price: 32800,
        image: "images/Gemini_Generated_Image_h6ro5lh6ro5lh6ro.png",
        tag: "人氣推薦",
        description: "以倫敦最優雅的梅菲爾區為名，The Mayfair 完美融合了傳統工藝與現代美學。選用珍稀花梨木與黃銅配件，每一個細節都彰顯著低調奢華的都會氣質。",
        features: [
            "傘柄材質：緬甸花梨木",
            "傘面材質：義大利頂級防水絲緞",
            "骨架：24骨不鏽鋼結構",
            "直徑：110cm",
            "收納長度：92cm",
            "重量：580g",
            "附贈手工縫製皮革傘套"
        ]
    },
    {
        id: 3,
        name: "The Kensington",
        subtitle: "皇家尊榮系列",
        price: 45800,
        image: "images/Gemini_Generated_Image_igpd1ligpd1ligpd.png",
        tag: "限量珍藏",
        description: "向肯辛頓宮的皇室風範致敬，The Kensington 是 Aetherium 最頂級的作品。採用極為稀有的紫檀木，由資深工匠耗時三個月純手工打造，全球限量發行。",
        features: [
            "傘柄材質：印度紫檀木",
            "傘面材質：瑞士高科技奈米防水布料",
            "骨架：鈦合金骨架",
            "直徑：115cm",
            "收納長度：95cm",
            "重量：480g",
            "附贈頂級皮革收納箱",
            "終身保固服務"
        ]
    },
    {
        id: 4,
        name: "The Chelsea",
        subtitle: "藝術家系列",
        price: 26800,
        image: "images/Gemini_Generated_Image_g0guc9g0guc9g0gu.png",
        tag: "新品上市",
        description: "獻給熱愛生活美學的靈魂，The Chelsea 以切爾西藝術區的創意精神為靈感。溫潤的胡桃木傘柄配上深邃的午夜藍傘面，是品味與個性的完美展現。",
        features: [
            "傘柄材質：美國黑胡桃木",
            "傘面材質：法國高織密防水布料",
            "骨架：16骨玻璃纖維結構",
            "直徑：102cm",
            "收納長度：85cm",
            "重量：450g",
            "附贈布質傘袋"
        ]
    },
    {
        id: 5,
        name: "The Belgravia",
        subtitle: "名流社交系列",
        price: 38800,
        image: "images/Gemini_Generated_Image_p8f4mqp8f4mqp8f4.png",
        tag: "獨家設計",
        description: "專為社交場合設計的 The Belgravia，以貝爾格萊維亞區的上流社會為藍本。優雅的象牙白配色與玫瑰金細節，讓您在任何場合都能成為焦點。",
        features: [
            "傘柄材質：楓木鑲嵌玫瑰金",
            "傘面材質：日本頂級防潑水緞面",
            "骨架：20骨不鏽鋼結構",
            "直徑：108cm",
            "收納長度：90cm",
            "重量：550g",
            "附贈絲絨傘套"
        ]
    },
    {
        id: 6,
        name: "The Knightsbridge",
        subtitle: "商務菁英系列",
        price: 35800,
        image: "images/Gemini_Generated_Image_nx5szanx5szanx5s.png",
        tag: "商務首選",
        description: "為商務菁英量身打造的 The Knightsbridge，結合了騎士橋區的優雅與專業形象。低調沉穩的設計，配合輕量化結構，是您商務旅途中的最佳夥伴。",
        features: [
            "傘柄材質：非洲烏木",
            "傘面材質：英國防水羊毛混紡",
            "骨架：碳纖維超輕量骨架",
            "直徑：100cm",
            "收納長度：82cm",
            "重量：380g",
            "附贈商務皮革傘套",
            "內建防風設計"
        ]
    }
];

// 購物車狀態
let cart = [];

// DOM 元素
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const productGrid = document.getElementById('productGrid');
const productModal = document.getElementById('productModal');
const modalClose = document.getElementById('modalClose');

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupEventListeners();
    setupHeroSlider();
    setupScrollEffects();
    loadCartFromStorage();
});

// 渲染產品
function renderProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <span class="product-tag">${product.tag}</span>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-subtitle">${product.subtitle}</p>
                <p class="product-price">NT$ ${product.price.toLocaleString()}</p>
            </div>
            <button class="quick-add-btn" data-id="${product.id}">加入購物車</button>
        </div>
    `).join('');

    // 綁定產品卡片事件
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.classList.contains('quick-add-btn')) {
                const productId = parseInt(card.dataset.id);
                openProductModal(productId);
            }
        });
    });

    // 綁定快速加入購物車按鈕
    document.querySelectorAll('.quick-add-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(btn.dataset.id);
            addToCart(productId, 1);
        });
    });
}

// 設置事件監聽器
function setupEventListeners() {
    // 購物車開關
    cartBtn.addEventListener('click', () => toggleCart(true));
    closeCart.addEventListener('click', () => toggleCart(false));
    cartOverlay.addEventListener('click', () => toggleCart(false));

    // Modal 關閉
    modalClose.addEventListener('click', closeProductModal);
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) closeProductModal();
    });

    // 數量選擇器
    document.getElementById('qtyMinus').addEventListener('click', () => {
        const input = document.getElementById('qtyInput');
        if (input.value > 1) input.value = parseInt(input.value) - 1;
    });

    document.getElementById('qtyPlus').addEventListener('click', () => {
        const input = document.getElementById('qtyInput');
        input.value = parseInt(input.value) + 1;
    });

    // 加入購物車按鈕（Modal 內）
    document.getElementById('addToCartBtn').addEventListener('click', () => {
        const productId = parseInt(productModal.dataset.productId);
        const quantity = parseInt(document.getElementById('qtyInput').value);
        addToCart(productId, quantity);
        closeProductModal();
    });

    // 結帳按鈕
    checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            showToast('感謝您的訂購！我們將盡快與您聯繫。');
            cart = [];
            saveCartToStorage();
            updateCartUI();
            toggleCart(false);
        }
    });

    // 聯繫表單
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('感謝您的訊息！我們會盡快回覆。');
        e.target.reset();
    });

    // 鍵盤事件
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            toggleCart(false);
            closeProductModal();
        }
    });
}

// 購物車開關
function toggleCart(show) {
    if (show) {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    } else {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// 打開產品詳情 Modal
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    productModal.dataset.productId = productId;
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalImage').alt = product.name;
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalPrice').textContent = `NT$ ${product.price.toLocaleString()}`;
    document.getElementById('modalDesc').textContent = product.description;
    document.getElementById('modalFeatures').innerHTML = `
        <ul>
            ${product.features.map(f => `<li>${f}</li>`).join('')}
        </ul>
    `;
    document.getElementById('qtyInput').value = 1;

    productModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// 關閉產品詳情 Modal
function closeProductModal() {
    productModal.classList.remove('active');
    document.body.style.overflow = '';
}

// 加入購物車
function addToCart(productId, quantity) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }

    saveCartToStorage();
    updateCartUI();
    showToast(`${product.name} 已加入購物車`);
}

// 從購物車移除
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartUI();
}

// 更新購物車數量
function updateCartQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCartToStorage();
            updateCartUI();
        }
    }
}

// 更新購物車 UI
function updateCartUI() {
    // 更新數量標籤
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // 更新購物車內容
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="cart-empty"><p>購物車是空的</p></div>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-price">NT$ ${item.price.toLocaleString()}</p>
                    <div class="cart-item-qty">
                        <button onclick="updateCartQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateCartQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">移除</button>
                </div>
            </div>
        `).join('');
    }

    // 更新總計
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `NT$ ${total.toLocaleString()}`;
}

// 儲存購物車到 localStorage
function saveCartToStorage() {
    localStorage.setItem('aetherium_cart', JSON.stringify(cart));
}

// 從 localStorage 載入購物車
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('aetherium_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// Hero 輪播
function setupHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    let currentSlide = 0;

    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 5000);
}

// 滾動效果
function setupScrollEffects() {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 平滑滾動到錨點
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 顯示通知
function showToast(message) {
    // 移除舊的 toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) existingToast.remove();

    // 創建新的 toast
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <div class="toast-content">
            <span class="toast-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
            </span>
            <span class="toast-message">${message}</span>
        </div>
    `;
    document.body.appendChild(toast);

    // 顯示動畫
    setTimeout(() => toast.classList.add('show'), 10);

    // 自動隱藏
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

// 行動版選單（可擴展）
document.getElementById('mobileMenuBtn').addEventListener('click', function() {
    // 這裡可以添加行動版選單邏輯
    this.classList.toggle('active');
});
