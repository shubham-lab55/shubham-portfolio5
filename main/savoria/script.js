// ===============================
// SAVORIA MENU DATA
// ===============================

const menuItems = [
    {
        id: 1,
        name: "Classic Margherita",
        category: "main",
        price: 249,
        description: "Fresh mozzarella, basil and rich tomato sauce.",
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        name: "Crispy Garlic Bread",
        category: "starters",
        price: 149,
        description: "Toasted bread with garlic butter and herbs.",
        image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        name: "Creamy Alfredo Pasta",
        category: "main",
        price: 299,
        description: "Creamy sauce, parmesan and Italian herbs.",
        image: "https://images.unsplash.com/photo-1645112481342-4e7e4d2d6f5f?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        name: "Chocolate Lava Cake",
        category: "desserts",
        price: 179,
        description: "Warm chocolate cake with a soft molten center.",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e7c5c8a?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        name: "Garden Fresh Salad",
        category: "starters",
        price: 189,
        description: "Seasonal vegetables with a refreshing dressing.",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        name: "Signature Mocktail",
        category: "drinks",
        price: 129,
        description: "A refreshing blend of citrus and mint.",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd47?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 7,
        name: "Loaded Cheese Burger",
        category: "main",
        price: 279,
        description: "Juicy patty, cheese, fresh lettuce and house sauce.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 8,
        name: "French Fries",
        category: "starters",
        price: 119,
        description: "Golden crispy fries seasoned to perfection.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 9,
        name: "Berry Cheesecake",
        category: "desserts",
        price: 199,
        description: "Creamy cheesecake topped with sweet berries.",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80"
    }
];


// ===============================
// DOM ELEMENTS
// ===============================

const menuGrid = document.getElementById("menu-grid");
const filterButtons = document.querySelectorAll(".filter-btn");

const cartButton = document.getElementById("cart-button");
const cartPanel = document.getElementById("cart-panel");
const cartOverlay = document.getElementById("cart-overlay");
const closeCartButton = document.getElementById("close-cart");

const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

const checkoutButton = document.getElementById("checkout-btn");
const toast = document.getElementById("toast");

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");


// ===============================
// CART STATE
// ===============================

let cart = JSON.parse(localStorage.getItem("savoriaCart")) || [];


// ===============================
// DISPLAY MENU
// ===============================

function renderMenu(category = "all") {

    const filteredItems = category === "all"
        ? menuItems
        : menuItems.filter(item => item.category === category);

    menuGrid.innerHTML = filteredItems.map(item => `
        <article class="food-card">

            <div class="food-image">
                <img
                    src="${item.image}"
                    alt="${item.name}"
                    loading="lazy"
                >

                <span class="food-category">
                    ${item.category}
                </span>
            </div>

            <div class="food-content">

                <h3>${item.name}</h3>

                <p class="food-description">
                    ${item.description}
                </p>

                <div class="food-bottom">

                    <span class="food-price">
                        ₹${item.price}
                    </span>

                    <button
                        class="add-btn"
                        data-id="${item.id}"
                        aria-label="Add ${item.name} to cart"
                    >
                        +
                    </button>

                </div>

            </div>

        </article>
    `).join("");

}


// ===============================
// FILTER MENU
// ===============================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        renderMenu(button.dataset.filter);

    });

});


// ===============================
// ADD TO CART
// ===============================

menuGrid.addEventListener("click", event => {

    const button = event.target.closest(".add-btn");

    if (!button) return;

    const itemId = Number(button.dataset.id);

    const existingItem = cart.find(item => item.id === itemId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: itemId,
            quantity: 1
        });
    }

    saveCart();
    renderCart();

    showToast("Added to your cart");

});


// ===============================
// SAVE CART
// ===============================

function saveCart() {

    localStorage.setItem("savoriaCart", JSON.stringify(cart));

}


// ===============================
// RENDER CART
// ===============================

function renderCart() {

    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach(cartItem => {

        const product = menuItems.find(item => item.id === cartItem.id);

        if (!product) return;

        totalItems += cartItem.quantity;
        totalPrice += product.price * cartItem.quantity;

    });

    cartCount.textContent = totalItems;

    cartTotal.textContent = `₹${totalPrice}`;

    if (cart.length === 0) {

        cartItemsContainer.innerHTML = `
            <p class="empty-cart">Your cart is empty.</p>
        `;

        return;

    }

    cartItemsContainer.innerHTML = cart.map(cartItem => {

        const product = menuItems.find(item => item.id === cartItem.id);

        if (!product) return "";

        return `
            <div class="cart-item">

                <div class="cart-item-info">
                    <h3>${product.name}</h3>
                    <p>₹${product.price}</p>
                </div>

                <div class="quantity-controls">

                    <button data-action="decrease" data-id="${product.id}">
                        −
                    </button>

                    <span>${cartItem.quantity}</span>

                    <button data-action="increase" data-id="${product.id}">
                        +
                    </button>

                </div>

            </div>
        `;

    }).join("");

}


// ===============================
// CART QUANTITY
// ===============================

cartItemsContainer.addEventListener("click", event => {

    const button = event.target.closest("button");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    const item = cart.find(cartItem => cartItem.id === id);

    if (!item) return;

    if (action === "increase") {
        item.quantity++;
    }

    if (action === "decrease") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(cartItem => cartItem.id !== id);
        }
    }

    saveCart();
    renderCart();

});


// ===============================
// OPEN / CLOSE CART
// ===============================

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


// ===============================
// DEMO CHECKOUT
// ===============================

checkoutButton.addEventListener("click", () => {

    if (cart.length === 0) {
        showToast("Your cart is empty");
        return;
    }

    showToast("Demo order completed successfully!");

    cart = [];

    saveCart();
    renderCart();
    closeCart();

});


// ===============================
// TOAST NOTIFICATION
// ===============================

let toastTimeout;

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);

}


// ===============================
// MOBILE NAVIGATION
// ===============================

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("open");

});

navMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {
        navMenu.classList.remove("open");
    });

});


// ===============================
// FOOTER YEAR
// ===============================

document.getElementById("year").textContent = new Date().getFullYear();


// ===============================
// INITIALIZATION
// ===============================

renderMenu();
renderCart();