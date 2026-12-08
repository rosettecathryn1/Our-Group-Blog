
// Theme switching
const themeToggleBtn = document.getElementById("themeToggleBtn");

const themes = ["default", "dark", "ocean", "forest"];

let currentTheme = 0;

themeToggleBtn.addEventListener("click", function () {

    currentTheme = (currentTheme + 1) % themes.length;

    if (themes[currentTheme] === "default") {
        document.documentElement.removeAttribute("data-theme");
    } else {
        document.documentElement.setAttribute(
            "data-theme",
            themes[currentTheme]
        );
    }

    const themeNames = ["Sunshine", "Dark", "Ocean", "Forest"];

    themeToggleBtn.textContent =
        "Theme: " + themeNames[currentTheme];
});


// Open modal
function openModal(modalId) {
    document.getElementById(modalId).classList.add("active");
}


// Close modal
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove("active");
}


// Close modal when clicking outside its content
window.addEventListener("click", function (event) {

    if (event.target.classList.contains("modal")) {
        event.target.classList.remove("active");
    }

});


// Close modal using Escape key
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        document.querySelectorAll(".modal.active").forEach(function (modal) {
            modal.classList.remove("active");
        });
    }

});
