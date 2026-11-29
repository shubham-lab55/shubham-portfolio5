// ===================================
// TECHNOVA PRODUCT DATABASE
// ===================================

const products = [
    {
        id: 1,
        name: "Nova Smartphone",
        category: "phones",
        price: 24999,
        description: "Powerful performance with a stunning display.",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80",
        badge: "Popular"
    },
    {
        id: 2,
        name: "Pro Laptop",
        category: "laptops",
        price: 64999,
        description: "Built for productivity, creativity and performance.",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=80",
        badge: "Featured"
    },
    {
        id: 3,
        name: "Wireless Headphones",
        category: "audio",
        price: 4999,
        description: "Immersive sound and comfortable listening.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",
        badge: "New"
    },
    {
        id: 4,
        name: "Smart Watch",
        category: "accessories",
        price: 3499,
        description: "Smart features designed for everyday life.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
        badge: "Trending"
    },
    {
        id: 5,
        name: "Gaming Laptop",
        category: "laptops",
        price: 79999,
        description: "High performance for gaming and heavy workloads.",
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=700&q=80",
        badge: "Performance"
    },
    {
        id: 6,
        name: "Wireless Earbuds",
        category: "audio",
        price: 2299,
        description: "Compact design with crisp everyday audio.",
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf?auto=format&fit=crop&w=700&q=80",
        badge: "Popular"
    },
    {
        id: 7,
        name: "Premium Smartphone",
        category: "phones",
        price: 45999,
        description: "Premium camera and powerful next-gen performance.",
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=700&q=80",
        badge: "Premium"
    },
    {
        id: 8,
        name: "Mechanical Keyboard",
        category: "accessories",
        price: 2999,
        description: "Tactile typing with a clean modern design.",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=80",
        badge: "Essential"
    }
];


// ===================================
// ELEMENTS
// ===================================

const productGrid = document.getElementById("product-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const categoryCards = document.querySelectorAll(".category-card");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");

const cartButton = document.getElementById("cart-button");
const cartPanel = document.getElementById("cart-panel");
const cartOverlay = document.getElementById("cart-overlay");
const closeCartButton = document.getElementById("close-cart");

const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const checkoutButton = document.getElementById("checkout-button");

const toast = document.getElementById("toast");

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");


// ===================================
// STATE
// ===================================

let selectedCategory = "all";
let searchTerm = "";

let cart = JSON.parse(localStorage.getItem("technovaCart")) || [];


// ===================================
// RENDER PRODUCTS
// ===================================

function renderProducts() {

    let filtered = products.filter(product => {

        const categoryMatch =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        const searchMatch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);

        return categoryMatch && searchMatch;

    });


    // SORT
    const sortValue = sortSelect.value;

    if (sortValue === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sortValue === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (sortValue === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }


    // EMPTY STATE
    document.getElementById("no-products").style.display =
        filtered.length === 0 ? "block" : "none";


    // DISPLAY
    productGrid.innerHTML = filtered.map(product => `

        <article class="product-card">

            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

                <span class="product-badge">
                    ${product.badge}
                </span>

            </div>

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p class="product-description">
                    ${product.description}
                </p>

                <div class="product-bottom">

                    <span class="product-price">
                        ₹${product.price.toLocaleString("en-IN")}
                    </span>

                    <button
                        class="add-button"
                        data-id="${product.id}"
                        aria-label="Add ${product.name} to cart"
                    >
                        +
                    </button>

                </div>

            </div>

        </article>

    `).join("");

}


// ===================================
// CATEGORY FILTERS
// ===================================

function setCategory(category) {

    selectedCategory = category;

    filterButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.category === category
        );

    });

    renderProducts();

}


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        setCategory(button.dataset.category);

    });

});


categoryCards.forEach(card => {

    card.addEventListener("click", () => {

        setCategory(card.dataset.category);

        document.getElementById("products").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// ===================================
// SEARCH
// ===================================

searchInput.addEventListener("input", () => {

    searchTerm = searchInput.value.trim().toLowerCase();

    renderProducts();

});


// ===================================
// SORT
// ===================================

sortSelect.addEventListener("change", renderProducts);


// ===================================
// ADD TO CART
// ===================================

productGrid.addEventListener("click", event => {

    const button = event.target.closest(".add-button");

    if (!button) return;

    const id = Number(button.dataset.id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id,
            quantity: 1
        });
    }

    saveCart();
    renderCart();

    showToast("Added to your bag");

});


// ===================================
// SAVE CART
// ===================================

function saveCart() {

    localStorage.setItem("technovaCart", JSON.stringify(cart));

}


// ===================================
// RENDER CART
// ===================================

function renderCart() {

    let count = 0;
    let total = 0;

    cart.forEach(item => {

        const product = products.find(p => p.id === item.id);

        if (!product) return;

        count += item.quantity;
        total += product.price * item.quantity;

    });

    cartCount.textContent = count;

    cartTotal.textContent = `₹${total.toLocaleString("en-IN")}`;

    if (cart.length === 0) {

        cartItemsContainer.innerHTML = `
            <p class="empty-cart">Your bag is empty.</p>
        `;

        return;

    }

    cartItemsContainer.innerHTML = cart.map(item => {

        const product = products.find(p => p.id === item.id);

        if (!product) return "";

        return `

            <div class="cart-item">

                <div class="cart-item-info">

                    <h3>${product.name}</h3>

                    <p>₹${product.price.toLocaleString("en-IN")}</p>

                </div>

                <div class="quantity-controls">

                    <button
                        data-action="decrease"
                        data-id="${product.id}"
                    >−</button>

                    <span>${item.quantity}</span>

                    <button
                        data-action="increase"
                        data-id="${product.id}"
                    >+</button>

                </div>

            </div>

        `;

    }).join("");

}


// ===================================
// QUANTITY CONTROLS
// ===================================

cartItemsContainer.addEventListener("click", event => {

    const button = event.target.closest("button");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    const item = cart.find(p => p.id === id);

    if (!item) return;

    if (action === "increase") {
        item.quantity++;
    }

    if (action === "decrease") {

        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(p => p.id !== id);
        }

    }

    saveCart();
    renderCart();

});


// ===================================
// CART DRAWER
// ===================================

function openCart() {

    cartPanel.classList.add("active");
    cartOverlay.classList.add("active");

    document.body.style.overflow = "hidden";

}

function closeCart() {

    cartPanel.classList.remove("active");
    cartOverlay.classList.remove("active");

    document.body.style.overflow = "";

}

cartButton.addEventListener("click", openCart);

closeCartButton.addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);


// ===================================
// DEMO CHECKOUT
// ===================================

checkoutButton.addEventListener("click", () => {

    if (cart.length === 0) {

        showToast("Your bag is empty");

        return;

    }

    showToast("Demo checkout completed!");

    cart = [];

    saveCart();
    renderCart();
    closeCart();

});


// ===================================
// TOAST
// ===================================

let toastTimer;

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


// ===================================
// MOBILE NAV
// ===================================

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("open");

});

navMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("open");

    });

});


// ===================================
// FOOTER
// ===================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ===================================
// INITIALIZE
// ===================================

renderProducts();
renderCart();