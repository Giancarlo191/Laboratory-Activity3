function calculateItemAmount(price, quantity) {
    return price * quantity;
}

function calculateDiscount(subtotal) {
    if (subtotal >= 5000) {
        return subtotal * 0.10;
    } 
    else if (subtotal >= 3000) {
        return subtotal * 0.07;
    } 
    else if (subtotal >= 1000) {
        return subtotal * 0.05;
    } 
    else {
        return 0;
    }
}

function getDeliveryFee(option) {
    switch (String(option)) {
        case "1":
            return 0;
        case "2":
            return 80;
        case "3":
            return 150;
        default:
            return 0;
    }
}

function getDeliveryType(option) {
    switch (String(option)) {
        case "1":
            return "Store Pickup";
        case "2":
            return "Standard Delivery";
        case "3":
            return "Express Delivery";
        default:
            return "Unknown";
    }
}

function getDiscountRate(subtotal) {
    if (subtotal >= 5000) {
        return 10;
    } 
    else if (subtotal >= 3000) {
        return 7;
    } 
    else if (subtotal >= 1000) {
        return 5;
    } 
    else {
        return 0;
    }
}

function generateProductInputs() {
    const productCountInput = document.getElementById("productCount");
    const productsContainer = document.getElementById("productsContainer");

    const productCount = Number(productCountInput.value);

    productsContainer.innerHTML = "";

    if (!Number.isInteger(productCount) || productCount <= 0) {
        return;
    }

    for (let i = 0; i < productCount; i++) {
        const productDiv = document.createElement("div");

        productDiv.className = "product";

        productDiv.innerHTML = `
            <h3>Product ${i + 1}</h3>

            <div class="form-group">
                <label for="productName-${i}">Product Name</label>
                <input
                    type="text"
                    id="productName-${i}"
                    placeholder="Enter product name"
                >
            </div>

            <div class="form-group">
                <label for="productPrice-${i}">Price</label>
                <input
                    type="number"
                    id="productPrice-${i}"
                    min="0"
                    step="0.01"
                    placeholder="Enter price"
                >
            </div>

            <div class="form-group">
                <label for="productQuantity-${i}">Quantity</label>
                <input
                    type="number"
                    id="productQuantity-${i}"
                    min="1"
                    step="1"
                    placeholder="Enter quantity"
                >
            </div>
        `;

        productsContainer.appendChild(productDiv);
    }
}

function validateInputs() {
    const customerName = document
        .getElementById("customerName")
        .value
        .trim();

    const productCount = Number(
        document.getElementById("productCount").value
    );

    if (customerName === "") {
        return "Customer Name is required.";
    }

    if (!Number.isInteger(productCount) || productCount <= 0) {
        return "Number of Products must be a positive whole number.";
    }

    for (let i = 0; i < productCount; i++) {
        const productName = document
            .getElementById(`productName-${i}`)
            .value
            .trim();

        const price = Number(
            document.getElementById(`productPrice-${i}`).value
        );

        const quantity = Number(
            document.getElementById(`productQuantity-${i}`).value
        );

        if (productName === "") {
            return `Product ${i + 1}: Product Name is required.`;
        }

        if (!Number.isFinite(price) || price <= 0) {
            return `Product ${i + 1}: Price must be a positive number.`;
        }

        if (!Number.isFinite(quantity) || quantity <= 0) {
            return `Product ${i + 1}: Quantity must be a positive number.`;
        }

        if (!Number.isInteger(quantity)) {
            return `Product ${i + 1}: Quantity must be a whole number.`;
        }
    }

    return "";
}

function calculateOrder() {
    const customerName = document
        .getElementById("customerName")
        .value
        .trim();

    const productCount = Number(
        document.getElementById("productCount").value
    );

    const deliveryOption =
        document.getElementById("deliveryOption").value;

    const validationMessage =
        document.getElementById("validationMessage");

    const orderSummary =
        document.getElementById("orderSummary");

    const errorMessage = validateInputs();

    if (errorMessage !== "") {
        validationMessage.textContent = errorMessage;
        validationMessage.style.display = "block";
        orderSummary.innerHTML = "";
        return;
    }

    validationMessage.textContent = "";
    validationMessage.style.display = "none";

    let subtotal = 0;
    let productDetails = "";

    for (let i = 0; i < productCount; i++) {
        const productName = document
            .getElementById(`productName-${i}`)
            .value
            .trim();

        const price = Number(
            document.getElementById(`productPrice-${i}`).value
        );

        const quantity = Number(
            document.getElementById(`productQuantity-${i}`).value
        );

        const itemAmount =
            calculateItemAmount(price, quantity);

        subtotal += itemAmount;

        productDetails += `
            <div class="product-summary">
                <strong>${i + 1}. ${productName}</strong><br>
                Price: ₱${price.toFixed(2)}<br>
                Quantity: ${quantity}<br>
                Amount: ₱${itemAmount.toFixed(2)}
            </div>
        `;
    }

    const discount = calculateDiscount(subtotal);
    const discountRate = getDiscountRate(subtotal);
    const deliveryFee = getDeliveryFee(deliveryOption);
    const deliveryType = getDeliveryType(deliveryOption);

    const finalAmount =
        subtotal - discount + deliveryFee;

    orderSummary.innerHTML = `
        <div class="summary-title">
            MINI STORE CHECKOUT SYSTEM
        </div>

        <strong>Customer:</strong> ${customerName}

        ${productDetails}

        <div style="margin-top: 15px;">
            <strong>ORDER SUMMARY</strong>
        </div>

        <div>
            Subtotal:
            ₱${subtotal.toFixed(2)}
        </div>

        <div>
            Discount Rate:
            ${discountRate}%
        </div>

        <div>
            Discount Amount:
            ₱${discount.toFixed(2)}
        </div>

        <div>
            Delivery Type:
            ${deliveryType}
        </div>

        <div>
            Delivery Fee:
            ₱${deliveryFee.toFixed(2)}
        </div>

        <div class="total">
            Final Amount:
            ₱${finalAmount.toFixed(2)}
        </div>
    `;
}

document
    .getElementById("productCount")
    .addEventListener("input", generateProductInputs);

document
    .getElementById("calculateBtn")
    .addEventListener("click", calculateOrder);