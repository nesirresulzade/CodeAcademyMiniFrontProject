const query = new URLSearchParams(location.search).get("q")?.trim();

if (query) {
    const catalog = document.getElementById("catalog");
    const results = document.getElementById("search-result");
    let matches = 0;

    catalog.querySelectorAll(".product-card").forEach(card => {
        const title = card.querySelector(".product-name").textContent.toLowerCase();
        card.hidden = !title.includes(query.toLowerCase());
        if (!card.hidden) matches++;
    });

    document.querySelector("#search input").value = query;
    document.getElementById("product-links").hidden = true;
    results.hidden = false;
    results.querySelector("p").textContent = matches + " results for “" + query + "”";
}
