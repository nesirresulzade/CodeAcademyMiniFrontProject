(() => {
    const header = document.querySelector("#site-header");
    const topBar = header.querySelector("#top-bar");
    const backTop = document.querySelector(".back-top");
    const toggles = header.querySelectorAll("[aria-controls]");

    function setExpanded(button, open) {
        const panel = document.getElementById(button.getAttribute("aria-controls"));
        button.setAttribute("aria-expanded", open);
        if (panel.id === "menu") {
            panel.classList.toggle("expanded", open);
        } else if (panel.id === "search") {
            panel.inert = !open;
            button.setAttribute("aria-label", open ? "Close search" : "Search products");
            if (open) panel.querySelector("input").focus({ preventScroll: true });
        } else {
            panel.hidden = !open;
        }
    }

    document.addEventListener("click", event => {
        for (const button of toggles) {
            const panel = document.getElementById(button.getAttribute("aria-controls"));
            if (button.contains(event.target)) {
                setExpanded(button, button.getAttribute("aria-expanded") !== "true");
            } else if (!panel.contains(event.target) || event.target.closest("a, [data-open]")) {
                setExpanded(button, false);
            }
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key !== "Escape") return;
        for (const button of toggles) {
            if (button.getAttribute("aria-expanded") === "true") {
                setExpanded(button, false);
                button.focus({ preventScroll: true });
            }
        }
    });

    function updateHeader() {
        header.classList.toggle("is-sticky", window.scrollY > topBar.offsetHeight);
        backTop.hidden = window.scrollY < 450;
    }

    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader);
    updateHeader();
})();
