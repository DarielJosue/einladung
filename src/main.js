// src/main.js
// ============================================================
// SCRIPT PRINCIPAL - INVITACIÓN INTERACTIVA
// Controla la escena 3D, botones y toggle de la tarjeta
// ============================================================

import { initScene3D } from './modules/scene3d.js';

document.addEventListener('DOMContentLoaded', () => {
    // ─── Mostrar y ocultar el aviso inicial ─────────────
    const infoOverlay = document.getElementById('infoOverlay');
    const btnCloseInfo = document.getElementById('btnCloseInfo');

    // Asegurar que se muestre al cargar (por si acaso)
    infoOverlay.classList.remove('hidden');

    btnCloseInfo.addEventListener('click', () => {
        infoOverlay.classList.add('hidden');
    });

    // También cerrar si el usuario hace clic fuera del aviso (en el fondo)
    document.addEventListener('click', function closeInfoOnOutside(e) {
        if (!infoOverlay.contains(e.target) && !infoOverlay.classList.contains('hidden')) {
            infoOverlay.classList.add('hidden');
            // Removemos este listener después de usarlo para no seguir escuchando
            document.removeEventListener('click', closeInfoOnOutside);
        }
    });
    // ─── Inicializar escena 3D ──────────────
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) {
        console.error('Canvas no encontrado');
        return;
    }

    let scene3D;
    try {
        scene3D = initScene3D(canvas);
    } catch (err) {
        console.error('Error al iniciar la escena 3D:', err);
        canvas.style.display = 'none';
        document.body.style.background =
            'radial-gradient(ellipse at center, #fdf5f0ae 0%, #fdf5f0ae 60%, #fdf5f0ae 100%)';
    }

    // ─── Referencias DOM ────────────────────
    const btnAccept = document.getElementById('btnAccept');
    const btnDecline = document.getElementById('btnDecline');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');
    const btnCloseModal = document.getElementById('btnCloseModal');
    const invitationCard = document.getElementById('invitationCard');

    // ─── Control de música de fondo ─────────────────
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    let musicStarted = false;
    let isMuted = false;

    // Intentar iniciar la reproducción tras la primera interacción del usuario
    function startMusicOnInteraction() {
        if (!bgMusic || musicStarted) return;
        bgMusic.play().then(() => {
            musicStarted = true;
            bgMusic.muted = false;
            musicToggle.classList.remove('muted');
        }).catch(() => {
            // Si el autoplay es bloqueado, esperamos otra interacción
            console.log('Esperando interacción para reproducir música...');
        });
        // Removemos los listeners para no repetir
        document.removeEventListener('click', startMusicOnInteraction);
        document.removeEventListener('touchstart', startMusicOnInteraction);
    }

    // Escuchar la primera interacción en cualquier parte
    document.addEventListener('click', startMusicOnInteraction, { once: true });
    document.addEventListener('touchstart', startMusicOnInteraction, { once: true });

    // También iniciar cuando se cierra el aviso (si no ha iniciado antes)
    btnCloseInfo.addEventListener('click', () => {
        if (!musicStarted) {
            startMusicOnInteraction();
        }
    });

    // Botón de silencio / reactivación
    musicToggle.addEventListener('click', (e) => {
        e.stopPropagation(); // Evita que se active el toggle de la tarjeta
        if (!bgMusic) return;
        if (isMuted) {
            bgMusic.muted = false;
            isMuted = false;
            musicToggle.classList.remove('muted');
        } else {
            bgMusic.muted = true;
            isMuted = true;
            musicToggle.classList.add('muted');
        }
    });

    // ─── Función para mostrar modal ─────────
    function showModal(title, message) {
        modalTitle.textContent = title;
        modalMessage.textContent = message;
        modalOverlay.classList.add('active');
        modalOverlay.setAttribute('aria-hidden', 'false');
        btnCloseModal.focus();
        document.body.style.overflow = 'hidden';
    }

    function hideModal() {
        modalOverlay.classList.remove('active');
        modalOverlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastFocusedButton) {
            lastFocusedButton.focus();
            lastFocusedButton = null;
        }
    }

    let lastFocusedButton = null;

    // ─── Eventos de botones ─────────────────
    btnAccept.addEventListener('click', () => {
        lastFocusedButton = btnAccept;
        showModal(
            'Que buenoo!',
            'Enviame un mensaje con la captura de pantalla '
        );
    });

    btnDecline.addEventListener('click', () => {
        lastFocusedButton = btnDecline;
        showModal(
            '💔 Lo entiendo',
            'Enviame un mensaje con la captura de pantalla ' +
            'decir que no es un buen día para ti, pero que me quieres igual :)' +
            'o si simplemente quieres decir que no, también está bien. Lo importante es que sepas que te quiero mucho y que siempre estaré aquí para ti en todo lo que pueda ayudarte.'
        );
    });

    btnCloseModal.addEventListener('click', hideModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            hideModal();
        }
    });

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            hideModal();
        }
    });

    // ─── Efecto sutil en la tarjeta al pasar el mouse ────
    if (invitationCard && window.innerWidth > 768) {
        invitationCard.addEventListener('mousemove', (e) => {
            const rect = invitationCard.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -3;
            const rotateY = ((x - centerX) / centerX) * 3;
            invitationCard.style.transform =
                `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        invitationCard.addEventListener('mouseleave', () => {
            invitationCard.style.transform =
                'perspective(800px) rotateX(0deg) rotateY(0deg)';
        });
    }

    // ─── Toggle de la tarjeta al tocar el fondo (canvas) ───
    canvas.addEventListener('click', () => {
        invitationCard.classList.toggle('hidden');
    });

    // ─── Toggle de la tarjeta al tocar FUERA de ella (fondo) ───
    document.addEventListener('click', (e) => {
        // Si el clic no fue dentro de la tarjeta (y no hay modal abierto)
        if (!invitationCard.contains(e.target) && !modalOverlay.classList.contains('active')) {
            invitationCard.classList.toggle('hidden');
        }
    });

    // Soporte táctil
    document.addEventListener('touchstart', (e) => {
        if (!invitationCard.contains(e.target) && !modalOverlay.classList.contains('active')) {
            invitationCard.classList.toggle('hidden');
        }
    }, { passive: true });

    // ─── Reducir motion ─────────────────────
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    function handleReducedMotion(e) {
        if (e.matches && invitationCard) {
            invitationCard.style.animation = 'none';
            invitationCard.style.transform = 'none';
        }
    }
    motionQuery.addEventListener('change', handleReducedMotion);
    if (motionQuery.matches && invitationCard) {
        invitationCard.style.animation = 'none';
        invitationCard.style.transform = 'none';
    }

    // ─── Ajuste responsivo adicional ────────
    function handleResize() {
        if (window.innerWidth <= 400) {
            document.querySelectorAll('.sparkle').forEach((s) => {
                s.style.display = 'none';
            });
        } else {
            document.querySelectorAll('.sparkle').forEach((s) => {
                s.style.display = '';
            });
        }
    }
    window.addEventListener('resize', handleResize, { passive: true });
    handleResize();

    window.addEventListener('beforeunload', () => {
        if (scene3D && scene3D.dispose) {
            scene3D.dispose();
        }
    });

    console.log('%c🌸 Invitación lista %c| %cToca el fondo para ocultar/mostrar la tarjeta', 'font-size:1.1em;color:#e8c9a0;', '', 'color:#d4a574;');
}); 