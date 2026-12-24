const requestedId = Number(new URLSearchParams(location.search).get("id"));
const product = products.find(item => item.id === requestedId) || products[0];
const view = document.querySelector("#product-view");
const mainPhoto = view.querySelector(".main-photo");

view.dataset.product = product.id;
document.title = product.name + " | Christ Christmas Gift Shop";
document.querySelector("#product-title").textContent = product.name;
document.querySelector(".price").textContent = "$" + product.price;
document.querySelector(".description").textContent = product.description;
document.querySelector("#more").textContent = product.info;
document.querySelector("#spec-name").textContent = product.name;

if (product.id === 1) {
    setupGallery();
} else {
    view.querySelector(".thumbnails").hidden = true;
    mainPhoto.src = "assets/img/product/" + product.id + ".jpg";
    mainPhoto.alt = product.name;
}

function setupGallery() {
    const photos = view.querySelectorAll("[data-photo]");
    let current = 0;

    function showPhoto(index) {
        current = (index + photos.length) % photos.length;
        const image = photos[current].querySelector("img");
        mainPhoto.src = image.src;
        mainPhoto.alt = image.alt;

        photos.forEach((button, position) => {
            button.hidden = position === (current + 2) % photos.length;
            const order = (position - current + 1 + photos.length) % photos.length;
            button.style.order = order;
            button.dataset.position = order;
            button.setAttribute("aria-pressed", position === current);
        });
    }

    photos.forEach((button, index) => button.addEventListener("click", () => showPhoto(index)));
    view.querySelector(".previous").addEventListener("click", () => showPhoto(current - 1));
    view.querySelector(".next").addEventListener("click", () => showPhoto(current + 1));
    showPhoto(0);
}

const quantity = view.querySelector(".quantity input");
view.querySelectorAll("[data-step]").forEach(button => {
    button.addEventListener("click", () => quantity.stepUp(Number(button.dataset.step)));
});

const tabs = document.querySelectorAll(".info-tabs button");
tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        tabs.forEach(button => {
            const active = button === tab;
            button.setAttribute("aria-expanded", active);
            document.getElementById(button.getAttribute("aria-controls")).hidden = !active;
        });
    });
});

document.querySelector("#print").addEventListener("click", () => window.print());
document.querySelector("#email-product").href = "mailto:?subject=" + encodeURIComponent(product.name)
    + "&body=" + encodeURIComponent(location.href);

document.querySelectorAll(".share a").forEach(link => {
    link.href += encodeURIComponent(location.href);
});
