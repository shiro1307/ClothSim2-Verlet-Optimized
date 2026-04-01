generate_cloth_mesh(100, 10, 270, 200, 40, 20)

function loop() {

    drawRect(0, 0, sx, sy, "lightgray")

    DRAW_ALL()

    FRAME()

    if (mouseDown) {
        HANDLE_SLICING_EDGES()
    }

    requestAnimationFrame(loop);
}
loop();