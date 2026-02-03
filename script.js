// --- 3D Background with Three.js ---
let scene, camera, renderer, hearts = [];

function init3D() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('bg-canvas-container').appendChild(renderer.domElement);

    // Light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // Create Heart Shape function
    const createHeartMesh = () => {
        const x = 0, y = 0;
        const heartShape = new THREE.Shape();
        heartShape.moveTo(x + 0.5, y + 0.5);
        heartShape.bezierCurveTo(x + 0.5, y + 0.5, x + 0.4, y, x, y);
        heartShape.bezierCurveTo(x - 0.6, y, x - 0.6, y + 0.7, x - 0.6, y + 0.7);
        heartShape.bezierCurveTo(x - 0.6, y + 1.1, x - 0.3, y + 1.54, x + 0.5, y + 1.9);
        heartShape.bezierCurveTo(x + 1.2, y + 1.54, x + 1.6, y + 1.1, x + 1.6, y + 0.7);
        heartShape.bezierCurveTo(x + 1.6, y + 0.7, x + 1.6, y, x + 1, y);
        heartShape.bezierCurveTo(x + 0.7, y, x + 0.5, y + 0.5, x + 0.5, y + 0.5);

        const extrudeSettings = { depth: 0.4, bevelEnabled: true, bevelSegments: 2, steps: 2, bevelSize: 0.1, bevelThickness: 0.1 };
        const geometry = new THREE.ExtrudeGeometry(heartShape, extrudeSettings);
        const material = new THREE.MeshPhongMaterial({
            color: 0xff2d75,
            shininess: 100,
            transparent: true,
            opacity: 0.8
        });
        const mesh = new THREE.Mesh(geometry, material);

        // Randomize
        mesh.position.set((Math.random() - 0.5) * 30, (Math.random() - 0.5) * 30, (Math.random() - 0.5) * 20);
        mesh.rotation.x = Math.random() * Math.PI;
        mesh.rotation.y = Math.random() * Math.PI;
        mesh.scale.set(0.5, 0.5, 0.5);

        return {
            mesh,
            rotationSpeed: (Math.random() - 0.5) * 0.02,
            floatSpeed: 0.01 + Math.random() * 0.02
        };
    };

    // Add multiple hearts
    for (let i = 0; i < 40; i++) {
        const heartObj = createHeartMesh();
        hearts.push(heartObj);
        scene.add(heartObj.mesh);
    }

    camera.position.z = 15;

    function animate() {
        requestAnimationFrame(animate);

        hearts.forEach(h => {
            h.mesh.rotation.x += h.rotationSpeed;
            h.mesh.rotation.y += h.rotationSpeed;
            h.mesh.position.y += h.floatSpeed;

            // Loop back from bottom
            if (h.mesh.position.y > 15) {
                h.mesh.position.y = -15;
            }
        });

        renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

init3D();

// --- Main Application Logic ---
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const questionCard = document.getElementById('question-card');
const successCard = document.getElementById('success-card');
const mainHeading = document.getElementById('main-heading');

const messages = [
    "Are you sure, Suhana? 🥺",
    "Really sure?? 😭",
    "Think again, Suhana... 💖",
    "Suhana, Pleeaseee? ✨",
    "I'll be so sad... 💔",
    "You're breaking my heart, Suhana! ❤️‍🩹",
    "Give it a chance! 🥰",
    "Don't do this to me, Suhana! 😿"
];

let messageIndex = 0;
let yesScale = 1;

const handleNo = () => {
    // Stage 1: Change message
    mainHeading.innerText = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;

    // Stage 2: Grow "Yes"
    yesScale += 0.15;
    yesBtn.style.transform = `scale(${yesScale})`;

    // Stage 3: Move "No" button slightly (Original Jumping logic)
    const maxX = window.innerWidth * 0.3;
    const maxY = window.innerHeight * 0.3;
    const noTranslationX = (Math.random() - 0.5) * maxX;
    const noTranslationY = (Math.random() - 0.5) * maxY;
    noBtn.style.transform = `translate(${noTranslationX}px, ${noTranslationY}px)`;
};

const handleYes = () => {
    questionCard.classList.add('hidden');
    successCard.classList.remove('hidden');

    // Change heart colors to gold/white for success
    hearts.forEach(h => {
        h.mesh.material.color.setHex(0xffd700);
        h.rotationSpeed *= 3;
    });

    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);

        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    createHearts();
};

const createHearts = () => {
    const container = document.querySelector('.floating-hearts-container');
    const heartSymbols = ['❤️', '💖', '💝', '💕', '💗'];
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.setProperty('--duration', (Math.random() * 3 + 2) + 's');
            heart.style.fontSize = (Math.random() * 1 + 1) + 'rem';
            container.appendChild(heart);
            setTimeout(() => heart.remove(), 5000);
        }, i * 100);
    }
};

noBtn.addEventListener('mouseover', handleNo);
noBtn.addEventListener('click', handleNo);
yesBtn.addEventListener('click', handleYes);

// Mouse parallax effect
document.addEventListener('mousemove', (e) => {
    const card = document.querySelector('.card:not(.hidden)');
    if (card) {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    }

    if (camera) {
        camera.position.x = (e.clientX - window.innerWidth / 2) * 0.005;
        camera.position.y = (window.innerHeight / 2 - e.clientY) * 0.005;
        camera.lookAt(scene.position);
    }
});
