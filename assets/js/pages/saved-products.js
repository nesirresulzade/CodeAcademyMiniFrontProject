const cartPage = document.getElementById("cart");
const listPage = cartPage || document.getElementById("wishlist");
const table = listPage.querySelector("table");
const rowTemplate = document.getElementById("product-row");
const emptyList = listPage.querySelector(".empty-list");

function updateTotals() {
    table.querySelectorAll("tbody tr").forEach((row, index) => {
        const item = shoppingLists.cart[index];
        const product = shoppingLists.getProduct(item.id);
        row.querySelector(".line-total").textContent = "$" + (product.price * item.quantity).toFixed(2);
    });

    cartPage.querySelectorAll("[data-total]").forEach(label => {
        label.textContent = "$" + shoppingLists.total.toFixed(2);
    });
}

function setupQuantity(row, index, quantity) {
    const input = row.querySelector("input");
    input.value = quantity;

    function saveQuantity() {
        if (input.validity.valid && Number.isSafeInteger(input.valueAsNumber)) {
            shoppingLists.setQuantity(index, input.valueAsNumber);
        }
    }

    input.addEventListener("input", saveQuantity);
    input.addEventListener("change", () => {
        input.value = shoppingLists.cart[index].quantity;
    });

    row.querySelectorAll("[data-step]").forEach(button => {
        button.addEventListener("click", () => {
            input.stepUp(Number(button.dataset.step));
            saveQuantity();
        });
    });
}

function createProductRow(item, index) {
    const product = shoppingLists.getProduct(item.id);
    const row = rowTemplate.content.firstElementChild.cloneNode(true);
    row.querySelector(".row-number").textContent = index + 1;
    row.querySelectorAll("a").forEach(link => {
        link.href = "product-details.html?id=" + item.id;
    });
    const image = row.querySelector("img");
    image.src = "assets/img/product/" + item.id + ".jpg";
    image.alt = product.name;
    row.querySelector(".row-title a").textContent = product.name;
    row.querySelector(".unit-price").textContent = "$" + product.price.toFixed(2);
    const remove = row.querySelector(".remove");
    remove.setAttribute("aria-label", "Remove " + product.name);

    if (cartPage) {
        row.querySelector("small").textContent = item.color;
        setupQuantity(row, index, item.quantity);
        remove.addEventListener("click", () => shoppingLists.removeFromCart(index));
    } else {
        row.querySelector("[data-move]").addEventListener("click", () => {
            shoppingLists.addToCart(item.id);
            notifyUser(product.name + " added to cart.");
        });
        remove.addEventListener("click", () => shoppingLists.toggleFavorite(item.id));
    }
    return row;
}

function renderProducts() {
    const items = cartPage ? shoppingLists.cart : shoppingLists.wishlist.map(id => ({ id }));
    emptyList.hidden = items.length > 0;
    table.hidden = !items.length;
    table.querySelector("tbody").replaceChildren(...items.map(createProductRow));

    if (cartPage) {
        document.getElementById("cart-actions").hidden = !items.length;
        updateTotals();
    }
}

if (cartPage) {
    document.getElementById("update-cart").addEventListener("click", () => {
        renderProducts();
        notifyUser("Cart updated.");
    });

    document.getElementById("coupon").addEventListener("submit", event => {
        event.preventDefault();
        event.currentTarget.querySelector("output").textContent = "No active coupon matches this code.";
    });

    document.getElementById("checkout-button").addEventListener("click", () => {
        const checkout = document.getElementById("checkout");
        const lines = shoppingLists.cart.map(item => {
            const line = document.createElement("li");
            const product = shoppingLists.getProduct(item.id);
            const color = item.color ? " (" + item.color + ")" : "";
            line.textContent = product.name + color + " × " + item.quantity + " — $" + (product.price * item.quantity).toFixed(2);
            return line;
        });
        checkout.querySelector("ul").replaceChildren(...lines);
        checkout.showModal();
    });
}

document.addEventListener("listschange", event => {
    // Keep the field and its caret in place while the customer types.
    if (cartPage && event.detail?.quantityOnly) updateTotals();
    else if (!event.detail || event.detail.key === (cartPage ? "cart" : "wishlist")) renderProducts();
});
renderProducts();
