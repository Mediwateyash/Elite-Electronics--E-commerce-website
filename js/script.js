
const products = [

    {
        id: 1,
        name: "iPhone 16",
        category: "Smartphones",
        price: 69999,
        rating: 4.8,
        image: "https://placehold.co/400x300?text=iPhone+16",
        description: "Premium Apple smartphone",
        inStock: true
    },

    {
        id: 2,
        name: "MacBook Air M4",
        category: "Laptops",
        price: 89999,
        rating: 4.9,
        image: "https://placehold.co/400x300?text=MacBook+Air",
        description: "Powerful Apple laptop",
        inStock: true
    },

    {
        id: 3,
        name: "Sony WH-1000XM5",
        category: "Headphones",
        price: 24999,
        rating: 4.7,
        image: "https://placehold.co/400x300?text=Sony+Headphones",
        description: "Premium noise cancelling headphones",
        inStock: true
    },

    {
        id: 4,
        name: "Apple Watch SE",
        category: "Smartwatches",
        price: 24999,
        rating: 4.6,
        image: "https://placehold.co/400x300?text=Apple+Watch",
        description: "Smart fitness and lifestyle watch",
        inStock: true
    },

    {
        id: 5,
        name: "Samsung Galaxy S25 Ultra",
        category: "Smartphones",
        price: 109999,
        rating: 4.9,
        image: "https://placehold.co/400x300?text=Samsung+S25",
        description: "Premium Samsung flagship smartphone",
        inStock: true
    },

    {
        id: 6,
        name: "Dell XPS 14",
        category: "Laptops",
        price: 149999,
        rating: 4.8,
        image: "https://placehold.co/400x300?text=Dell+XPS",
        description: "Premium performance laptop",
        inStock: false
    }

];


// Display product data in console

console.log(products);
console.table(products);


/* =================================
   ELITE ELECTRONICS
   DYNAMIC PRODUCT RENDERING
================================= */

// Select the product container

const productContainer = document.getElementById("productContainer");


// Create a function to display products

function displayProducts() {

    // Generate product cards using map()

    const productHTML = products.map((product) => {

        return `
            <div class="product-card">

                <div class="product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                </div>

                <p class="product-category">
                    ${product.category}
                </p>

                <h3>${product.name}</h3>

                <p class="product-rating">
                    ⭐ ${product.rating} / 5
                </p>

                <p class="product-price">
                    ₹${product.price.toLocaleString("en-IN")}
                </p>

                <button class="add-cart-btn">
                    Add to Cart
                </button>

            </div>
        `;

    });

    // Insert all product cards into HTML

    productContainer.innerHTML = productHTML.join("");

}


// Call the function

displayProducts();
