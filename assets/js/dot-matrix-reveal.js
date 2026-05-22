(function() {
    'use strict';
    const canvas = document.getElementById('bgCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height;
    let startTime = null;
    let currentPhase = 'intro';
    let phaseStartTime = 0;
    const config = {
        dotSize: 3,
        totalSize: 20,
        colors: [[255, 255, 255]],
        opacities: [0.04, 0.04, 0.04, 0.04, 0.04, 0.08, 0.08, 0.08, 0.08, 0.14],
        holdDuration: 3000,
        introDuration: 4000,
        outroDuration: 3000,
    };
    let dots = [];
    let gridCols = 0;
    let gridRows = 0;
    let gridOffsetX = 0;
    let gridOffsetY = 0;
    let centerGridX = 0;
    let centerGridY = 0;
    let maxGridDist = 0;

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        initGrid();
        startTime = null;
        currentPhase = 'intro';
        phaseStartTime = 0;
    }

    function initGrid() {
        gridCols = Math.ceil(width / config.totalSize) + 1;
        gridRows = Math.ceil(height / config.totalSize) + 1;
        gridOffsetX = ((width % config.totalSize) - config.dotSize) / 2;
        gridOffsetY = ((height % config.totalSize) - config.dotSize) / 2;
        centerGridX = gridCols / 2;
        centerGridY = gridRows / 2;
        maxGridDist = Math.sqrt(
            Math.pow(Math.max(centerGridX, gridCols - centerGridX), 2) +
            Math.pow(Math.max(centerGridY, gridRows - centerGridY), 2)
        );
        dots = [];
        for (let row = 0; row < gridRows; row++) {
            for (let col = 0; col < gridCols; col++) {
                const x = col * config.totalSize + gridOffsetX;
                const y = row * config.totalSize + gridOffsetY;
                if (x < -config.totalSize || x > width + config.totalSize ||
                    y < -config.totalSize || y > height + config.totalSize) continue;
                const distFromCenter = Math.sqrt(
                    Math.pow(col - centerGridX, 2) +
                    Math.pow(row - centerGridY, 2)
                );
                const seed = pseudoRandom(col * 1000 + row);
                const seed2 = pseudoRandom(row * 1000 + col + 42);
                dots.push({
                    x, y, col, row, distFromCenter,
                    introDelay: (distFromCenter / maxGridDist) * 0.8 + seed * 0.2,
                    outroDelay: ((maxGridDist - distFromCenter) / maxGridDist) * 0.9 + seed2 * 0.1,
                    opacityIndex: Math.floor(seed * config.opacities.length),
                    colorIndex: Math.floor(seed2 * config.colors.length),
                });
            }
        }
    }

    function pseudoRandom(seed) {
        let x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
        return x - Math.floor(x);
    }

    function startOutro() {
        currentPhase = 'outro';
        phaseStartTime = performance.now();
    }

    function draw(timestamp) {
        if (!startTime) {
            startTime = timestamp;
            phaseStartTime = timestamp;
        }
        ctx.fillStyle = '#0a0a0a';
        ctx.fillRect(0, 0, width, height);
        const elapsed = (timestamp - phaseStartTime) / 1000;
        if (currentPhase === 'intro') {
            const introProgress = (timestamp - startTime) / config.introDuration;
            if (introProgress >= 1.0) {
                currentPhase = 'hold';
                phaseStartTime = timestamp;
            }
        }
        if (currentPhase === 'hold') {
            const holdElapsed = timestamp - phaseStartTime;
            if (holdElapsed >= config.holdDuration) {
                startOutro();
            }
        }
        if (currentPhase === 'outro') {
            const outroElapsed = (timestamp - phaseStartTime) / config.outroDuration;
            if (outroElapsed >= 1.0) {
                startTime = timestamp;
                phaseStartTime = timestamp;
                currentPhase = 'intro';
            }
        }
        for (const dot of dots) {
            let opacity;
            const baseOpacity = config.opacities[dot.opacityIndex];
            if (currentPhase === 'intro') {
                const progress = (elapsed - dot.introDelay * 2);
                if (progress < 0) {
                    opacity = 0;
                } else if (progress < 0.15) {
                    opacity = baseOpacity * (progress / 0.15);
                } else {
                    opacity = baseOpacity;
                }
            } else if (currentPhase === 'hold') {
                opacity = baseOpacity;
            } else {
                const e = (timestamp - phaseStartTime) / 1000;
                const progress = (e - dot.outroDelay * 1.5);
                if (progress < 0) {
                    opacity = baseOpacity;
                } else if (progress < 0.12) {
                    opacity = baseOpacity * (1 - progress / 0.12);
                } else {
                    opacity = 0;
                }
            }
            opacity = Math.max(0, Math.min(baseOpacity, opacity || 0));
            if (opacity <= 0) continue;
            const color = config.colors[dot.colorIndex % config.colors.length];
            ctx.fillStyle = 'rgba(' + color[0] + ',' + color[1] + ',' + color[2] + ',' + opacity + ')';
            ctx.fillRect(dot.x, dot.y, config.dotSize, config.dotSize);
        }
        requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    resize();
    draw(performance.now());
})();
