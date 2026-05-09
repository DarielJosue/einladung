// src/modules/scene3d.js
// ============================================================
// ESCENA 3D - MINECRAFT: CLAVELES + LLAMAS (MÁS MOVIMIENTO, CAFÉ, PELUDAS)
// ============================================================

import * as THREE from 'three';

// ─── Textura brillante para partículas ──────────────────
function createGlowTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.2, 'rgba(255, 255, 240, 0.95)');
    gradient.addColorStop(0.5, 'rgba(255, 220, 180, 0.6)');
    gradient.addColorStop(1, 'rgba(255, 200, 150, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 32, 32);
    return new THREE.CanvasTexture(canvas);
}

// ─── Clavel Minecraft (bloques) ─────────────────────────
function createCarnationMinecraft(colorHex = '#ffd1dc', scale = 1.0) {
    const group = new THREE.Group();
    const color = new THREE.Color(colorHex);
    const darkColor = color.clone().multiplyScalar(0.7);

    const stemGeom = new THREE.BoxGeometry(0.08 * scale, 1.4 * scale, 0.08 * scale);
    const stemMat = new THREE.MeshStandardMaterial({ color: '#5b8c5a', roughness: 0.7 });
    const stem = new THREE.Mesh(stemGeom, stemMat);
    stem.position.y = -0.7 * scale;
    group.add(stem);

    const sepalGeom = new THREE.BoxGeometry(0.25 * scale, 0.1 * scale, 0.25 * scale);
    const sepalMat = new THREE.MeshStandardMaterial({ color: '#3d6b3a', roughness: 0.6 });
    const sepal = new THREE.Mesh(sepalGeom, sepalMat);
    sepal.position.y = 0.05 * scale;
    group.add(sepal);

    const outerPetalSize = 0.14 * scale;
    const petalSize = 0.12 * scale;
    const innerPetalSize = 0.09 * scale;

    const petalMat = new THREE.MeshStandardMaterial({ color: color, roughness: 0.5 });
    const petalDark = new THREE.MeshStandardMaterial({ color: darkColor, roughness: 0.5 });
    const petalLight = new THREE.MeshStandardMaterial({ color: color.clone().multiplyScalar(1.1), roughness: 0.5 });

    for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const geom = new THREE.BoxGeometry(outerPetalSize, 0.04 * scale, 0.08 * scale);
        const petal = new THREE.Mesh(geom, petalLight);
        petal.position.set(Math.cos(angle) * 0.28 * scale, 0.1 * scale, Math.sin(angle) * 0.28 * scale);
        petal.rotation.y = angle;
        petal.rotation.x = 0.5;
        group.add(petal);
    }
    for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2 + 0.3;
        const geom = new THREE.BoxGeometry(petalSize, 0.04 * scale, 0.07 * scale);
        const petal = new THREE.Mesh(geom, petalMat);
        petal.position.set(Math.cos(angle) * 0.2 * scale, 0.16 * scale, Math.sin(angle) * 0.2 * scale);
        petal.rotation.y = angle;
        petal.rotation.x = 0.45;
        group.add(petal);
    }
    for (let i = 0; i < 4; i++) {
        const angle = (i / 4) * Math.PI * 2 + 0.5;
        const geom = new THREE.BoxGeometry(innerPetalSize, 0.03 * scale, 0.05 * scale);
        const petal = new THREE.Mesh(geom, petalDark);
        petal.position.set(Math.cos(angle) * 0.12 * scale, 0.22 * scale, Math.sin(angle) * 0.12 * scale);
        petal.rotation.y = angle;
        petal.rotation.x = 0.35;
        group.add(petal);
    }

    const centerGeom = new THREE.BoxGeometry(0.1 * scale, 0.06 * scale, 0.1 * scale);
    const centerMat = new THREE.MeshStandardMaterial({ color: darkColor, roughness: 0.4 });
    const center = new THREE.Mesh(centerGeom, centerMat);
    center.position.y = 0.24 * scale;
    group.add(center);

    return group;
}

// ─── Llama normal estilo Minecraft ────────────────────
function createLlamaMinecraft(bodyColor = '#e8d5c4', scale = 1.0) {
    const group = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(bodyColor), roughness: 0.6 });
    const darkMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(bodyColor).multiplyScalar(0.65), roughness: 0.6 });
    const noseMat = new THREE.MeshStandardMaterial({ color: '#3b2b2b', roughness: 0.5 });
    const eyeMat = new THREE.MeshStandardMaterial({ color: '#111111', roughness: 0.1, metalness: 0.3 });

    const s = scale;

    const bodyGeom = new THREE.BoxGeometry(1.3 * s, 0.65 * s, 0.8 * s);
    const body = new THREE.Mesh(bodyGeom, bodyMat);
    body.position.y = 0.65 * s;
    group.add(body);

    const neckGeom = new THREE.BoxGeometry(0.2 * s, 0.65 * s, 0.2 * s);
    const neck = new THREE.Mesh(neckGeom, bodyMat);
    neck.position.set(0.35 * s, 1.05 * s, 0);
    neck.rotation.z = -0.2;
    group.add(neck);

    const headGeom = new THREE.BoxGeometry(0.38 * s, 0.32 * s, 0.28 * s);
    const head = new THREE.Mesh(headGeom, bodyMat);
    head.position.set(0.52 * s, 1.45 * s, 0);
    group.add(head);

    const snoutGeom = new THREE.BoxGeometry(0.16 * s, 0.12 * s, 0.12 * s);
    const snout = new THREE.Mesh(snoutGeom, darkMat);
    snout.position.set(0.64 * s, 1.38 * s, 0);
    group.add(snout);

    const noseGeom = new THREE.BoxGeometry(0.06 * s, 0.06 * s, 0.06 * s);
    const nose = new THREE.Mesh(noseGeom, noseMat);
    nose.position.set(0.72 * s, 1.4 * s, 0);
    group.add(nose);

    for (let side = -1; side <= 1; side += 2) {
        const earGeom = new THREE.BoxGeometry(0.08 * s, 0.22 * s, 0.08 * s);
        const ear = new THREE.Mesh(earGeom, bodyMat);
        ear.position.set(0.45 * s, 1.6 * s, 0.12 * s * side);
        ear.rotation.z = side * 0.2;
        ear.rotation.x = side * 0.2;
        group.add(ear);
    }

    for (let side = -1; side <= 1; side += 2) {
        const eyeGeom = new THREE.BoxGeometry(0.06 * s, 0.06 * s, 0.06 * s);
        const eye = new THREE.Mesh(eyeGeom, eyeMat);
        eye.position.set(0.6 * s, 1.5 * s, 0.1 * s * side);
        group.add(eye);
    }

    for (let side = -1; side <= 1; side += 2) {
        const legGeom = new THREE.BoxGeometry(0.12 * s, 0.5 * s, 0.12 * s);
        const leg = new THREE.Mesh(legGeom, bodyMat);
        leg.position.set(0.32 * s, 0.25 * s, 0.18 * s * side);
        group.add(leg);
    }

    for (let side = -1; side <= 1; side += 2) {
        const legGeom = new THREE.BoxGeometry(0.14 * s, 0.45 * s, 0.14 * s);
        const leg = new THREE.Mesh(legGeom, bodyMat);
        leg.position.set(-0.32 * s, 0.28 * s, 0.18 * s * side);
        group.add(leg);
    }

    const tailGeom = new THREE.BoxGeometry(0.1 * s, 0.12 * s, 0.1 * s);
    const tail = new THREE.Mesh(tailGeom, darkMat);
    tail.position.set(-0.6 * s, 0.55 * s, 0.05 * s);
    group.add(tail);

    const blanketGeom = new THREE.BoxGeometry(0.9 * s, 0.35 * s, 0.85 * s);
    const blanketMat = new THREE.MeshStandardMaterial({ color: '#c47a5a', roughness: 0.7 });
    const blanket = new THREE.Mesh(blanketGeom, blanketMat);
    blanket.position.set(-0.02 * s, 0.63 * s, 0);
    group.add(blanket);

    const stripeGeom = new THREE.BoxGeometry(0.92 * s, 0.06 * s, 0.87 * s);
    const stripeMat = new THREE.MeshStandardMaterial({ color: '#e8c9a0', roughness: 0.6 });
    for (let yOff = -0.1; yOff <= 0.1; yOff += 0.2) {
        const stripe = new THREE.Mesh(stripeGeom, stripeMat);
        stripe.position.set(-0.02 * s, 0.63 * s + yOff * s, 0);
        group.add(stripe);
    }

    return group;
}

// ─── Llama peluda (fluffy) estilo Minecraft ──────────
// Agrega cubos de "lana" sobre el cuerpo y cabeza
function createFluffyLlamaMinecraft(bodyColor = '#e8d5c4', scale = 1.0) {
    const group = createLlamaMinecraft(bodyColor, scale); // base normal
    const fluffColor = new THREE.Color(bodyColor).multiplyScalar(1.1);
    const fluffMat = new THREE.MeshStandardMaterial({ color: fluffColor, roughness: 0.9 });
    const fluffDarkMat = new THREE.MeshStandardMaterial({ color: fluffColor.multiplyScalar(0.8), roughness: 0.9 });

    const s = scale;
    const fluffSize = 0.07 * s;

    // Función para colocar un cubo de lana en una posición relativa
    const addFluff = (x, y, z, mat = fluffMat) => {
        const geom = new THREE.BoxGeometry(fluffSize, fluffSize, fluffSize);
        const cube = new THREE.Mesh(geom, mat);
        cube.position.set(x, y, z);
        group.add(cube);
    };

    // Lana sobre el cuerpo (caja principal)
    const bodyX = 0, bodyY = 0.65 * s, bodyZ = 0;
    const bodyW = 1.3 * s, bodyH = 0.65 * s, bodyD = 0.8 * s;
    for (let i = 0; i < 12; i++) {
        const randX = (Math.random() - 0.5) * bodyW * 0.9;
        const randY = (Math.random() - 0.5) * bodyH * 0.7;
        const randZ = (Math.random() - 0.5) * bodyD * 0.9;
        addFluff(bodyX + randX, bodyY + randY + 0.05 * s, bodyZ + randZ, Math.random() < 0.5 ? fluffMat : fluffDarkMat);
    }

    // Lana extra en la cabeza
    const headX = 0.52 * s, headY = 1.45 * s, headZ = 0;
    const headW = 0.38 * s, headH = 0.32 * s, headD = 0.28 * s;
    for (let i = 0; i < 6; i++) {
        const randX = (Math.random() - 0.5) * headW;
        const randY = (Math.random() - 0.5) * headH * 0.6;
        const randZ = (Math.random() - 0.5) * headD;
        addFluff(headX + randX, headY + randY + 0.1 * s, headZ + randZ, fluffMat);
    }

    // Lana en cuello
    for (let i = 0; i < 3; i++) {
        addFluff(0.35 * s + (Math.random() - 0.5) * 0.15 * s, 1.05 * s + (Math.random() - 0.5) * 0.3 * s, (Math.random() - 0.5) * 0.15 * s, fluffDarkMat);
    }

    return group;
}

// ─── Inicializar escena ──────────────────────────────────
export function initScene3D(canvas) {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#fdf5f0');
    scene.fog = new THREE.Fog('#fdf5f0', 2, 16);

    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.5, 25);
    camera.position.set(0, 1.2, 8);
    camera.lookAt(0, 0.8, 0);

    // Iluminación
    const ambient = new THREE.AmbientLight('#fffaf5', 0.8);
    const main = new THREE.DirectionalLight('#fffef8', 1.6);
    main.position.set(4, 7, 3);
    const fill = new THREE.DirectionalLight('#ffe4d0', 0.7);
    fill.position.set(-3, 2, -2);
    const rim = new THREE.DirectionalLight('#c8d8f8', 0.9);
    rim.position.set(0, 2, -5);
    const point = new THREE.PointLight('#ffd4c0', 4, 7, 1.2);
    point.position.set(0, 1.8, 2.5);
    scene.add(ambient, main, fill, rim, point);

    // ─── Claveles ───────────────────────────────────────
    const flowerGroups = [];
    const flowerData = [];
    const colors = [
        '#ffffff', '#fff5f5', '#ffd1dc', '#f8c8d2', '#f5b7c5',
        '#ed8a9e', '#e85d75', '#d93b4d', '#c42e3b', '#fef0f0',
        '#fce4ec', '#fdf2f2'
    ];
    const flowerCount = window.innerWidth < 600 ? 35 : 55;
    for (let i = 0; i < flowerCount; i++) {
        const colorHex = colors[Math.floor(Math.random() * colors.length)];
        const s = 0.5 + Math.random() * 0.7;
        const carnation = createCarnationMinecraft(colorHex, s);
        const angle = Math.random() * Math.PI * 2;
        const radius = 2.5 + Math.random() * 5.5;
        const y = -1.2 + Math.random() * 3.5;
        carnation.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
        carnation.rotation.y = Math.random() * Math.PI * 2;
        carnation.userData = {
            basePosition: carnation.position.clone(),
            swayPhase: Math.random() * Math.PI * 2,
            swaySpeed: 0.4 + Math.random() * 0.8,
            swayAmpX: 0.025 + Math.random() * 0.05, // movimiento incrementado
            swayAmpZ: 0.02 + Math.random() * 0.04,
        };
        flowerGroups.push(carnation);
        flowerData.push(carnation);
        scene.add(carnation);
    }

    // ─── Llamas (más cantidad, café y peludas) ─────────
    const llamaGroups = [];
    const llamaColors = [
        '#e8d5c4', '#ecdcc8', '#e5d0bb', '#f0e0d0',
        '#8B5A2B', '#6B4226', '#A0522D', '#5C4033',  // cafés intensos
        '#C19A6B', '#9C7A4D'
    ];
    const llamaPositions = [
        { x: -2.8, y: -0.85, z: -1.2, ry: 0.6, s: 0.82 },
        { x: 2.5, y: -0.8, z: -1.8, ry: -0.5, s: 0.78 },
        { x: -1.5, y: -0.9, z: 2.3, ry: 2.2, s: 0.72 },
        { x: 0.8, y: -0.85, z: -2.6, ry: 1.0, s: 0.76 },
        { x: -3.0, y: -0.9, z: 1.0, ry: -1.5, s: 0.8 },
        { x: 2.0, y: -0.95, z: 1.5, ry: 0.3, s: 0.7 },
    ];

    const llamaCount = window.innerWidth < 600 ? 4 : 6;
    for (let i = 0; i < llamaCount; i++) {
        const pos = llamaPositions[i % llamaPositions.length];
        const colorHex = llamaColors[Math.floor(Math.random() * llamaColors.length)];
        // 50% probabilidad de ser peluda
        const isFluffy = Math.random() < 0.5;
        const llama = isFluffy ? createFluffyLlamaMinecraft(colorHex, pos.s) : createLlamaMinecraft(colorHex, pos.s);
        llama.position.set(pos.x, pos.y, pos.z);
        llama.rotation.y = pos.ry;
        llama.userData = {
            basePosition: llama.position.clone(),
            baseRotationY: pos.ry,
            swayPhase: Math.random() * Math.PI * 2,
            swaySpeed: 0.35 + Math.random() * 0.5,   // velocidad mayor
            swayAmp: 0.02 + Math.random() * 0.035,   // amplitud mayor
        };
        llamaGroups.push(llama);
        scene.add(llama);
    }

    // ─── Partículas ultra brillantes ───────────────────
    const glowTexture = createGlowTexture();
    const particleCount = window.innerWidth < 600 ? 80 : 180;
    const particlesGeom = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const particlesMeta = [];

    for (let i = 0; i < particleCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = 2 + Math.random() * 7;
        positions[i * 3] = Math.cos(angle) * radius;
        positions[i * 3 + 1] = -1.5 + Math.random() * 4.5;
        positions[i * 3 + 2] = Math.sin(angle) * radius;
        sizes[i] = 0.1 + Math.random() * 0.2;
        particlesMeta.push({
            baseY: positions[i * 3 + 1],
            phase: Math.random() * Math.PI * 2,
            speed: 0.3 + Math.random() * 0.7,
            amp: 0.2 + Math.random() * 0.7,
        });
    }

    particlesGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeom.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const particlesMat = new THREE.PointsMaterial({
        map: glowTexture,
        color: '#ffffff',
        size: 0.14,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        transparent: true,
        opacity: 0.9,
    });
    const particles = new THREE.Points(particlesGeom, particlesMat);
    particles.userData = { meta: particlesMeta, positions };
    scene.add(particles);

    // Suelo suave
    const groundGeom = new THREE.PlaneGeometry(16, 16);
    const groundMat = new THREE.MeshStandardMaterial({
        color: '#e8ddd0',
        roughness: 0.95,
        transparent: true,
        opacity: 0.4,
    });
    const ground = new THREE.Mesh(groundGeom, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -1.6;
    scene.add(ground);

    // ─── Animación con más movimiento ─────────────────
    const clock = new THREE.Clock();
    let animationId;
    let reducedMotion = false;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion = motionQuery.matches;
    motionQuery.addEventListener('change', (e) => { reducedMotion = e.matches; });

    function animate() {
        animationId = requestAnimationFrame(animate);
        const time = clock.getElapsedTime();

        if (!reducedMotion) {
            // Claveles: balanceo más notorio
            flowerData.forEach(flower => {
                const ud = flower.userData;
                if (!ud?.basePosition) return;
                const swayX = Math.sin(time * ud.swaySpeed + ud.swayPhase) * ud.swayAmpX;
                const swayZ = Math.cos(time * ud.swaySpeed * 0.7 + ud.swayPhase) * ud.swayAmpZ;
                flower.position.x = ud.basePosition.x + swayX;
                flower.position.z = ud.basePosition.z + swayZ;
                flower.rotation.z += Math.sin(time * ud.swaySpeed * 1.3 + ud.swayPhase) * 0.003;
            });

            // Llamas: movimiento amplificado
            llamaGroups.forEach(llama => {
                const ud = llama.userData;
                if (!ud?.basePosition) return;
                const sway = Math.sin(time * ud.swaySpeed + ud.swayPhase) * ud.swayAmp;
                llama.position.x = ud.basePosition.x + sway * 1.2; // más horizontal
                llama.rotation.y = ud.baseRotationY + sway * 0.8;
                llama.position.y = ud.basePosition.y + Math.abs(sway) * 0.5; // rebote vertical
                // Pequeño balanceo de cabeza (para las peludas también aplica)
                if (llama.children.length > 5) {
                    // supongamos que el cuello es children[3] o similar; no es exacto, pero podemos rotar un poco
                    // mejor no forzar, el movimiento general es suficiente.
                }
            });

            // Partículas
            const posArr = particles.userData.positions;
            const meta = particles.userData.meta;
            for (let i = 0; i < meta.length; i++) {
                const m = meta[i];
                posArr[i * 3 + 1] = m.baseY + Math.sin(time * m.speed + m.phase) * m.amp;
                posArr[i * 3] += Math.cos(time * 0.5 + m.phase) * 0.003;
            }
            particles.geometry.attributes.position.needsUpdate = true;

            camera.position.x = Math.sin(time * 0.2) * 0.5;
            camera.position.y = 1.2 + Math.sin(time * 0.25) * 0.15;
            camera.lookAt(0, 0.8, 0);
        }

        renderer.render(scene, camera);
    }

    function onResize() {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }
    window.addEventListener('resize', onResize, { passive: true });

    function dispose() {
        cancelAnimationFrame(animationId);
        window.removeEventListener('resize', onResize);
        renderer.dispose();
        scene.traverse(obj => {
            if (obj.geometry) obj.geometry.dispose();
            if (obj.material) {
                (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach(m => m.dispose());
            }
        });
    }

    animate();

    return { scene, camera, renderer, dispose, getFlowerGroups: () => flowerGroups, getLlamaGroups: () => llamaGroups };
}