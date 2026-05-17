
// ===============================
// Get Cart From Local Storage
// ===============================
let cart = JSON.parse(localStorage.getItem("cart")) || [];


// ===============================
// Save Cart
// ===============================
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}


// ===============================
// Update Cart Count In Navbar
// ===============================
function updateCartCount() {

    let countElement = document.querySelector(".count");

    if (countElement) {

        let totalQuantity = 0;

        cart.forEach(item => {
            totalQuantity += item.quantity;
        });

        countElement.innerText = totalQuantity;
    }
}


// ===============================
// Add To Cart
// ===============================
function addToCart(product) {

    let existingProduct = cart.find(item => item.id === product.id);

    if (existingProduct) {

        existingProduct.quantity += 1;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            time:product.time
        });
    }

    saveCart();

    alert(product.name + " Added To Cart");
}


// ===============================
// Remove Product
// ===============================
function removeFromCart(productId) {

    cart = cart.filter(item => item.id !== productId);

    saveCart();

    displayCartItems();
}


// ===============================
// Increase Quantity
// ===============================
function increaseQuantity(productId) {

    let product = cart.find(item => item.id === productId);

    if (product) {

        product.quantity++;

        saveCart();

        displayCartItems();
    }
}


// ===============================
// Decrease Quantity
// ===============================
function decreaseQuantity(productId) {

    let product = cart.find(item => item.id === productId);

    if (product) {

        if (product.quantity > 1) {

            product.quantity--;

        } else {

            removeFromCart(productId);

            return;
        }

        saveCart();

        displayCartItems();
    }
}


// ===============================
// Clear Cart
// ===============================
function clearCart() {

    cart = [];

    saveCart();

    displayCartItems();
}


// ===============================
// Calculate Total Price
// ===============================
function calculateTotal() {

    let total = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;
    });

    return total;
}


// ===============================
// Display Cart Items In Cart.html
// ===============================
function displayCartItems() {

    let cartContainer = document.querySelector(".cart-items");

    let totalContainer = document.querySelector(".total-price");

    if (!cartContainer) return;

    cartContainer.innerHTML = "";

    // Empty Cart
    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <tr>
                <td colspan="5">
                    Your Cart Is Empty
                </td>
            </tr>
        `;

        totalContainer.innerHTML = "0 EGP";

        return;
    }

    // Display Products
    cart.forEach(item => {

        cartContainer.innerHTML += `

            <tr>

                <td>${item.name}</td>

                <td>${item.price} EGP</td>
                <td>${item.time} Min</td>

                <td>

                    <button onclick="decreaseQuantity('${item.id}')">
                        -
                    </button>

                    ${item.quantity}

                    <button onclick="increaseQuantity('${item.id}')">
                        +
                    </button>

                </td>

                <td>
                    ${item.price * item.quantity} EGP
                </td>

                <td>

                    <button onclick="removeFromCart('${item.id}')">

                        <i class="fa fa-trash"></i>

                    </button>

                </td>

            </tr>
        `;
    });

    // Total Price
    totalContainer.innerHTML = calculateTotal() + " EGP";
}


// ===============================
// Load Data When Page Opens
// ===============================
window.onload = function () {

    updateCartCount();

    displayCartItems();
};