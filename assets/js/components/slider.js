function setupSlider(container, showSlide) {
    const dots = container.querySelectorAll(".dots button");
    let current = 0;
    let dragStart = null;

    function selectSlide(index) {
        const next = (index + dots.length) % dots.length;
        if (next === current) return;

        dots[current].setAttribute("aria-pressed", "false");
        dots[next].setAttribute("aria-pressed", "true");
        showSlide(next, current, Math.sign(index - current));
        current = next;
    }

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => selectSlide(index));
        dot.addEventListener("keydown", event => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            selectSlide(current + (event.key === "ArrowRight" ? 1 : -1));
            dots[current].focus({ preventScroll: true });
        });
    });

    container.addEventListener("pointerdown", event => {
        if (!event.isPrimary || event.button !== 0 || event.target.closest("a, button")) return;
        dragStart = event.clientX;
        container.setPointerCapture(event.pointerId);
    });

    container.addEventListener("pointerup", event => {
        if (!event.isPrimary || dragStart === null) return;
        const distance = dragStart - event.clientX;
        if (Math.abs(distance) > 50) selectSlide(current + Math.sign(distance));
        dragStart = null;
    });

    container.addEventListener("pointercancel", () => {
        dragStart = null;
    });
}
