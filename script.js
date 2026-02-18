// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", () => {

    // Footer icons hover message (optional, subtle)
    const icons = document.querySelectorAll("footer a");

    icons.forEach(icon => {
        icon.addEventListener("mouseenter", () => {
            icon.style.opacity = "0.8";
        });

        icon.addEventListener("mouseleave", () => {
            icon.style.opacity = "1";
        });
    });

    // Mobile menu click (placeholder for future)
    const menu = document.querySelector(".menu");

    if (menu) {
        menu.addEventListener("click", () => {
            alert("Menu coming soon!");
        });
    }

    console.log("Portfolio loaded successfully");
});
