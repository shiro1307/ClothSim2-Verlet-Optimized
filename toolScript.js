const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const sx = canvas.getAttribute("width");
const sy = canvas.getAttribute("height");

const keys = {};
window.addEventListener("keydown", (e) => {
    keys[e.code] = true;
});
window.addEventListener("keyup", (e) => {
    keys[e.code] = false;
});

let mouseX = 0, mouseY = 0;
let prevMouseX = 0, prevMouseY = 0;
let mouseDown = false;

canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();

    prevMouseX = mouseX;
    prevMouseY = mouseY;

    mouseX = (e.clientX - rect.left) * (canvas.width / rect.width);
    mouseY = (e.clientY - rect.top) * (canvas.height / rect.height);
});

canvas.addEventListener("mousedown", () => {
    mouseDown = true;
});

canvas.addEventListener("mouseup", () => {
    mouseDown = false;
});

function drawLine(x1, y1, x2, y2, w = 1, styl = "black") {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineWidth = w;
    ctx.strokeStyle = styl;
    ctx.stroke();
}

function drawRect(x, y, w, h, color = "black") {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
}