const products = [
    { id: 1, name: "Dumbbells", price: 1000, emoji: "🏋️‍♂️" },
    { id: 2, name: "Olympic Barbell", price: 8200, emoji: "🦾" },
    { id: 3, name: "Kettlebell", price: 1700, emoji: "🔔" },
    { id: 4, name: "Resistance Bands", price: 850, emoji: "🎗️" },
    { id: 5, name: "Boxing Gloves", price: 1500, emoji: "🥊" },
    { id: 6, name: "Adjustable Bench", price: 5800, emoji: "🧘" }
];

let cart = [];

const productGrid = document.getElementById('product-grid');
const cartItemsList = document.getElementById('cart-items-list');
const emptyMsg = document.getElementById('empty-cart-msg');
const cartSummary = document.getElementById('cart-summary');
const cartTotalLabel = document.getElementById('cart-total');
const cartBadge = document.getElementById('cart-count');

function renderProducts() {
    productGrid.innerHTML = products.map(product => {
        const isInCart = cart.find(item => item.id === product.id);
        return `
            <div class="product-card">
                <span class="emoji-img">${product.emoji}</span>
                <h3>${product.name}</h3>
                <p class="price">₱${product.price.toLocaleString()}</p>
                <button 
                    class="add-btn" 
                    onclick="addToCart(${product.id})" 
                    ${isInCart ? 'disabled' : ''}>
                    ${isInCart ? 'Already in Cart' : 'Add to Cart'}
                </button>
            </div>
        `;
    }).join('');
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push({ ...product, quantity: 1 });
        updateUI();
    }
}

function updateQuantity(id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            updateUI();
        }
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateUI();
}

function clearCart() {
    cart = [];
    updateUI();
}

function updateUI() {
    if (cart.length === 0) {
        cartItemsList.innerHTML = '';
        emptyMsg.classList.remove('hidden');
        cartSummary.classList.add('hidden');
    } else {
        emptyMsg.classList.add('hidden');
        cartSummary.classList.remove('hidden');
        
        cartItemsList.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-header">
                    <strong>${item.name}</strong>
                    <span>₱${(item.price * item.quantity).toLocaleString()}</span>
                </div>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-link" onclick="removeFromCart(${item.id})">Remove Entirely</button>
            </div>
        `).join('');
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);

    cartTotalLabel.innerText = `₱${total.toLocaleString()}`;
    cartBadge.innerText = totalQty;
    document.getElementById('total-qty').innerText = totalQty;

    renderProducts();
}

function checkout() {
    alert("🚀 Order Placed! Get ready to sweat.");
    console.log("Order Processed:", cart);
    clearCart();
}

renderProducts();