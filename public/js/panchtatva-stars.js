/**
 * GANITH 2026 – PANCHTATVA SECTION BACKGROUND PARTICLES
 * Subtle Twinkling Stars & Ambient Mathematical Particles ($\int, \sum, \pi, \infty, \phi, \nabla$)
 * Isolated strictly to the Panchtatva Section (#panchtatva)
 */

(function () {
  'use strict';

  function initPanchtatvaCanvas() {
    const canvas = document.getElementById('panchtatva-stars-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = canvas.width = rect.width;
      height = canvas.height = rect.height;
    }
    resize();
    window.addEventListener('resize', resize);

    // Stars
    const starCount = 90;
    const stars = [];
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.5 + 0.5,
        baseAlpha: Math.random() * 0.5 + 0.25,
        twinkleSpeed: Math.random() * 0.03 + 0.01,
        phase: Math.random() * Math.PI * 2
      });
    }

    // Mathematical Symbols
    const symbols = ['∫', '∑', 'π', '∞', 'ϕ', '∇', '√x', 'λ', 'Δ', '∂', 'ℵ₀'];
    const mathParticleCount = 28;
    const mathParticles = [];

    for (let i = 0; i < mathParticleCount; i++) {
      mathParticles.push({
        text: symbols[i % symbols.length],
        x: Math.random() * width,
        y: Math.random() * height,
        fontSize: Math.floor(Math.random() * 14 + 14),
        alpha: Math.random() * 0.18 + 0.08,
        speedY: -(Math.random() * 0.25 + 0.15),
        speedX: (Math.random() - 0.5) * 0.15,
        rotation: (Math.random() - 0.5) * 0.4,
        rotSpeed: (Math.random() - 0.5) * 0.005
      });
    }

    let animId = null;
    let time = 0;
    let isVisible = true;

    // Pre-cache fonts to avoid string allocation per particle per frame
    mathParticles.forEach(p => {
      p.fontString = `300 ${p.fontSize}px "Cinzel", "Outfit", serif`;
    });

    function render() {
      if (!isVisible) {
        animId = null;
        return;
      }
      animId = requestAnimationFrame(render);
      time += 0.02;

      ctx.clearRect(0, 0, width, height);

      // 1. Draw Stars
      for (let i = 0; i < starCount; i++) {
        const s = stars[i];
        const alpha = s.baseAlpha + Math.sin(time * s.twinkleSpeed * 50 + s.phase) * 0.25;
        ctx.fillStyle = `rgba(224, 242, 254, ${Math.max(0.1, Math.min(1, alpha))})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Draw Mathematical Particles
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < mathParticleCount; i++) {
        const p = mathParticles[i];
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotSpeed;

        if (p.y < -30) {
          p.y = height + 30;
          p.x = Math.random() * width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.font = p.fontString;
        ctx.fillStyle = `rgba(212, 175, 55, ${p.alpha})`;
        ctx.fillText(p.text, 0, 0);
        ctx.restore();
      }
    }

    // Pause rendering when section is out of viewport to preserve smooth scrolling
    const parentSection = canvas.closest('section') || canvas.parentElement;
    if ('IntersectionObserver' in window && parentSection) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          isVisible = entry.isIntersecting;
          if (isVisible && !animId) {
            animId = requestAnimationFrame(render);
          }
        });
      }, { threshold: 0.05 });
      observer.observe(parentSection);
    } else {
      render();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPanchtatvaCanvas);
  } else {
    initPanchtatvaCanvas();
  }
})();
