const items = [
    { id: 1, category: 'dog', name: 'Beaphar Lactol Puppy - 250G', image: 'image/dogfood2.png', price: 4800, description: 'Beaphar Lactol Puppy Milk is a complete food for orphaned puppies, or for puppies whose mother is unable to feed them. It can also be used as a supplement for pregnant or nursing bitches.' },
    { id: 2, category: 'dog', name: 'Canine Plus+® Original [Liver] 1.8kg', image: 'image/dogfood1.png', price: 2900, description: 'Canine Plus+ Original formula with liver flavor is a balanced nutritional diet for your dog. Packed with essential vitamins and minerals for optimal health.' },
    { id: 3, category: 'dog', name: 'Drools Puppy Dog Food Chicken and Egg 10Kg', image: 'image/dogfood3.png', price: 15000, description: 'Drools Puppy Food provides a balanced diet with chicken and egg protein for healthy growth. Includes DHA for brain development and antioxidants for immunity.' },
    { id: 4, category: 'dog', name: 'Eukanuba Puppy Small Breed 7.5Kg', image: 'image/dogfood4.png', price: 21700, description: 'Eukanuba Puppy Small Breed is formulated specifically for puppies of small breeds. Contains high-quality protein and DHA for optimal development and growth.' },
    { id: 5, category: 'dog', name: 'Pedigree Chicken & Vegetables 3Kg - Adult Dog', image: 'image/dogfood5.png', price: 4500, description: 'Pedigree Adult with Chicken & Vegetables provides complete nutrition for your adult dog. Made with high-quality ingredients for healthy digestion and strong muscles.' },
    { id: 6, category: 'dog', name: 'Royal Canin Maxi Puppy - 15KG', image: 'image/dogfood6.png', price: 38000, description: 'Royal Canin Maxi Puppy is designed for large breed puppies. Supports healthy bone development and provides balanced energy for controlled growth.' },

    { id: 7, category: 'cat', name: 'Whiskas Ocean Fish - 1.1kg', image: 'image/dogfood2.png', price: 4800, description: 'Whiskas Ocean Fish is a delicious meal for your adult cat. Rich in omega-3 fatty acids and essential nutrients for a healthy coat and overall wellbeing.' },
    { id: 8, category: 'cat', name: 'Purina ONE Adult Indoor Formula - 1.5kg', image: 'image/dogfood1.png', price: 2900, description: 'Purina ONE Indoor Formula is specifically designed for indoor cats. Helps control hairballs and maintains a healthy weight while providing complete nutrition.' },
    { id: 9, category: 'cat', name: 'Royal Canin Kitten - 2kg', image: 'image/dogfood3.png', price: 15000, description: 'Royal Canin Kitten provides the precise nutrition your kitten needs during its growth period. Contains proteins, vitamins, and minerals essential for development.' },
    { id: 10, category: 'cat', name: 'Meow Mix Original Choice - 2.8kg', image: 'image/dogfood4.png', price: 21700, description: 'Meow Mix Original Choice contains a perfect blend of proteins and nutrients that cats crave. Features a tasty mix of flavors cats love.' },
    { id: 11, category: 'cat', name: 'Friskies Surfin & Turfin Favorites - 1.4kg', image: 'image/dogfood5.png', price: 4500, description: 'Friskies Surfin & Turfin Favorites combines seafood and poultry flavors that cats love. Complete nutrition with a taste your cat won\'t be able to resist.' },
    { id: 12, category: 'cat', name: 'Iams Proactive Health Adult - 3kg', image: 'image/dogfood6.png', price: 38000, description: 'Iams Proactive Health Adult cat food is formulated to support healthy digestion, strong muscles, and a healthy heart with essential nutrients.' },

    { id: 13, category: 'bird', name: 'VitaKraft Premium Menu - 500g', image: 'image/dogfood2.png', price: 4800, description: 'VitaKraft Premium Menu is a balanced diet for canaries and other small birds. Enriched with vitamins and minerals for optimal health and beautiful plumage.' },
    { id: 14, category: 'bird', name: 'Kaytee Fiesta Parrot Food - 1kg', image: 'image/dogfood1.png', price: 2900, description: 'Kaytee Fiesta is a nutritionally fortified gourmet diet for parrots. Contains a variety of shapes, textures, and colors for maximum bird enjoyment.' },
    { id: 15, category: 'bird', name: 'Hartz Parakeet Diet - 900g', image: 'image/dogfood3.png', price: 15000, description: 'Hartz Parakeet Diet is a nutritious blend of seeds and grains specifically formulated for parakeets. Enriched with essential vitamins for feather health.' },
    { id: 16, category: 'bird', name: 'ZuPreem FruitBlend - 800g', image: 'image/dogfood4.png', price: 21700, description: 'ZuPreem FruitBlend provides essential nutrition with the flavor variety of real fruit. Perfect for medium-sized birds including cockatiels and lovebirds.' },
    { id: 17, category: 'bird', name: 'Lafeber\'s Nutri-Berries - 300g', image: 'image/dogfood5.png', price: 4500, description: 'Lafeber\'s Nutri-Berries combine the nutrition of pellets with the foraging fun of seeds. Made with non-GMO ingredients for optimal bird health.' },
    { id: 18, category: 'bird', name: 'Pennington Premium Blend - 2kg', image: 'image/dogfood6.png', price: 38000, description: 'Pennington Premium Blend is a quality seed mix for wild birds. Attracts a variety of songbirds with a nutritious blend of seeds, grains, and nuts.' },

    { id: 19, category: 'accessories', name: 'Adjustable Pet Collar - Medium', image: 'image/dogfood2.png', price: 4800, description: 'High-quality adjustable collar made from durable nylon. Suitable for medium-sized dogs and cats with comfortable padding and secure buckle.' },
    { id: 20, category: 'accessories', name: 'Retractable Dog Leash - 5m', image: 'image/dogfood1.png', price: 2900, description: 'Premium retractable leash with 5-meter extension. Features a comfortable grip handle and one-button brake and lock system for safe walks.' },
    { id: 21, category: 'accessories', name: 'Pet Grooming Brush Set', image: 'image/dogfood3.png', price: 15000, description: 'Complete grooming set for dogs and cats. Includes slicker brush, bristle brush, and de-shedding tool for professional-quality grooming at home.' },
    { id: 22, category: 'accessories', name: 'Deluxe Bird Cage - Large', image: 'image/dogfood4.png', price: 21700, description: 'Spacious bird cage suitable for medium to large birds. Includes multiple perches, feeding cups, and easy-clean removable bottom tray.' },
    { id: 23, category: 'accessories', name: 'Plush Pet Bed - Small', image: 'image/dogfood5.png', price: 4500, description: 'Cozy plush bed for small pets. Features soft, machine-washable cover and non-slip bottom for secure placement on any floor surface.' },
    { id: 24, category: 'accessories', name: 'Automatic Pet Feeder', image: 'image/dogfood6.png', price: 38000, description: 'Programmable pet feeder for cats and dogs. Schedule up to 5 meals a day with portion control. Includes backup battery system for reliable operation.' },
];

let cart = [];
let currentProductId = null;

function renderItems(items) {
    const categories = {
        dog: document.getElementById('dog'),
        cat: document.getElementById('cat'),
        bird: document.getElementById('bird'),
        accessories: document.getElementById('accessories')
    };

    Object.values(categories).forEach(category => category.innerHTML = '');
    
    items.forEach(item => {
        const product = document.createElement('div');
        product.className = 'product';
        product.setAttribute('data-id', item.id);
        product.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <h2>${item.name}</h2>
            <p>Rs ${item.price.toFixed(2)}</p>
        `;
        
        product.addEventListener('click', () => openProductPopup(item.id));
        
        if (categories[item.category]) {
            categories[item.category].appendChild(product);
        }
    });
}

function openProductPopup(productId) {
    const product = items.find(item => item.id === productId);
    if (!product) return;
    
    currentProductId = productId;
    
    document.getElementById('popup-image').src = product.image;
    document.getElementById('popup-name').textContent = product.name;
    document.getElementById('popup-price').textContent = product.price.toFixed(2);
    document.getElementById('popup-description').textContent = product.description;
    
    document.getElementById('product-popup').style.display = 'flex';
}

function closeProductPopup() {
    document.getElementById('product-popup').style.display = 'none';
    currentProductId = null;
}

function toggleCart() {
    const cartOverlay = document.getElementById('cart-overlay');
    if (cartOverlay.style.display === 'flex') {
        cartOverlay.style.display = 'none';
    } else {
        renderCart();
        cartOverlay.style.display = 'flex';
    }
}

function addToCartFromPopup(productId) {
    const product = items.find(item => item.id === productId);
    if (!product) return;
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }
    
    updateCartCount();
    closeProductPopup();
    
    // Show confirmation
    alert(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCart();
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is empty</p>';
        document.getElementById('cart-total').textContent = '0.00';
        return;
    }
    
    let total = 0;
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        cartItem.innerHTML = `
            <div>
                <p>${item.name}</p>
                <p>Rs ${item.price.toFixed(2)} x ${item.quantity}</p>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        `;
        
        cartItemsContainer.appendChild(cartItem);
    });
    
    document.getElementById('cart-total').textContent = total.toFixed(2);
}

function searchItems() {
    const searchInput = document.getElementById('search').value.toLowerCase();
    
    if (searchInput.trim() === '') {
        renderItems(items);
        return;
    }
    
    const filteredItems = items.filter(item => 
        item.name.toLowerCase().includes(searchInput) || 
        item.category.toLowerCase().includes(searchInput)
    );
    
    renderItems(filteredItems);
}

// Close popups when clicking outside of them
window.addEventListener('click', (event) => {
    const productPopup = document.getElementById('product-popup');
    const cartOverlay = document.getElementById('cart-overlay');
    
    if (event.target === productPopup) {
        closeProductPopup();
    }
    
    if (event.target === cartOverlay) {
        toggleCart();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    renderItems(items);
    
    // Initialize cart count
    updateCartCount();
    
    // Add search functionality for Enter key
    document.getElementById('search').addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            searchItems();
        }
    });
});
