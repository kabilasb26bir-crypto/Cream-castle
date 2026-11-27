
let totalAmount = 0;
let cartItems = [];

function addToCart(name, price) {
    cartItems.push({
        name: name,
        price: price
    });

    totalAmount += price;

    displayCart();

    alert(name + " Ice Cream Added to Cart!");
}

function displayCart() {
    let cartList = document.getElementById("cartItems");
    let total = document.getElementById("totalAmount");

    cartList.innerHTML = "";

    cartItems.forEach(function(item, index) {
        let li = document.createElement("li");

        li.textContent = (index + 1) + ". " +
                         item.name + " - ₹" + item.price;

        cartList.appendChild(li);
    });

    total.textContent = totalAmount;

    if (cartItems.length === 0) {
        cartList.innerHTML = "<li>No items added yet.</li>";
    }
}

function clearCart() {
    cartItems = [];
    totalAmount = 0;

    displayCart();

    alert("Your Cart Cleared Successfully!");
}
