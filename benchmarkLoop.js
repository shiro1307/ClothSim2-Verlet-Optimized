// ============ PERFORMANCE MONITORING ============
const PERF = {
    frameCount: 0,
    frameTimeHistory: [],
    maxFrameHistory: 60,
    
    lastFrameStart: 0,
    frameTimings: { physics: 0, render: 0, total: 0 },
    
    startFrame() {
        this.lastFrameStart = performance.now();
    },
    
    recordPhysics(time) {
        this.frameTimings.physics = time;
    },
    
    recordRender(time) {
        this.frameTimings.render = time;
    },
    
    endFrame() {
        const total = performance.now() - this.lastFrameStart;
        this.frameTimings.total = total;
        this.frameTimeHistory.push(total);
        if (this.frameTimeHistory.length > this.maxFrameHistory) {
            this.frameTimeHistory.shift();
        }
        this.frameCount++;
    },
    
    getAvgFrameTime() {
        if (this.frameTimeHistory.length === 0) return 0;
        return this.frameTimeHistory.reduce((a, b) => a + b) / this.frameTimeHistory.length;
    },
    
    getMaxFrameTime() {
        return Math.max(...this.frameTimeHistory, 0);
    },
    
    getMinFrameTime() {
        return this.frameTimeHistory.length > 0 ? Math.min(...this.frameTimeHistory) : 0;
    },
    
    getFPS() {
        const avg = this.getAvgFrameTime();
        return avg > 0 ? (1000 / avg).toFixed(1) : 0;
    }
};

// ============ STRESS TEST SCENARIOS ============
let testScenario = 1;

function STRESS_TEST_SCENARIO(scenario) {
    RESET();
    
    switch(scenario) {
        case 1:
            // Baseline
            generate_cloth_mesh(100, 10, 270, 200, 40, 20);
            break;
        case 2:
            // Heavy - double resolution
            generate_cloth_mesh(50, 10, 270, 200, 60, 30);
            break;
        case 3:
            // Very Heavy - triple resolution
            generate_cloth_mesh(20, 10, 270, 200, 80, 40);
            break;
        case 4:
            // Multiple cloths
            generate_cloth_mesh(50, 10, 100, 150, 20, 15);
            generate_cloth_mesh(250, 10, 100, 150, 20, 15);
            break;
    }
}

// ============ STATS DISPLAY ============
function updateStatsDisplay() {
    const statsDiv = document.getElementById('stats');
    const scenario = ['--', 'Baseline (40x20)', 'Heavy (60x30)', 'Very Heavy (80x40)', 'Multiple Cloths'][testScenario];
    
    const stats = `CLOTH PHYSICS BENCHMARK
==========================================
Test Scenario (press 1-4 to switch): ${scenario}

FRAME PERFORMANCE:
  Current Frame: ${PERF.frameTimings.total.toFixed(2)}ms
  Avg Frame:    ${PERF.getAvgFrameTime().toFixed(2)}ms
  Max Frame:    ${PERF.getMaxFrameTime().toFixed(2)}ms
  Min Frame:    ${PERF.getMinFrameTime().toFixed(2)}ms
  FPS:          ${PERF.getFPS()}

SIMULATION STATS:
  Total Particles: ${pointCount}
  Total Edges:     ${edgeCount}
  Frames Run:      ${PERF.frameCount}

CONTROLS:
  Mouse: Drag to cut the cloth
  1-4:  Switch test scenario
  R:    Reset simulation`;
    
    statsDiv.textContent = stats;
}

// Load initial scenario
STRESS_TEST_SCENARIO(testScenario);

// ============ INPUT HANDLING ============
window.addEventListener('keydown', (e) => {
    if (e.key === '1' || e.key === '2' || e.key === '3' || e.key === '4') {
        testScenario = parseInt(e.key);
        STRESS_TEST_SCENARIO(testScenario);
    }
    if (e.key === 'r' || e.key === 'R') {
        STRESS_TEST_SCENARIO(testScenario);
    }
});

// ============ MAIN LOOP ============
function loop() {
    PERF.startFrame();

    drawRect(0, 0, sx, sy, "lightgray")

    // ---- RENDER ----
    const renderStart = performance.now();
    DRAW_ALL()
    PERF.recordRender(performance.now() - renderStart);

    // ---- PHYSICS ----
    const physicsStart = performance.now();
    FRAME()
    if (mouseDown) {
        HANDLE_SLICING_EDGES()
    }
    PERF.recordPhysics(performance.now() - physicsStart);

    // ---- STATS ----
    PERF.endFrame();
    if (PERF.frameCount % 10 === 0) {
        updateStatsDisplay();
    }

    requestAnimationFrame(loop);
}
loop();
