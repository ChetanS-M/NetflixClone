const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
    const button = item.querySelector(".faq-question");

    button.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");

        faqItems.forEach((entry) => {
            entry.classList.remove("open");
            entry.querySelector(".faq-question").setAttribute("aria-expanded", "false");
        });

        if (!isOpen) {
            item.classList.add("open");
            button.setAttribute("aria-expanded", "true");
        }
    });
});

["heroSignup", "faqSignup"].forEach((formId) => {
    const form = document.getElementById(formId);

    if (!form) {
        return;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const input = form.querySelector("input");
        const value = input.value.trim();

        if (!value) {
            input.focus();
            return;
        }

        alert("Demo page only: signup flow is not connected.");
        input.value = "";
    });
});
