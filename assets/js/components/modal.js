const accountDialog = document.getElementById("account-dialog");
document.getElementById("account-button").addEventListener("click", () => {
    accountDialog.showModal();
});

const miniCart = document.getElementById("mini-cart");
const miniItem = document.getElementById("mini-item");

function renderMiniCart() {
    const list = miniCart.querySelector("ul");
    const items = shoppingLists.cart.map((item, index) => {
        const product = shoppingLists.getProduct(item.id);
        const row = miniItem.content.firstElementChild.cloneNode(true);
        row.querySelectorAll("a").forEach(link => {
            link.href = "product-details.html?id=" + item.id;
        });
        const image = row.querySelector("img");
        image.src = "assets/img/product/" + item.id + ".jpg";
        image.alt = product.name;
        row.querySelector("div a").textContent = product.name;
        const variant = item.color ? " · " + item.color : "";
        row.querySelector("p").textContent = item.quantity + " x $" + product.price.toFixed(2) + variant;
        const remove = row.querySelector(".remove");
        remove.setAttribute("aria-label", "Remove " + product.name);
        remove.addEventListener("click", () => shoppingLists.removeFromCart(index));
        return row;
    });

    list.replaceChildren(...items);
    if (!items.length) {
        const empty = document.createElement("li");
        empty.textContent = "Your cart is empty.";
        list.append(empty);
    }
    miniCart.querySelector("p span").textContent = "$" + shoppingLists.total.toFixed(2);
}
