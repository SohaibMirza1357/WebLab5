// Wait for the DOM to fully load before running the script
document.addEventListener('DOMContentLoaded', () => {

    // --- DATA ---
    // Array to hold the products available in the shop
    const products = [
        { id: 1, name: 'Laptop', price: 1200.00 },
        { id: 2, name: 'Mouse', price: 25.50 },
        { id: 3, name: 'Keyboard', price: 75.00 },
        { id: 4, name: 'Monitor', price: 300.99 }
    ];

    // Array to hold the items in the shopping cart
    let cart = [];

    // --- REFERENCES TO DOM ELEMENTS ---
    const productList = document.getElementById('product-list');
    const cartItemsTableBody = document.querySelector('#cart-items tbody');
    const totalPriceElement = document.getElementById('total-price');

    // --- FUNCTIONS ---

    /**
     * Renders the products on the page.
     */
    function renderProducts() {
        // Loop through the products array and create HTML for each product
        products.forEach(product => {
            const productDiv = document.createElement('div');
            productDiv.className = 'product';
            productDiv.innerHTML = `
                <h3>${product.name}</h3>
                <p>Price: $${product.price.toFixed(2)}</p>
                <button onclick="addToCart('${product.name}', ${product.price})">Add to Cart</button>
            `;
            productList.appendChild(productDiv);
        });
    }

    /**
     * Adds an item to the cart or updates its quantity if it already exists.
     * @param {string} itemName - The name of the item.
     * @param {number} price - The price of the item.
     */
    window.addToCart = function(itemName, price) {
        // Exception Handling: Check for valid inputs
        try {
            if (typeof itemName !== 'string' || typeof price !== 'number' || price <= 0) {
                throw new Error("Invalid item data. Please try again.");
            }
            
            // Find if the item already exists in the cart
            const existingItem = cart.find(item => item.name === itemName);

            if (existingItem) {
                // If it exists, just increase the quantity
                existingItem.quantity++;
            } else {
                // If it's a new item, add it to the cart array
                cart.push({ name: itemName, price: price, quantity: 1 });
            }

            // After adding, re-render the cart to show the changes
            renderCart();

        } catch (error) {
            // Log the error for debugging and inform the user
            console.error("An error occurred in addToCart:", error.message);
            alert("Could not add item to cart. " + error.message);
        }
    };
    
    /**
     * Removes an item from the cart.
     * @param {string} itemName - The name of the item to remove.
     */
    window.removeFromCart = function(itemName) {
        // Filter out the item to be removed, creating a new array
        cart = cart.filter(item => item.name !== itemName);
        
        // Re-render the cart to reflect the removal
        renderCart();
    };

    /**
     * Renders the items in the cart table and calculates the total price.
     */
    function renderCart() {
        // Clear the current cart display to prevent duplication
        cartItemsTableBody.innerHTML = '';
        
        let total = 0;

        // Loop through each item in the cart
        cart.forEach(item => {
            // Calculate the total price for this specific item
            const itemTotal = item.price * item.quantity;
            total += itemTotal; // Add to the overall total

            // Create a new table row for the item
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.name}</td>
                <td>$${item.price.toFixed(2)}</td>
                <td>${item.quantity}</td>
                <td>$${itemTotal.toFixed(2)}</td>
                <td><button class="remove-btn" onclick="removeFromCart('${item.name}')">Remove</button></td>
            `;
            
            // Add the new row to the table
            cartItemsTableBody.appendChild(row);
        });

        // Update the total price displayed on the page
        totalPriceElement.textContent = total.toFixed(2);
    }

    // --- INITIALIZATION ---
    // Call the function to display the products when the page loads
    renderProducts();
});