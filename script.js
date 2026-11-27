
// ==================================
// CREAM CASTLE - JAVASCRIPT
// ==================================

// Shopping Cart
let cartItems = [];

// Add to Cart Function
function addToCart(name, price) {

    let existingItem = cartItems.find(
        item => item.name === name
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cartItems.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();

    alert(name + " Ice Cream Added to Cart! 🍦");
}


// Update Cart Function
function updateCart() {

    let totalItems = 0;
    let totalAmount = 0;

    cartItems.forEach(item => {
        totalItems += item.quantity;
        totalAmount += item.price * item.quantity;
    });

    document.getElementById("cart-count").innerText =
        totalItems;

    return {
        totalItems: totalItems,
        totalAmount: totalAmount
    };
}


// View Cart Function
function viewCart() {

    if (cartItems.length === 0) {
        alert("Your Shopping Cart is Empty! 🍨");
        return;
    }

    let message = "🍦 CREAM CASTLE CART 🍦\n\n";

    cartItems.forEach((item, index) => {

        message +=
            (index + 1) + ". " +
            item.name +
            "\nPrice: ₹" + item.price +
            "\nQuantity: " + item.quantity +
            "\nSubtotal: ₹" +
            (item.price * item.quantity) +
            "\n\n";

    });

    let totals = updateCart();

    message += "Total Items: " + totals.totalItems;
    message += "\nTotal Amount: ₹" + totals.totalAmount;

    alert(message);
}


// Increase Quantity
function increaseQuantity(name) {

    let item = cartItems.find(
        product => product.name === name
    );

    if (item) {
        item.quantity++;
        updateCart();
    }
}


// Decrease Quantity
function decreaseQuantity(name) {

    let item = cartItems.find(
        product => product.name === name
    );

    if (item) {

        item.quantity--;

        if (item.quantity <= 0) {
            removeItem(name);
        } else {
            updateCart();
        }
    }
}


// Remove Product
function removeItem(name) {

    cartItems = cartItems.filter(
        item => item.name !== name
    );

    updateCart();

    alert(name + " Removed from Cart!");
}


// Clear Cart
function clearCart() {

    if (cartItems.length === 0) {
        alert("Your Cart is Already Empty!");
        return;
    }

    cartItems = [];

    updateCart();

    alert("Your Cart has been Cleared! ❤️");
}

