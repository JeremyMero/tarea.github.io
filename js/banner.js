const canvas = document.getElementById("bannerCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = 250;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function dibujarBanner() {
    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < 80; i++) {
        ctx.fillStyle = "rgba(56,189,248,0.6)";
        ctx.beginPath();
        ctx.arc(
            Math.random() * canvas.width,
            Math.random() * canvas.height,
            2,
            0,
            Math.PI * 2
        );
        ctx.fill();
    }
}

dibujarBanner();
