function setupSlider(container, showSlide) {
    const dots = container.querySelectorAll(".dots button");
    let current = 0;

    function selectSlide(index) {
        dots[current].setAttribute("aria-pressed", "false");
        current = (index + dots.length) % dots.length;
        dots[current].setAttribute("aria-pressed", "true");
        showSlide(current);
    }

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => selectSlide(index));
    });

    let startX;
    container.addEventListener("touchstart", event => {
        startX = event.touches[0].clientX;
    }, { passive: true });

    container.addEventListener("touchend", event => {
        const distance = startX - event.changedTouches[0].clientX;
        if (Math.abs(distance) > 60) selectSlide(current + Math.sign(distance));
    });
}
