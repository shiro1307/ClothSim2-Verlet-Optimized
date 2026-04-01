# Cloth Physics Simulation

A real-time cloth physics simulation engine built with JavaScript and Verlet integration. Features dynamic mesh cutting, constraint solving, and comprehensive performance benchmarking.

## Overview

This project implements a high-performance cloth simulation using Verlet integration and Gauss-Seidel constraint solving. The system handles thousands of particles and edges with real-time performance, achieving 800+ FPS with 5,200 particles.

## Features

- Real-time Verlet physics integration
- Constraint-based solver with iterative refinement
- Dynamic mesh topology - cut fabric and watch it separate
- Mouse-based interactive cloth manipulation
- Performance monitoring and benchmarking
- Multiple stress test scenarios
- Responsive particle and edge rendering

## Performance

Benchmark results on 3rd scenario (Very Heavy):

- Particles: 5,202
- Edges: 7,281
- Average FPS: 826
- Frame Time: 0.8ms - 2.3ms
- Constraint Iterations: 4 per frame

Performance scales well with complexity. Frame time remains acceptable even with extended simulation runs and dynamic cutting.

## Getting Started

1. Open index.html in a web browser
2. The simulation loads with default cloth configuration
3. Performance stats display below the canvas in real-time

## Controls

- Mouse drag: Cut the cloth by dragging across edges
- 1: Switch to Baseline scenario (40x20 grid)
- 2: Switch to Heavy scenario (60x30 grid)
- 3: Switch to Very Heavy scenario (80x40 grid)
- 4: Switch to Multiple Cloths scenario
- R: Reset current scenario

## Project Structure

- index.html: Main HTML file with stats display
- benchmarkLoop.js: Main game loop with performance monitoring
- gameLoop.js: Standard game loop without benchmarking
- physicsScript.js: Verlet integration and constraint solver
- renderScript.js: Rendering functions and mesh generation
- toolScript.js: Input handling (mouse and keyboard)
- dataScript.js: Particle and edge data structures

## Technical Details

### Physics Engine

The simulation uses Verlet integration for physics calculation:

1. Update particle positions based on velocity and acceleration
2. Constraint solving with 4 iterations per frame
3. Distance constraints keep edges at their rest length
4. Pinned particles simulate cloth attachment points

### Edge Splitting

When cutting through the cloth:

1. Detect intersection between mouse path and edges
2. Create two new particles at the cut point
3. Replace original edge with two half-length edges
4. New particles are disconnected from each other but maintain original connections
5. Cloth visibly separates and falls under gravity

### Stress Testing

Four built-in scenarios for performance evaluation:

- Baseline: Standard 40x20 grid
- Heavy: Doubled resolution 60x30 grid
- Very Heavy: Triple resolution 80x40 grid
- Multiple Cloths: Two separate cloth systems rendering simultaneously

Switch between scenarios using number keys 1-4 to see real-time performance impact.

## Performance Metrics

The benchmark display shows:

- Current frame time
- Average frame time over last 60 frames
- Maximum and minimum frame times
- Instantaneous FPS calculation
- Total particle and edge count
- Total frames run

These metrics update every 10 frames to avoid overhead.

## Browser Requirements

- Modern browser with support for:
  - Canvas 2D context
  - Float32Array and Uint16Array
  - requestAnimationFrame
  - Performance.now()

Tested on Chrome, Firefox, and Edge.

## Files Overview

benchmarkLoop.js (200+ lines)

- Performance monitoring system
- Four stress test scenarios
- Real-time stats calculation and display
- Input handling for scenario switching

physicsScript.js (80+ lines)

- Verlet position updates
- Distance constraint solving
- Edge constraint iteration loop

renderScript.js (150+ lines)

- Cloth mesh generation
- Edge rendering and drawing
- Point-to-segment distance calculation
- Edge slicing detection logic

dataScript.js (150+ lines)

- Particle position and velocity arrays
- Edge connectivity data structures
- Edge splitting with midpoint creation
- Utility functions for particle and edge management

toolScript.js (40 lines)

- Mouse position tracking
- Mouse down/up state
- Keyboard input handling

## Future Improvements

- Self-collision detection
- Wind force simulation
- Cloth tear propagation
- Spatial hashing for faster intersection detection
- GPU-accelerated physics using WebGL
- Export simulation to video

## Author

Created as a performance-focused graphics and physics project.

## License

Open for educational and personal use.
