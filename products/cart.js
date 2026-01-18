// cart.js

document.addEventListener("DOMContentLoaded", function () {
    // Function to get cart from localStorage
    function getCart() {
        return JSON.parse(localStorage.getItem("cart")) || [];
    }

    // Function to save cart to localStorage
    function saveCart(cart) {
        localStorage.setItem("cart", JSON.stringify(cart));
    }

    // Function to add item to cart
    function addToCart(name, price, quantity = 1) {
        let cart = getCart();
        let existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({ name, price, quantity });
        }

        saveCart(cart);
        alert("Item added to cart!");
        updateCartLink(); // Update cart link when item is added
    }

    // Add event listeners to "Add to Cart" buttons
    document.querySelectorAll(".add-to-cart").forEach(button => {
        button.addEventListener("click", function (event) {
            event.preventDefault();
            let productContainer = this.closest(".product-details");
            let name = productContainer.querySelector("h1").innerText;
            let price = parseFloat(productContainer.querySelector("h4").innerText.replace("Rs.", ""));
            let quantity = parseInt(productContainer.querySelector(".quantity input").value);
            addToCart(name, price, quantity);
        });
    });

    // Function to update cart display on the cart page
    function updateCartPage() {
        let cartContainer = document.querySelector(".cart-items");
        if (!cartContainer) return; // Ensure function runs only on cart page
        
        let cart = getCart();
        cartContainer.innerHTML = "";
        let totalPrice = 0;

        if (cart.length === 0) {
            cartContainer.innerHTML = "<p>No items in cart</p>";
        } else {
            cart.forEach((item, index) => {
                let itemElement = document.createElement("div");
                itemElement.innerHTML = `
                    <p><strong>${item.name}</strong> - Rs. ${item.price} x ${item.quantity}</p>
                    <button class="remove-from-cart" data-index="${index}">Remove</button>
                `;
                cartContainer.appendChild(itemElement);
                totalPrice += item.price * item.quantity;
            });
            document.getElementById("total-price").innerText = totalPrice.toFixed(2);
        }

        // Add event listeners to remove buttons
        document.querySelectorAll(".remove-from-cart").forEach(button => {
            button.addEventListener("click", function () {
                let index = this.getAttribute("data-index");
                removeFromCart(index);
            });
        });
    }

    // Function to remove item from cart
    function removeFromCart(index) {
        let cart = getCart();
        cart.splice(index, 1);
        saveCart(cart);
        updateCartPage();
        updateCartLink(); // Update cart link when item is removed
    }

    // Function to update cart link count
    function updateCartLink() {
        let cart = getCart();
        let cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        let cartLink = document.querySelector("nav a[href='cart.html']");
        if (cartLink) {
            cartLink.innerText = `Cart (${cartCount})`;
        }
    }

    // Update cart page and cart link on load
    updateCartPage();
    updateCartLink();
});
