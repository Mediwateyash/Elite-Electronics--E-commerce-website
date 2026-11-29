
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

// DOM Elements
const productContainer = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");
const ratingFilter = document.getElementById("ratingFilter");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");

// Display Products
function displayProducts(productList) {

    const productHTML = productList.map((product) => {

        return `
            <div class="product-card">

                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>

                <p class="product-category">${product.category}</p>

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

    }).join("");

    productContainer.innerHTML = productHTML;

}

// Main Filter Function
function applyFilters() {

    // Create a copy of products
    let filteredProducts = [...products];

    // 1. Search Filter
    const searchValue = searchInput.value.toLowerCase();

    filteredProducts = filteredProducts.filter((product) => {

        return product.name.toLowerCase().includes(searchValue);

    });

    // 2. Category Filter
    const selectedCategory = categoryFilter.value;

    if (selectedCategory !== "all") {

        filteredProducts = filteredProducts.filter((product) => {

            return product.category === selectedCategory;

        });

    }

    // 3. Rating Filter
    const selectedRating = ratingFilter.value;

    if (selectedRating !== "all") {

        filteredProducts = filteredProducts.filter((product) => {

            return product.rating >= Number(selectedRating);

        });

    }

    // 4. Price Sorting
    if (sortFilter.value === "low-high") {

        filteredProducts.sort((a, b) => a.price - b.price);

    }

    else if (sortFilter.value === "high-low") {

        filteredProducts.sort((a, b) => b.price - a.price);

    }

    // Display Final Results
    displayProducts(filteredProducts);

}

// Event Listeners
searchInput.addEventListener("input", applyFilters);

categoryFilter.addEventListener("change", applyFilters);

sortFilter.addEventListener("change", applyFilters);

ratingFilter.addEventListener("change", applyFilters);

// Clear Filters
clearFiltersBtn.addEventListener("click", () => {

    searchInput.value = "";
    categoryFilter.value = "all";
    sortFilter.value = "default";
    ratingFilter.value = "all";

    applyFilters();

});

// Shop Now Button
document.getElementById("shopNowBtn").addEventListener("click", () => {

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });

});

// Initial Display
displayProducts(products);
