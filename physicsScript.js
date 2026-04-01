let ax = 0
let ay = 0.5

function VERLET_UPDATE_POINT_POSITIONS(i) {

    if (pinned[i]) {
        return;
    }

    const damping = 0.999

    const vx = (posX[i] - prevX[i]) * damping
    const vy = (posY[i] - prevY[i]) * damping

    prevX[i] = posX[i]
    prevY[i] = posY[i]

    posX[i] += vx + ax
    posY[i] += vy + ay
}

function SOLVE_EDGE_CONSTRAINTS(i) {
    const p1 = edgeA[i], p2 = edgeB[i];
    const p1x = posX[p1], p1y = posY[p1];
    const p2x = posX[p2], p2y = posY[p2];

    const dx = p1x - p2x, dy = p1y - p2y;
    const lenSq = dx * dx + dy * dy;

    if (lenSq < EPSILON * EPSILON) return; // Avoid division by near-zero

    const currLen = Math.sqrt(lenSq);
    const restLen = restLength[i];
    const err = currLen - restLen;

    if (Math.abs(err) < EPSILON) return; // Skip if already satisfied

    const invLen = 1 / currLen;
    const nx = dx * invLen, ny = dy * invLen;

    const p1Pinned = pinned[p1], p2Pinned = pinned[p2];

    if (p1Pinned && p2Pinned) return;

    const stiffness = 0.5;
    const correction = err * stiffness;

    if (p2Pinned) {
        posX[p1] -= nx * err;
        posY[p1] -= ny * err;
    } else if (p1Pinned) {
        posX[p2] += nx * err;
        posY[p2] += ny * err;
    } else {
        posX[p1] -= nx * correction;
        posY[p1] -= ny * correction;
        posX[p2] += nx * correction;
        posY[p2] += ny * correction;
    }
}

function FRAME() {
    // Update positions with Verlet
    for (let i = 0; i < pointCount; i++) {
        if (pinned[i]) continue;

        const damping = 0.999;
        const vx = (posX[i] - prevX[i]) * damping;
        const vy = (posY[i] - prevY[i]) * damping;

        prevX[i] = posX[i];
        prevY[i] = posY[i];

        posX[i] += vx + ax;
        posY[i] += vy + ay;
    }

    // Solve constraints (4 iterations)
    for (let iter = 0; iter < 4; iter++) {
        for (let i = 0; i < edgeCount; i++) {
            SOLVE_EDGE_CONSTRAINTS(i);
        }
    }
}