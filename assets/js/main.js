const toast = document.querySelector(".toast");
let toastTimer;

function notifyUser(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toastTimer = setTimeout(() => {
        toast.textContent = "";
    }, 2500);
}

function updateLists() {
    const { cart, wishlist } = shoppingLists;
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector("[data-cart-count]").textContent = count;
    document.querySelector("[data-wishlist-count]").textContent = wishlist.length ? " (" + wishlist.length + ")" : "";

    document.querySelectorAll("[data-favorite]").forEach(button => {
        const id = Number(button.closest("[data-product]").dataset.product);
        const saved = wishlist.includes(id);
        button.setAttribute("aria-pressed", saved);
        button.querySelector(".icon").textContent = saved ? "\uf004" : "\uf08a";
    });
}

document.querySelectorAll("[data-open]").forEach(button => {
    button.addEventListener("click", () => listDialog.open(button.dataset.open));
});

// Wait for the detail page to select its product before reading the ID.
document.addEventListener("DOMContentLoaded", () => {
    updateLists();
    document.querySelectorAll("[data-product]").forEach(container => {
        const id = Number(container.dataset.product);
        const product = shoppingLists.getProduct(id);

        container.querySelector("[data-add]").addEventListener("click", () => {
            const quantity = container.querySelector(".quantity input");
            if (quantity && !quantity.reportValidity()) return;
            const color = container.querySelector('[name="color"]:checked')?.value || "";
            shoppingLists.addToCart(id, quantity ? quantity.valueAsNumber : 1, color);
            notifyUser(product.name + " added to cart.");
        });

        container.querySelector("[data-favorite]").addEventListener("click", () => {
            shoppingLists.toggleFavorite(id);
            const saved = shoppingLists.wishlist.includes(id);
            notifyUser(product.name + (saved ? " added to wishlist." : " removed from wishlist."));
        });
    });
});

document.addEventListener("listschange", event => {
    updateLists();
    if (event.detail?.saved === false) {
        setTimeout(() => notifyUser("Storage blocked. Changes will only last on this page."), 0);
    }
});

window.addEventListener("pageshow", updateLists);
