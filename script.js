// Dark / Light mode toggle with saved preference
document.addEventListener("DOMContentLoaded", function () {
    const toggleButton = document.getElementById("theme-toggle");
    const body = document.body;

    if (!toggleButton) return;

    // Load saved theme
    const savedTheme = localStorage.getItem("preferred-theme");
    if (savedTheme === "dark") {
        body.classList.add("dark-mode");
        toggleButton.textContent = "🌙 Dark";
    } else {
        toggleButton.textContent = "🌞 Light";
    }

    toggleButton.addEventListener("click", function () {
        body.classList.toggle("dark-mode");
        const isDark = body.classList.contains("dark-mode");
        toggleButton.textContent = isDark ? "🌙 Dark" : "🌞 Light";
        localStorage.setItem("preferred-theme", isDark ? "dark" : "light");
    });
});
