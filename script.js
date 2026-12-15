const themes = [
    {
        main: "#16865d",
        second: "#b9e8d0",
        background: "#f1faf5",
        text: "#193b2d"
    },
    {
        main: "#2563eb",
        second: "#bfdbfe",
        background: "#eff6ff",
        text: "#1e3a8a"
    },
    {
        main: "#9333ea",
        second: "#e9d5ff",
        background: "#faf5ff",
        text: "#581c87"
    }
];

function applyTheme(index) {
    const theme = themes[index];

    document.documentElement.style.setProperty(
        "--main-color", theme.main
    );

    document.documentElement.style.setProperty(
        "--second-color", theme.second
    );

    document.documentElement.style.setProperty(
        "--background", theme.background
    );

    document.documentElement.style.setProperty(
        "--text-color", theme.text
    );

    localStorage.setItem("musicTheme", index);
}

let currentTheme = Number(
    localStorage.getItem("musicTheme") || 0
);

function changeColor() {
    currentTheme = (currentTheme + 1) % themes.length;
    applyTheme(currentTheme);
}

applyTheme(currentTheme);

const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Спасибо! Ваше сообщение заполнено.");

        form.reset();
    });
}