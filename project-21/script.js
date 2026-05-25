(() => {
    'use strict';

    const figure = document.querySelector('[data-tilt]');
    if (!figure) return;

    const wrap = figure.querySelector('.hero__image-wrap');
    const shine = figure.querySelector('.hero__shine');
    if (!wrap) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReduced.matches) return;

    const MAX_TILT = 16;
    const LERP = 0.14;
    const REST_THRESHOLD = 0.05;

    let targetRx = 0, targetRy = 0;
    let currentRx = 0, currentRy = 0;
    let targetShine = 50;
    let currentShine = 50;
    let rafId = null;
    let hovering = false;

    const render = () => {
        currentRx += (targetRx - currentRx) * LERP;
        currentRy += (targetRy - currentRy) * LERP;
        currentShine += (targetShine - currentShine) * LERP;

        wrap.style.transform =
            `rotateX(${currentRx.toFixed(2)}deg) ` +
            `rotateY(${currentRy.toFixed(2)}deg) ` +
            `translateZ(0)`;

        if (shine) {
            shine.style.setProperty('--shine-x', `${(currentShine - 50).toFixed(1)}%`);
        }

        const settled =
            Math.abs(targetRx - currentRx) < REST_THRESHOLD &&
            Math.abs(targetRy - currentRy) < REST_THRESHOLD;

        if (!settled || hovering) {
            rafId = requestAnimationFrame(render);
        } else {
            rafId = null;
            wrap.style.transform = '';
            figure.classList.remove('is-tilting');
        }
    };

    const start = () => {
        if (rafId === null) rafId = requestAnimationFrame(render);
    };

    figure.addEventListener('pointerenter', () => {
        hovering = true;
        figure.classList.add('is-tilting');
        start();
    });

    figure.addEventListener('pointermove', (e) => {
        const rect = figure.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;

        // px,py em [0,1]. Centro = 0,5. Convertendo para [-1,1].
        const nx = (px - 0.5) * 2;
        const ny = (py - 0.5) * 2;

        targetRy = nx * MAX_TILT;
        targetRx = -ny * MAX_TILT;
        targetShine = px * 100;

        start();
    });

    figure.addEventListener('pointerleave', () => {
        hovering = false;
        targetRx = 0;
        targetRy = 0;
        targetShine = 50;
        start();
    });

    // Atualiza preferência em tempo real
    prefersReduced.addEventListener?.('change', (e) => {
        if (e.matches) {
            wrap.style.transform = '';
            figure.classList.remove('is-tilting');
            if (rafId) cancelAnimationFrame(rafId);
            rafId = null;
        }
    });
})();
