
/* INTRO ANIMATION */

const intro = document.getElementById("intro");
const introTitle = document.getElementById("introTitle");

const title = "MAMUTKA SHOP";

title.split("").forEach((letter, index) => {
    const span = document.createElement("span");

    span.textContent = letter === " " ? "\u00A0" : letter;
    span.style.animationDelay = `${1.8 + index * 0.13}s`;

    introTitle.appendChild(span);
});

window.addEventListener("load", () => {
    setTimeout(() => {
        intro.classList.add("hide");
    }, 4200);
});

/* FALLING BRAND LOGOS */

const background = document.getElementById("fallingBackground");

const brands = [
    "LOUIS VUITTON",
    "GUCCI",
    "PRADA",
    "VALENTINO",
    "DIOR",
    "CHANEL",
    "VERSACE",
    "NIKE",
    "ADIDAS",
    "ARMANI",
    "BALENCIAGA",
    "BURBERRY"
];

function createFallingLogo() {

    const logo = document.createElement("div");

    logo.className = "falling-logo";

    logo.textContent =
        brands[Math.floor(Math.random() * brands.length)];

    logo.style.left = Math.random() * 100 + "%";

    logo.style.fontSize =
        (10 + Math.random() * 17) + "px";

    const duration = 10 + Math.random() * 15;

    logo.style.animationDuration = duration + "s";
    logo.style.animationDelay = -Math.random() * duration + "s";

    background.appendChild(logo);

    setTimeout(() => {
        logo.remove();
    }, duration * 1000 + 1000);
}

for (let i = 0; i < 22; i++) {
    createFallingLogo();
}

setInterval(createFallingLogo, 1200);

/* ROTATING PRODUCT IMAGES + MOUSE CONTROL */

document.querySelectorAll(".image-3d").forEach((product) => {

    let dragging = false;
    let startX = 0;
    let currentRotation = 0;
    let lastRotation = 0;

    product.addEventListener("pointerdown", (event) => {

        dragging = true;
        startX = event.clientX;

        product.style.animation = "none";

        product.style.transform =
            `rotateY(${currentRotation}deg)`;

        product.setPointerCapture(event.pointerId);
    });

    product.addEventListener("pointermove", (event) => {

        if (!dragging) return;

        const difference = event.clientX - startX;

        currentRotation =
            lastRotation + difference * 1.2;

        product.style.transform =
            `rotateY(${currentRotation}deg)`;
    });

    function stopDragging() {

        if (!dragging) return;

        dragging = false;
        lastRotation = currentRotation;

        product.style.animation =
            "rotateProduct 12s linear infinite";
    }

    product.addEventListener("pointerup", stopDragging);
    product.addEventListener("pointercancel", stopDragging);

});

/* SMOOTH SCROLL */

document.querySelectorAll('a[href="#catalog"]').forEach(link => {

    link.addEventListener("click", (event) => {

        event.preventDefault();

        document.querySelector("#catalog").scrollIntoView({
            behavior: "smooth"
        });

    });

});

