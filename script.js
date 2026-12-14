console.log("famous OG Porfolio is running!");
//get thecurrent webpage name 
const currentPage = window.location.pathname.split("/").pop() || "index.html";
//select all navigation links
const navLink = document.querySelectorAll("nav a");
// Check eack navigation link 
navLink.forEach(link => {
    const linkPage = link.getAttribute("href");
    if (linkPage===currentPage) {
        link.classList.add("active");
    }
});

const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

if (themeToggle) {
    const updateThemeToggle = () => {
        const isDarkMode = document.body.classList.contains("dark-mode");
        themeToggle.querySelector(".theme-icon").textContent = isDarkMode ? "☾" : "☀";
        themeToggle.querySelector(".theme-label").textContent = isDarkMode ? "Dark" : "Light";
        themeToggle.setAttribute("aria-pressed", String(isDarkMode));
        themeToggle.setAttribute(
            "aria-label",
            isDarkMode ? "Switch to light mode" : "Switch to dark mode"
        );
    };

    updateThemeToggle();
    themeToggle.addEventListener("click", () => {
        const isDarkMode = document.body.classList.toggle("dark-mode");
        localStorage.setItem("portfolio-theme", isDarkMode ? "dark" : "light");
        updateThemeToggle();
    });
}

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", async event => {
        event.preventDefault();
        const status = contactForm.querySelector(".form-status");
        const submitButton = contactForm.querySelector('button[type="submit"]');
        submitButton.disabled = true;
        status.textContent = "Sending your message...";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    Accept: "application/json"
                }
            });
            const result = await response.json();

            if (!response.ok || (result.success !== true && result.success !== "true")) {
                throw new Error(result.message || "The message could not be sent.");
            }

            status.textContent = "Thank you! Your message has been sent.";
            contactForm.reset();
        } catch (error) {
            console.error("Contact form submission failed:", error);
            status.textContent = "Sorry, your message could not be sent. Please try again or email me directly.";
        } finally {
            submitButton.disabled = false;
        }
    });
}