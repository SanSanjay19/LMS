const themeBtn = document.querySelector("#themeToggle");

function applyTheme(theme) {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
}

// load saved theme
const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        const newTheme = document.body.className === "light" ? "dark" : "light";
        applyTheme(newTheme);
    });
}