const listDialog = (() => {
    const dialog = document.querySelector(".list-dialog");
    const title = dialog.querySelector("h2");
    const body = dialog.querySelector(".list-body");
    const total = dialog.querySelector(".list-total");
    const notice = dialog.querySelector(".list-notice");
    const template = document.querySelector("#list-row");
    let activeList;

    function createRow(item, index) {
        const product = shoppingLists.getProduct(item.id);
        const row = template.content.firstElementChild.cloneNode(true);
        const link = row.querySelector("a");
        const inCart = activeList === "cart";

        link.href = "product-details.html?id=" + item.id;
        link.textContent = product.name;
        row.querySelector("img").src = "assets/img/product/" + item.id + ".jpg";
        row.querySelector("p").textContent = "$" + product.price + (item.color ? " · " + item.color : "");
        row.querySelector(".remove").setAttribute("aria-label", "Remove " + product.name);
        row.querySelector(".remove").addEventListener("click", () => {
            if (inCart) shoppingLists.removeFromCart(index);
            else shoppingLists.toggleFavorite(item.id);
        });

        if (inCart) {
            row.querySelector("[data-move]").remove();
            row.querySelector("span").textContent = item.quantity;
            const minus = row.querySelector("[data-minus]");
            minus.disabled = item.quantity === 1;
            minus.addEventListener("click", () => shoppingLists.changeQuantity(index, -1));
            row.querySelector("[data-plus]").addEventListener("click", () => {
                shoppingLists.changeQuantity(index, 1);
            });
        } else {
            const addButton = row.querySelector("[data-move]");
            row.querySelector(".item-buttons").replaceChildren(addButton);
            addButton.addEventListener("click", () => {
                shoppingLists.addToCart(item.id);
                notice.textContent = product.name + " added to cart.";
            });
        }

        return row;
    }

    function render() {
        const { cart, wishlist } = shoppingLists;
        const titles = { cart: "Shopping Cart", wishlist: "Wishlist", account: "My Account" };
        title.textContent = titles[activeList];
        body.replaceChildren();
        total.hidden = activeList !== "cart";
        notice.textContent = "";
        dialog.querySelectorAll("[data-open]").forEach(button => {
            button.hidden = button.dataset.open === activeList;
        });

        if (activeList === "account") {
            const count = cart.reduce((sum, item) => sum + item.quantity, 0);
            body.textContent = "Cart (" + count + ") · Wishlist (" + wishlist.length + ")";
            return;
        }

        const items = activeList === "cart" ? cart : wishlist.map(id => ({ id }));
        if (!items.length) body.textContent = "Your " + activeList + " is empty.";
        items.forEach((item, index) => body.append(createRow(item, index)));

        const amount = cart.reduce((sum, item) => {
            return sum + item.quantity * shoppingLists.getProduct(item.id).price;
        }, 0);
        total.textContent = "Total $" + amount;
    }

    function open(list) {
        activeList = list;
        render();
        if (!dialog.open) dialog.showModal();
    }

    dialog.querySelector(".close-dialog").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
        if (event.target === dialog && !dialog.matches(":hover")) dialog.close();
    });

    document.addEventListener("listschange", () => {
        if (dialog.open) render();
    });

    return { open };
})();
