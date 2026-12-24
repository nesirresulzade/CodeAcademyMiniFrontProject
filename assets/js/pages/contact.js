const contactForm = document.querySelector("#contact-form form");

contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const subject = "Shop enquiry from " + data.get("name");
    const body = data.get("message") + "\n\n" + data.get("name") + "\n" + data.get("email");

    contactForm.querySelector("output").textContent = "Send the message in your email app or write to christ@email.com.";
    location.href = "mailto:christ@email.com?subject=" + encodeURIComponent(subject)
        + "&body=" + encodeURIComponent(body);
});
