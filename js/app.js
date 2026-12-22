// HTML-filen indlæser scriptet med defer.
// Derfor er HTML-elementerne tilgængelige, når koden køres.
const colorButtons = document.querySelectorAll("[data-color]");
const symbolButtons = document.querySelectorAll("[data-symbol]");
const badgeColor = document.getElementById("badgeColor");
const symbol = document.getElementById("symbol");
const status1 = document.getElementById("status");

let colorName = "Skovgrøn";
let symbolName = "Stjerne";
let rotation = 0;

// Vis det aktuelle valg.
function updateStatus() {
    status1.textContent = colorName + " · " + symbolName + " · " + rotation + "°";
}

// Vælg farve: en eventlistener på hver farveknap.
colorButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        badgeColor.setAttribute("fill", button.dataset.color);
        colorName = button.dataset.name;
        colorButtons.forEach(function (item) {
            item.setAttribute("aria-pressed", item === button);
        });
        updateStatus();
    });
});

// Vælg symbol: skjul alle andre SVG-stier.
symbolButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        symbolName = button.textContent;
        symbol.querySelectorAll("path").forEach(function (path) {
            path.style.display = path.id === button.dataset.symbol ? "" : "none";
        });
        symbolButtons.forEach(function (item) {
            item.setAttribute("aria-pressed", item === button);
        });
        updateStatus();
    });
});

document.getElementById("rotate").addEventListener("click", function () {
    if (rotation >= 330) {
        rotation = 0;
    }
    rotation = (rotation + 30) % 360;
    symbol.setAttribute("transform", "rotate(" + rotation + " 150 150)");
    updateStatus();
});

// Video: omsæt flowdiagrammet til en if-else-kontrolstruktur.
const video = document.getElementById("productVideo");
const videoButton = document.getElementById("videoButton");
const videoStatus = document.getElementById("videoStatus");

videoButton.addEventListener("click", function () {
    if (video.paused || video.ended) {
        video.play().catch(function () {
            videoStatus.textContent = "Videoen kunne ikke afspilles. Prøv videoens egne kontroller.";
        });
    } else {
        video.pause();
    }
});

// Opdater teksten også, når videoens egne kontroller bruges.
video.addEventListener("play", function () {
    videoButton.textContent = "Pause video";
    videoStatus.textContent = "Videoen afspilles.";
});
video.addEventListener("pause", function () {
    videoButton.textContent = "Afspil video";
    videoStatus.textContent = video.ended ? "Videoen er færdig." : "Videoen er sat på pause.";
});
video.addEventListener("ended", function () {
    videoButton.textContent = "Afspil video igen";
    videoStatus.textContent = "Videoen er færdig.";
});
