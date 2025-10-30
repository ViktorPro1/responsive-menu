const burger = document.getElementById("burger");
const navLinks = document.querySelector(".nav-links");
const themeBtn = document.getElementById("themeBtn");

// Адаптивне меню
burger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// Темна/світла тема
function setTheme(theme) {
    if (theme === "dark") {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
}

// Кнопка зміни теми
themeBtn.addEventListener("click", () => {
    const current = document.body.classList.contains("dark") ? "dark" : "light";
    setTheme(current === "dark" ? "light" : "dark");
});

// При завантаженні перевіряємо LocalStorage
const savedTheme = localStorage.getItem("theme") || "light";
setTheme(savedTheme);
