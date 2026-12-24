const shoppingLists = (() => {
    const colors = ["", "Mint", "Green", "Red", "Charcoal"];

    function getProduct(id) {
        return products.find(product => product.id === id);
    }

    function loadCart() {
        return readList("cart").filter(item =>
            getProduct(item?.id) && colors.includes(item.color) &&
            Number.isSafeInteger(item.quantity) && item.quantity > 0
        );
    }

    let cart = loadCart();
    let wishlist = readList("wishlist").filter(getProduct);

    function update(key) {
        const saved = saveList(key, key === "cart" ? cart : wishlist);
        document.dispatchEvent(new CustomEvent("listschange", { detail: { saved } }));
    }

    function addToCart(id, quantity = 1, color = "") {
        const existing = cart.find(item => item.id === id && item.color === color);
        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.push({ id, quantity, color });
        }
        update("cart");
    }

    function changeQuantity(index, difference) {
        cart[index].quantity = Math.max(1, cart[index].quantity + difference);
        update("cart");
    }

    function removeFromCart(index) {
        cart.splice(index, 1);
        update("cart");
    }

    function toggleFavorite(id) {
        if (wishlist.includes(id)) {
            wishlist = wishlist.filter(item => item !== id);
        } else {
            wishlist.push(id);
        }
        update("wishlist");
    }

    window.addEventListener("storage", () => {
        cart = loadCart();
        wishlist = readList("wishlist").filter(getProduct);
        document.dispatchEvent(new Event("listschange"));
    });

    return {
        get cart() { return cart; },
        get wishlist() { return wishlist; },
        getProduct,
        addToCart,
        removeFromCart,
        changeQuantity,
        toggleFavorite
    };
})();
