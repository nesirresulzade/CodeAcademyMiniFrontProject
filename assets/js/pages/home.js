const hero = document.getElementById("hero");
const heroSlides = hero.querySelectorAll(".hero-slide");
const reviews = document.getElementById("reviews");
const reviewCards = reviews.querySelectorAll("figure");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

setupSlider(hero, heroSlides, "Slide", (next, current) => {
    heroSlides[current].classList.remove("is-active");
    heroSlides[next].classList.add("is-active");
    if (reduceMotion.matches) return;

    // Alternate the entry direction of the heading, caption and link.
    hero.querySelectorAll(".hero-content > *").forEach((element, position) => {
        const offset = position % 2 === 0 ? "-100px" : "100px";
        element.animate([
            { opacity: 0, transform: "translateX(" + offset + ")" },
            { opacity: 1, offset: 0.5 },
            { opacity: 1, transform: "translateX(0)" }
        ], { duration: 1000, easing: "ease" });
    });
});

setupSlider(reviews, reviewCards, "Review", (next, current, direction) => {
    const outgoing = reviewCards[current];
    const incoming = reviewCards[next];
    reviewCards.forEach(card => {
        card.getAnimations().forEach(animation => animation.cancel());
        card.setAttribute("aria-hidden", card !== incoming);
    });

    if (reduceMotion.matches) return;
    const options = { duration: 500, easing: "ease" };
    outgoing.animate([
        { visibility: "visible", transform: "translateX(0)" },
        { visibility: "visible", transform: "translateX(" + (-100 * direction) + "%)" }
    ], options);
    incoming.animate([
        { transform: "translateX(" + (100 * direction) + "%)" },
        { transform: "translateX(0)" }
    ], options);
});

document.getElementById("newsletter-form").addEventListener("submit", event => {
    event.preventDefault();
    const email = event.currentTarget.elements.email.value;
    const message = "Please subscribe " + email + " to the Christmas newsletter.";
    document.querySelector("#newsletter output").textContent = "Send the request in your email app to finish.";
    location.href = "mailto:christ@email.com?subject=Newsletter&body=" + encodeURIComponent(message);
});

// Open the full first article when following the mobile Blog Details link.
function showBlogDetails() {
    if (location.hash === "#blog-details") {
        document.getElementById("blog-details").open = true;
    }
}

window.addEventListener("hashchange", showBlogDetails);
showBlogDetails();
