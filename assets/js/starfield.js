/**
 * Starfield / Particle Background - Vanilla JavaScript
 * Floating particles + twinkling stars on dark background
 */
(function() {
    const canvas = document.getElementById('bgCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height;
    let stars = [];
    let particles = [];
    let mouseX = 0, mouseY = 0;

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        initStars();
        initParticles();
    }

    // ============ STARS ============
    function initStars() {
        stars = [];
        const count = Math.floor((width * height) / 4000);
        for (let i = 0; i < count; i++) {
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                r: Math.random() * 1.5 + 0.3,
                alpha: Math.random(),
                speed: Math.random() * 0.02 + 0.005,
                direction: Math.random() > 0.5 ? 1 : -1
            });
        }
    }

    // ============ PARTICLES ============
    function initParticles() {
        particles = [];
        const count = Math.floor((width * height) / 12000);
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                r: Math.random() * 2 + 1,
                alpha: Math.random() * 0.5 + 0.2
            });
        }
    }

    // ============ CONNECTIONS ============
    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 150) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = 'rgba(34, 197, 94, ' + (0.08 * (1 - dist / 150)) + ')';
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    // ============ DRAW LOOP ============
    function draw() {
        // Clear with slight trail effect
        ctx.fillStyle = 'rgba(10, 10, 10, 0.92)';
        ctx.fillRect(0, 0, width, height);

        // Draw connections between particles
        drawConnections();

        // Draw and update particles
        for (const p of particles) {
            // Mouse attraction
            const dx = mouseX - p.x;
            const dy = mouseY - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 200) {
                p.vx += dx * 0.00005;
                p.vy += dy * 0.00005;
            }

            p.x += p.vx;
            p.y += p.vy;

            // Damping
            p.vx *= 0.99;
            p.vy *= 0.99;

            // Wrap around
            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;
            if (p.y < 0) p.y = height;
            if (p.y > height) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(34, 197, 94, ' + p.alpha + ')';
            ctx.fill();
        }

        // Draw and update stars (twinkling)
        for (const s of stars) {
            s.alpha += s.speed * s.direction;
            if (s.alpha >= 1 || s.alpha <= 0.1) {
                s.direction *= -1;
            }

            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, ' + s.alpha + ')';
            ctx.fill();
        }

        requestAnimationFrame(draw);
    }

    // Mouse tracking
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    window.addEventListener('resize', resize);
    resize();
    draw();
})();