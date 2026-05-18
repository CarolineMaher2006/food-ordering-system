// =========================
// Load UserCart
// =========================
let UserCart = getUserCart();
function getUserCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}
// =========================
// Render Order Summary
// =========================
function renderOrderSummary() {

    let container = document.getElementById("orderSummary");
    let totalEl = document.getElementById("orderTotal");

    if (!container) return;

    container.innerHTML = "";

    let total = 0;

    UserCart.forEach(item => {

        total += item.price * item.quantity;

        container.innerHTML += `
            <div style="margin-bottom:10px;">
                <strong>${item.name}</strong><br>
                ${item.quantity} x ${item.price} = ${item.price * item.quantity} EGP
            </div>
        `;
    });

    totalEl.innerText = "Total: " + total + " EGP";
}
function getEstimatedTime() {
    if (UserCart.length === 0) return 0;

    return Math.max(...UserCart.map(item => item.time || 0));
}
function isValidEgyptianPhone(phone) {
    return /^(010|011|012|015)\d{8}$/.test(phone);
}

// =========================
// Place Order
// =========================
function placeOrder() {

    let fullName = document.getElementById("fullName").value;
    let phone = document.getElementById("phone").value;
    let tableNumber = document.getElementById("tableNumber").value;
    let notes = document.getElementById("notes").value;

    if (UserCart.length === 0) {
        alert("UserCart is empty!");
        return;
    }

    if (!fullName || !phone || !tableNumber) {
        alert("Please fill all required fields!");
        return;
    }
    if(!isValidEgyptianPhone(phone))
    {
        alert("Please Enter Valid Phone Number!");
        return;
    }

    let order = {
        customer: {
            fullName,
            phone,
            tableNumber,
            notes
        },
        items: UserCart,
        estimatedTime: getEstimatedTime(),
        total: UserCart.reduce((sum, i) => sum + i.price * i.quantity, 0),
        date: new Date()
    };

    // Save order
    localStorage.setItem("lastOrder", JSON.stringify(order));

    // Clear UserCart
    localStorage.removeItem("cart");

    alert("Order placed successfully!");

    // Redirect to game page
    window.location.href = "Game.html";
}


// =========================
// Init page
// =========================
window.onload = function () {
    renderOrderSummary();
};