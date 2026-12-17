
// =====================================
// MA NITH FASHION - PRODUCT INFORMATION
// =====================================

const products = [
    {
        id: "1",
        nameKm: "ឈុតគេងនារីម៉ូតថ្មី",
        nameEn: "New Style Sleepwear",
        price: 8,
        image: "./images/img1.jpg",
        stock: {
            S: 5,
            M: 10,
            L: 8,
            XL: 5,
            XXL: 3
        }
    },

    {
        id: "2",
        nameKm: "ឈុតគេងនារីម៉ូតថ្មី",
        nameEn: "New Style Sleepwear",
        price: 15,
        image: "./images/img2.jpg",
        stock: {
            M: 5,
            L: 8,
            XL: 4,
            XXL: 2
        }
    }
];

let cart = [];
let currentLanguage = "km";


// =====================================
// DISPLAY PRODUCTS
// =====================================

function displayProducts() {

    const productList = document.getElementById("product-list");

    productList.innerHTML = products.map(product => {

        const name = currentLanguage === "km"
            ? product.nameKm
            : product.nameEn;

        const availableSizes = Object.keys(product.stock)
            .filter(size => product.stock[size] > 0);

        return `
        <div class="bg-card">
            <div class="product-card" id="product-${product.id}">

                <img src="${product.image}" alt="${name}">

                <div class="product-info">

                    <h3>${name}</h3>

                    <p class="price">
                        $${product.price.toFixed(2)}
                    </p>

                    <label>
                        ${currentLanguage === "km"
                            ? "ជ្រើសរើសទំហំ៖"
                            : "Choose Size:"}
                    </label>

                    <select id="size-${product.id}" class="size-select">

                        ${availableSizes.map(size => `
                            <option value="${size}">
                                ${size} (${product.stock[size]} ${currentLanguage === "km" ? "នៅសល់" : "left"})
                            </option>
                        `).join("")}

                    </select>

                    <label>
                        ${currentLanguage === "km"
                            ? "ចំនួន៖"
                            : "Quantity:"}
                    </label>

                    <input
                        type="number"
                        id="qty-${product.id}"
                        class="quantity-input"
                        value="1"
                        min="1"
                        max="${availableSizes.length ? product.stock[availableSizes[0]] : 0}"
                    >

                    <button
                        class="add-btn"
                       onclick="addToCart('${product.id}')">

                        ${currentLanguage === "km"
                            ? "បន្ថែមទៅកន្ត្រក"
                            : "Add to Cart"}

                    </button>

                </div>

            </div>
        
        </div>
        `;

    }).join("");

    // Update quantity limit when size changes
    products.forEach(product => {

        const sizeSelect = document.getElementById(`size-${product.id}`);
        const qtyInput = document.getElementById(`qty-${product.id}`);

        sizeSelect.addEventListener("change", function () {

            const stock = product.stock[this.value];

            qtyInput.max = stock;
            qtyInput.value = 1;

        });

    });

}


// =====================================
// ADD PRODUCT TO CART
// =====================================

function addToCart(id) {

    const product = products.find(item => item.id === id);

    const selectedSize = document.getElementById(`size-${id}`).value;

    const quantity = Number(
        document.getElementById(`qty-${id}`).value
    );

    const availableStock = product.stock[selectedSize];

    if (!Number.isInteger(quantity) || quantity < 1) {
        alert(currentLanguage === "km"
            ? "សូមបញ្ចូលចំនួនឱ្យបានត្រឹមត្រូវ!"
            : "Please enter a valid quantity!");
        return;
    }

    const existingItem = cart.find(item =>
        item.id === id && item.size === selectedSize
    );

    const currentQuantity = existingItem
        ? existingItem.quantity
        : 0;

    if (currentQuantity + quantity > availableStock) {

        alert(currentLanguage === "km"
            ? `សូមអភ័យទោស! នៅសល់តែ ${availableStock} ប៉ុណ្ណោះ។`
            : `Sorry! Only ${availableStock} items are available.`);

        return;
    }

    if (existingItem) {

        existingItem.quantity += quantity;

    } else {

        cart.push({
            ...product,
            size: selectedSize,
            quantity: quantity
        });

    }

    updateCart();

    document.getElementById(`qty-${id}`).value = 1;

    alert(currentLanguage === "km"
        ? "បានបន្ថែមទៅក្នុងកន្ត្រកហើយ!"
        : "Product added to cart!");

}


// =====================================
// REMOVE FROM CART
// =====================================

function removeFromCart(id, size) {

    cart = cart.filter(item =>
        !(item.id === id && item.size === size)
    );

    updateCart();

}


// =====================================
// UPDATE SHOPPING CART
// =====================================

function updateCart() {

    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    cart.forEach(item => {

        const name = currentLanguage === "km"
            ? item.nameKm
            : item.nameEn;

        cartItems.innerHTML += `

            <div class="cart-item">

                <div>

                    <strong>${name}</strong>

                    <p>
                        ${currentLanguage === "km" ? "ទំហំ" : "Size"}:
                        ${item.size}
                    </p>

                    <p>
                        $${item.price.toFixed(2)} × ${item.quantity}
                    </p>

                    <strong>
                        $${(item.price * item.quantity).toFixed(2)}
                    </strong>

                </div>

                <button class="remove-btn"
                    onclick="removeFromCart('${item.id}', '${item.size}')">

                    ${currentLanguage === "km" ? "លុប" : "Remove"}

                </button>

            </div>

        `;

    });

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p>
                ${currentLanguage === "km"
                    ? "មិនទាន់មានទំនិញក្នុងកន្ត្រកទេ។"
                    : "Your cart is empty."}
            </p>
        `;

    }

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("cart-count").textContent =
        totalQuantity;

    document.getElementById("cart-total").textContent =
        totalPrice.toFixed(2);

}


// =====================================
// CHANGE LANGUAGE
// =====================================

document.getElementById("language-btn")
    .addEventListener("click", function () {

        currentLanguage = currentLanguage === "km" ? "en" : "km";

        document.documentElement.lang = currentLanguage;

        document.querySelectorAll("[data-km]").forEach(element => {

            element.textContent =
                currentLanguage === "km"
                    ? element.dataset.km
                    : element.dataset.en;

        });

        this.textContent =
            currentLanguage === "km" ? "EN" : "ខ្មែរ";

        displayProducts();
        updateCart();

    });


// =====================================
// OPEN SHOPPING CART
// =====================================

document.getElementById("cart-btn")
    .addEventListener("click", function () {

        document.getElementById("cart").scrollIntoView({
            behavior: "smooth"
        });

    });


// =====================================
// ORDER THROUGH TELEGRAM
// =====================================


document.getElementById("order-btn")
    .addEventListener("click", function () {

        if (cart.length === 0) {
            alert(currentLanguage === "km"
                ? "សូមបន្ថែមផលិតផលជាមុនសិន!"
                : "Your cart is empty!");
            return;
        }

        let message = currentLanguage === "km"
            ? "សួស្តី Ma Nith Fashion! ខ្ញុំចង់បញ្ជាទិញ៖\n\n"
            : "Hello Ma Nith Fashion! I want to order:\n\n";

        cart.forEach(item => {

            const name = currentLanguage === "km"
                ? item.nameKm
                : item.nameEn;

            message +=
                `កូដទំនិញ: ${item.id}\n` +
                `សាយ: ${item.size}\n` +
                `ចំនួន: ${item.quantity}\n` +
                `សរុប: $${(item.price * item.quantity).toFixed(2)}\n\n`;

        });

        const total = cart.reduce(
            (sum, item) => sum + item.price * item.quantity, 0
        );

        message += `Total: $${total.toFixed(2)}\n`;
        message += "Thank you!";

        const telegramURL =
            "https://t.me/share/url?url=@Neth_hhh" +
            encodeURIComponent(window.location.href) +
            "&text=" + encodeURIComponent(message);

        window.open(telegramURL, "_blank");

        // const telegramURL = "https://t.me/Neth_hhh";

        // window.open(telegramURL, "_blank");

    });


// =====================================
// START WEBSITE
// =====================================

displayProducts();
updateCart();
