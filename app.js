/* ==========================================================================
   ATELIER DE L'ÉTHER - Core Application Scripts
   ========================================================================== */

// 1. Product Database
const PRODUCTS = [
    {
        id: 1,
        name: "L'Imperméable Trench",
        category: "outerwear",
        price: 89000,
        priceFormatted: "¥89,000",
        img: "assets/product_coat.png",
        desc: "上質なピュアウールを贅沢に使用したドレープトレンチコート。優雅なオーバーサイズシルエットでありながら、構築的なショルダーラインがモダンな緊張感を生み出します。ベルトでウエストマークすることで、より彫刻的なフォルムもお楽しみいただけます。",
        materials: "表地：オーガニックウール 85%、ポリアミド 15% <br>裏地：ビスコース 100%<br>ドライクリーニングのみ。アイロンは低温であて布をしてご使用ください。",
        sizes: ["S", "M", "L"],
        colors: [
            { name: "Ecru", hex: "#E6DFD5" },
            { name: "Noir", hex: "#1A1A1A" }
        ]
    },
    {
        id: 2,
        name: "Le Sac Carré",
        category: "accessories",
        price: 48000,
        priceFormatted: "¥48,000",
        img: "assets/product_bag.png",
        desc: "一切の無駄を削ぎ落とした本革のミニマルショルダーバッグ。直線で構成されたソリッドなフォルムが、スタイル全体を引き締めます。調節可能なショルダーストラップ、隠しマグネット式フラップ開閉、インナーポケットが付属。",
        materials: "表地：イタリア製カーフレザー 100%<br>裏地：オーガニックコットンスエード 100%<br>天然皮革のため、水分や摩擦に注意し、定期的な革用クリームでのケアを推奨します。",
        sizes: ["OS"],
        colors: [
            { name: "Noir", hex: "#1A1A1A" },
            { name: "Cacao", hex: "#4E3629" }
        ]
    },
    {
        id: 3,
        name: "La Chemise Oversize",
        category: "shirts",
        price: 24000,
        priceFormatted: "¥24,000",
        img: "assets/product_shirt.png",
        desc: "オーガニックリネンと上質なコットンの混紡素材を使用したオーバーサイズシャツ。洗うたびに肌に馴染み、豊かな風合いを醸し出します。背面の深めのセンタータックと、ドロップショルダーがリラックスした優雅さを演出。",
        materials: "オーガニックリネン 60%、オーガニックコットン 40%<br>天然シェルボタン仕様<br>液温は40℃を限度とし、洗濯機で非常に弱い洗濯ができます。日陰のつり干しをしてください。",
        sizes: ["S", "M", "L"],
        colors: [
            { name: "Blanc", hex: "#FDFDFD" },
            { name: "Sage", hex: "#A8B5A2" }
        ]
    },
    {
        id: 4,
        name: "Bottines Chelsea",
        category: "shoes",
        price: 56000,
        priceFormatted: "¥56,000",
        img: "assets/product_boots.png",
        desc: "ミニマリズムを追求した上質なカウハイドレザーのチェルシーブーツ。足首に吸い付くようなすっきりとしたシャフトと、ボリューム感のあるクレープソールが絶妙なバランス。履き込むほどに味わい深いシワと艶が生まれます。",
        materials: "アッパー：プレミアムフルグレインカウレザー 100%<br>ソール：天然クレープソール 100%<br>湿気を避け、形を整えて風通しの良い日陰で保管してください。",
        sizes: ["37", "38", "39", "40"],
        colors: [
            { name: "Noir", hex: "#1A1A1A" }
        ]
    },
    {
        id: 5,
        name: "Manteau Double Breasted",
        category: "outerwear",
        price: 98000,
        priceFormatted: "¥98,000",
        img: "assets/product_coat.png",
        desc: "クラシックなダブルブレスト仕様のシグネチャーウールコート。ゆったりとしたコクーンシルエットと深めのVネックラインが、モダンなレイヤードスタイルを叶えます。重さを感じさせないライトな仕立てが特徴。",
        materials: "表地：カシミヤ 20%、ラムウール 80%<br>裏地：キュプラ 100%<br>ドライクリーニングのみ対応。",
        sizes: ["S", "M", "L"],
        colors: [
            { name: "Noir", hex: "#1A1A1A" }
        ]
    },
    {
        id: 6,
        name: "Le Sac Cabas",
        category: "accessories",
        price: 38000,
        priceFormatted: "¥38,000",
        img: "assets/product_bag.png",
        desc: "大容量でソフトな風合いのレザートートバッグ。肩掛けしやすいフラットな幅広ハンドルと、内側の取り外し可能なジップ付きレザーポーチが魅力。日常使いからビジネストリップまで幅広くカバーします。",
        materials: "表地：スプリットスエードレザー 100%<br>ポーチ：カーフレザー 100%<br>摩擦による色移りにご注意ください。",
        sizes: ["OS"],
        colors: [
            { name: "Cacao", hex: "#4E3629" },
            { name: "Taupe", hex: "#8A7968" }
        ]
    }
];

// Shopping Cart State
let cart = [];

// Selected Modal Product State
let activeModalProduct = null;
let activeModalSize = "";
let activeModalColor = "";

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
    // Render Products Grid
    renderProducts(PRODUCTS);

    // Initialize Lucide Icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Set up Event Listeners
    initEventListeners();
});

// 2. Render Products
function renderProducts(productsList) {
    const grid = document.getElementById("product-grid-container");
    if (!grid) return;

    grid.innerHTML = productsList.map(product => {
        return `
            <div class="product-card show" data-id="${product.id}" data-category="${product.category}">
                <div class="product-img-box">
                    <img src="${product.img}" alt="${product.name}" class="product-img" loading="lazy">
                    <div class="quick-add-overlay">
                        <button class="quick-add-btn" data-id="${product.id}">QUICK VIEW</button>
                    </div>
                </div>
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-name">${product.name}</h3>
                    <span class="product-price">${product.priceFormatted}</span>
                </div>
            </div>
        `;
    }).join("");

    // Re-bind quick view buttons inside the cards
    document.querySelectorAll(".quick-add-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = parseInt(btn.getAttribute("data-id"));
            openProductModal(id);
        });
    });

    // Make whole card clickable for details
    document.querySelectorAll(".product-card").forEach(card => {
        card.addEventListener("click", () => {
            const id = parseInt(card.getAttribute("data-id"));
            openProductModal(id);
        });
    });
}

// 3. Event Listeners Setup
function initEventListeners() {
    // Header scroll background change
    const header = document.querySelector(".main-header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // Category Filtering
    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const category = btn.getAttribute("data-category");
            filterProductsByCategory(category);
        });
    });

    // Cart Drawer Toggle
    const cartToggleBtn = document.getElementById("cart-toggle-btn");
    const closeCartBtn = document.getElementById("close-cart-btn");
    const cartDrawer = document.getElementById("cart-drawer");
    const cartContinue = document.getElementById("cart-continue-shopping");

    const openCart = () => cartDrawer.classList.add("active");
    const closeCart = () => cartDrawer.classList.remove("active");

    if (cartToggleBtn) cartToggleBtn.addEventListener("click", openCart);
    if (closeCartBtn) closeCartBtn.addEventListener("click", closeCart);
    if (cartContinue) cartContinue.addEventListener("click", (e) => { e.preventDefault(); closeCart(); });
    
    // Close cart when clicking outside drawer
    if (cartDrawer) {
        cartDrawer.addEventListener("click", (e) => {
            if (e.target === cartDrawer) {
                closeCart();
            }
        });
    }

    // Mobile Navigation Menu Toggle
    const menuToggleBtn = document.getElementById("menu-toggle-btn");
    const closeMenuBtn = document.getElementById("close-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");

    if (menuToggleBtn && mobileMenu) {
        menuToggleBtn.addEventListener("click", () => mobileMenu.classList.add("active"));
    }
    if (closeMenuBtn && mobileMenu) {
        closeMenuBtn.addEventListener("click", () => mobileMenu.classList.remove("active"));
    }
    // Close mobile nav on link click
    document.querySelectorAll(".mobile-link").forEach(link => {
        link.addEventListener("click", () => {
            if (mobileMenu) mobileMenu.classList.remove("active");
        });
    });

    // Search Overlay Toggle
    const searchBtn = document.getElementById("search-btn");
    const closeSearchBtn = document.getElementById("close-search-btn");
    const searchOverlay = document.getElementById("search-overlay");
    const searchInput = document.getElementById("search-input");

    if (searchBtn && searchOverlay) {
        searchBtn.addEventListener("click", () => {
            searchOverlay.classList.add("active");
            setTimeout(() => {
                if (searchInput) searchInput.focus();
            }, 100);
        });
    }
    if (closeSearchBtn && searchOverlay) {
        closeSearchBtn.addEventListener("click", () => searchOverlay.classList.remove("active"));
    }

    // Modal Close
    const closeModalBtn = document.getElementById("close-modal-btn");
    const productModal = document.getElementById("product-modal");
    
    const closeModal = () => {
        if (productModal) productModal.classList.remove("active");
    };

    if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
    if (productModal) {
        productModal.addEventListener("click", (e) => {
            if (e.target === productModal) {
                closeModal();
            }
        });
    }

    // Esc Key closes all overlays
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeCart();
            closeModal();
            if (searchOverlay) searchOverlay.classList.remove("active");
            if (mobileMenu) mobileMenu.classList.remove("active");
        }
    });

    // Accordion Toggle
    const accordionHeader = document.querySelector(".accordion-header");
    const accordionContent = document.querySelector(".accordion-content");
    if (accordionHeader && accordionContent) {
        accordionHeader.addEventListener("click", () => {
            accordionHeader.classList.toggle("active");
            if (accordionHeader.classList.contains("active")) {
                accordionContent.style.maxHeight = accordionContent.scrollHeight + "px";
            } else {
                accordionContent.style.maxHeight = "0";
            }
        });
    }

    // Modal Size Selector Click binding
    const sizeSelectors = document.querySelector(".size-selectors");
    if (sizeSelectors) {
        sizeSelectors.addEventListener("click", (e) => {
            const btn = e.target.closest(".size-btn");
            if (!btn) return;
            
            document.querySelectorAll(".size-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            activeModalSize = btn.getAttribute("data-size");
            const sizeValText = document.getElementById("size-val");
            if (sizeValText) sizeValText.textContent = activeModalSize;
        });
    }

    // Modal Color Swatch Click binding
    const colorSwatches = document.querySelector(".color-swatches");
    if (colorSwatches) {
        colorSwatches.addEventListener("click", (e) => {
            const swatch = e.target.closest(".color-swatch");
            if (!swatch) return;
            
            document.querySelectorAll(".color-swatch").forEach(s => s.classList.remove("active"));
            swatch.classList.add("active");
            
            activeModalColor = swatch.getAttribute("title");
            const colorValText = document.getElementById("color-val");
            if (colorValText) colorValText.textContent = activeModalColor;
        });
    }

    // Modal Add To Bag click
    const modalAddToBagBtn = document.getElementById("modal-add-to-cart-btn");
    if (modalAddToBagBtn) {
        modalAddToBagBtn.addEventListener("click", () => {
            if (!activeModalProduct) return;
            
            addToCart(activeModalProduct, activeModalSize, activeModalColor);
            closeModal();
            openCart(); // Show shopping bag drawer directly
        });
    }

    // Newsletter form submit
    const newsletterForm = document.getElementById("newsletter-form");
    const newsletterSuccess = document.getElementById("newsletter-success");
    if (newsletterForm && newsletterSuccess) {
        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const emailInput = document.getElementById("newsletter-email");
            if (emailInput && emailInput.value) {
                newsletterForm.style.display = "none";
                newsletterSuccess.classList.add("active");
                showToast("ニュースレターの購読が完了しました", "check");
            }
        });
    }
}

// 4. Filter products using CSS transitions
function filterProductsByCategory(category) {
    const cards = document.querySelectorAll(".product-card");
    cards.forEach(card => {
        const itemCategory = card.getAttribute("data-category");
        if (category === "all" || itemCategory === category) {
            card.classList.remove("hide");
            card.classList.add("show");
        } else {
            card.classList.remove("show");
            card.classList.add("hide");
        }
    });
}

// 5. Open Product Detail Modal
function openProductModal(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    activeModalProduct = product;
    activeModalSize = product.sizes[0];
    activeModalColor = product.colors[0].name;

    // Update modal DOM
    const modalImg = document.getElementById("modal-product-img");
    const modalCat = document.getElementById("modal-product-category");
    const modalName = document.getElementById("modal-product-name");
    const modalPrice = document.getElementById("modal-product-price");
    const modalDesc = document.getElementById("modal-product-desc");
    const colorValText = document.getElementById("color-val");
    const sizeValText = document.getElementById("size-val");
    const colorSwatchesContainer = document.querySelector(".color-swatches");
    const sizeSelectorsContainer = document.querySelector(".size-selectors");
    const accordionContent = document.querySelector(".accordion-content");
    const accordionHeader = document.querySelector(".accordion-header");

    if (modalImg) {
        modalImg.src = product.img;
        modalImg.alt = product.name;
    }
    if (modalCat) modalCat.textContent = product.category;
    if (modalName) modalName.textContent = product.name;
    if (modalPrice) modalPrice.textContent = product.priceFormatted;
    if (modalDesc) modalDesc.textContent = product.desc;
    if (colorValText) colorValText.textContent = activeModalColor;
    if (sizeValText) sizeValText.textContent = activeModalSize;

    // Materials and Care accordion reset
    if (accordionContent) {
        accordionContent.innerHTML = `<p>${product.materials}</p>`;
        accordionContent.style.maxHeight = "0";
    }
    if (accordionHeader) {
        accordionHeader.classList.remove("active");
    }

    // Render Color Swatches
    if (colorSwatchesContainer) {
        colorSwatchesContainer.innerHTML = product.colors.map((color, index) => {
            const isActive = index === 0 ? "active" : "";
            return `<button class="color-swatch ${isActive}" style="background-color: ${color.hex};" title="${color.name}"></button>`;
        }).join("");
    }

    // Render Size Buttons
    if (sizeSelectorsContainer) {
        sizeSelectorsContainer.innerHTML = product.sizes.map((size, index) => {
            const isActive = index === 0 ? "active" : "";
            return `<button class="size-btn ${isActive}" data-size="${size}">${size}</button>`;
        }).join("");
    }

    // Open Modal Overlay
    const productModal = document.getElementById("product-modal");
    if (productModal) {
        productModal.classList.add("active");
    }
}

// 6. Add to Cart Logic
function addToCart(product, size, color) {
    // Check if duplicate item exists
    const duplicate = cart.find(item => item.id === product.id && item.size === size && item.color === color);

    if (duplicate) {
        duplicate.qty += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            priceFormatted: product.priceFormatted,
            img: product.img,
            size: size,
            color: color,
            qty: 1
        });
    }

    // Update Cart UI
    updateCartUI();
    showToast(`${product.name} をショッピングバッグに追加しました`, "shopping-bag");
}

// 7. Update Cart UI (drawer items, quantities, totals, badge)
function updateCartUI() {
    const cartItemsContainer = document.getElementById("cart-items-container");
    const cartDrawerCount = document.getElementById("cart-drawer-count");
    const cartBadgeCount = document.getElementById("cart-badge-count");
    const cartSubtotal = document.getElementById("cart-subtotal");
    const cartFooter = document.getElementById("cart-footer");

    if (!cartItemsContainer) return;

    // Total quantity calculation
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

    // Update Badge
    if (cartBadgeCount) {
        cartBadgeCount.textContent = totalQty;
        // Bounce animation on badge
        cartBadgeCount.classList.remove("pop");
        void cartBadgeCount.offsetWidth; // trigger reflow
        cartBadgeCount.classList.add("pop");
    }
    if (cartDrawerCount) cartDrawerCount.textContent = totalQty;

    // If empty
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty-message">
                <i data-lucide="shopping-bag" class="empty-icon"></i>
                <p>ショッピングバッグは空です。</p>
                <a href="#collections" class="btn btn-outline" id="cart-continue-shopping-inner">買い物を続ける</a>
            </div>
        `;
        if (cartFooter) cartFooter.classList.remove("show");

        const cartContinueInner = document.getElementById("cart-continue-shopping-inner");
        if (cartContinueInner) {
            cartContinueInner.addEventListener("click", (e) => {
                e.preventDefault();
                document.getElementById("cart-drawer").classList.remove("active");
            });
        }
        
        if (window.lucide) window.lucide.createIcons();
        return;
    }

    // If not empty, show footer
    if (cartFooter) cartFooter.classList.add("show");

    // Render items
    cartItemsContainer.innerHTML = cart.map((item, index) => {
        return `
            <div class="cart-item">
                <div class="cart-item-img">
                    <img src="${item.img}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-meta">
                        <h4 class="cart-item-title">${item.name}</h4>
                        <span class="cart-item-variant">Size: ${item.size} / Color: ${item.color}</span>
                        <span class="cart-item-price">${item.priceFormatted}</span>
                    </div>
                    <div class="cart-item-actions">
                        <div class="quantity-selector">
                            <button class="qty-btn qty-minus" data-index="${index}">&minus;</button>
                            <span class="qty-val">${item.qty}</span>
                            <button class="qty-btn qty-plus" data-index="${index}">&plus;</button>
                        </div>
                        <button class="cart-item-remove-btn" data-index="${index}">REMOVE</button>
                    </div>
                </div>
            </div>
        `;
    }).join("");

    // Calculate subtotal
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    if (cartSubtotal) {
        cartSubtotal.textContent = `¥${subtotal.toLocaleString()}`;
    }

    // Bind item quantities / removal events
    document.querySelectorAll(".qty-minus").forEach(btn => {
        btn.addEventListener("click", () => {
            const index = parseInt(btn.getAttribute("data-index"));
            if (cart[index].qty > 1) {
                cart[index].qty -= 1;
                updateCartUI();
            } else {
                // If quantity drops to 0, remove it
                cart.splice(index, 1);
                updateCartUI();
            }
        });
    });

    document.querySelectorAll(".qty-plus").forEach(btn => {
        btn.addEventListener("click", () => {
            const index = parseInt(btn.getAttribute("data-index"));
            cart[index].qty += 1;
            updateCartUI();
        });
    });

    document.querySelectorAll(".cart-item-remove-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const index = parseInt(btn.getAttribute("data-index"));
            const removedItemName = cart[index].name;
            cart.splice(index, 1);
            updateCartUI();
            showToast(`${removedItemName} を削除しました`, "info");
        });
    });

    if (window.lucide) window.lucide.createIcons();
}

// 8. Custom Toast System
function showToast(message, iconName = "check") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `
        <i data-lucide="${iconName}" class="toast-icon"></i>
        <span class="toast-message">${message}</span>
    `;

    container.appendChild(toast);

    if (window.lucide) window.lucide.createIcons();

    // Fade out after 3 seconds
    setTimeout(() => {
        toast.classList.add("fade-out");
        toast.addEventListener("animationend", () => {
            toast.remove();
        });
    }, 2800);
}
