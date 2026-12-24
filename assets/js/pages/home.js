const hero = document.querySelector(".hero");
const reviews = document.querySelector(".reviews");

setupSlider(hero, index => {
    hero.classList.toggle("second-slide", index === 1);
});

setupSlider(reviews, index => {
    reviews.querySelectorAll("figure").forEach((review, position) => {
        review.hidden = index !== position;
    });
});

document.querySelector(".newsletter form").addEventListener("submit", event => {
    event.preventDefault();
    const email = event.currentTarget.elements.email.value;
    const message = "Please subscribe " + email + " to the Christmas newsletter.";
    document.querySelector(".newsletter output").textContent = "Send the request in your email app to finish.";
    location.href = "mailto:christ@email.com?subject=Newsletter&body=" + encodeURIComponent(message);
});
