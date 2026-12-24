const query = new URLSearchParams(location.search).get("q")?.trim();

if (query) {
    const results = document.querySelector(".search-result");
    let matches = 0;

    document.querySelectorAll(".product-card").forEach(card => {
        const title = card.querySelector("h2").textContent.toLowerCase();
        card.hidden = !title.includes(query.toLowerCase());
        if (!card.hidden) matches++;
    });

    document.querySelector("#search input").value = query;
    document.querySelector(".product-links").hidden = true;
    results.hidden = false;
    results.querySelector("p").textContent = matches + " results for “" + query + "”";
}
