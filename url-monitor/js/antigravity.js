/**
 * Antigravity — Enhanced Vanilla Three.js Implementation
 * Ported from the latest React Bits Antigravity component snippet
 * Updated with user's Neon Green theme (#e6ff29) and intensified physics
 */

class AntigravityBackground {
    constructor(options = {}) {
        this.container = document.getElementById(options.canvasId || 'antigravity-bg');
        if (!this.container) return;

        this.options = {
            count: 300,
            magnetRadius: 10,
            ringRadius: 10,
            waveSpeed: 0.4,
            waveAmplitude: 1,
            particleSize: 2,
            lerpSpeed: 0.1,
            color: '#79d494', // Lighter Brand Green
            autoAnimate: false,
            particleVariance: 1,
            rotationSpeed: 0,
            depthFactor: 1,
            pulseSpeed: 3,
            particleShape: 'capsule',
            fieldStrength: 10,
            ...options
        };

        this.mouse = new THREE.Vector2();
        this.lastMousePos = { x: 0, y: 0 };
        this.lastMouseMoveTime = 0;
        this.virtualMouse = { x: 0, y: 0 };
        this.viewport = { width: 0, height: 0 };
        this.dummy = new THREE.Object3D();
        this.particles = [];

        this.init();
    }

    init() {
        // Scene setup
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.z = 50;

        this.renderer = new THREE.WebGLRenderer({
            canvas: this.container,
            alpha: true,
            antialias: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        this.updateViewport();

        // Create particles
        this.createParticles();

        // Listeners
        window.addEventListener('resize', () => this.onResize());
        window.addEventListener('mousemove', (e) => this.onMouseMove(e));

        this.animate();
    }

    updateViewport() {
        const aspect = window.innerWidth / window.innerHeight;
        const distance = this.camera.position.z;
        const vFov = (this.camera.fov * Math.PI) / 180;
        const height = 2 * Math.tan(vFov / 2) * distance;
        const width = height * aspect;

        this.viewport.width = width;
        this.viewport.height = height;
    }

    createParticles() {
        const { count, particleShape, color } = this.options;
        const { width, height } = this.viewport;

        let geometry;
        switch (particleShape) {
            case 'capsule':
                geometry = new THREE.CapsuleGeometry(0.1, 0.4, 4, 8);
                break;
            case 'sphere':
                geometry = new THREE.SphereGeometry(0.2, 16, 16);
                break;
            case 'box':
                geometry = new THREE.BoxGeometry(0.3, 0.3, 0.3);
                break;
            case 'tetrahedron':
                geometry = new THREE.TetrahedronGeometry(0.3);
                break;
            default:
                geometry = new THREE.CapsuleGeometry(0.1, 0.4, 4, 8);
        }

        const material = new THREE.MeshBasicMaterial({ color: color });
        this.mesh = new THREE.InstancedMesh(geometry, material, count);
        this.scene.add(this.mesh);

        const w = width || 100;
        const h = height || 100;

        for (let i = 0; i < count; i++) {
            const pt = Math.random() * 100;
            const speed = 0.01 + Math.random() / 200;

            // Random distribution within viewport
            const x = (Math.random() - 0.5) * w;
            const y = (Math.random() - 0.5) * h;
            const z = (Math.random() - 0.5) * 20;

            const randomRadiusOffset = (Math.random() - 0.5) * 2;

            this.particles.push({
                t: pt,
                speed,
                mx: x,
                my: y,
                mz: z,
                cx: x,
                cy: y,
                cz: z,
                randomRadiusOffset
            });
        }
    }

    onMouseMove(e) {
        const newX = (e.clientX / window.innerWidth) * 2 - 1;
        const newY = -(e.clientY / window.innerHeight) * 2 + 1;

        const mouseDist = Math.sqrt(Math.pow(newX - this.lastMousePos.x, 2) + Math.pow(newY - this.lastMousePos.y, 2));

        if (mouseDist > 0.001) {
            this.lastMouseMoveTime = Date.now();
            this.lastMousePos = { x: newX, y: newY };
        }

        this.mouse.x = newX;
        this.mouse.y = newY;
    }

    onResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.updateViewport();
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        const now = Date.now();
        const t_sec = performance.now() / 1000;
        const {
            waveSpeed, lerpSpeed, depthFactor, rotationSpeed,
            magnetRadius, fieldStrength, ringRadius, pulseSpeed,
            particleVariance, particleSize, autoAnimate, waveAmplitude
        } = this.options;

        // Visual mouse smoothing
        let destX = (this.mouse.x * this.viewport.width) / 2;
        let destY = (this.mouse.y * this.viewport.height) / 2;

        if (autoAnimate && now - this.lastMouseMoveTime > 2000) {
            destX = Math.sin(t_sec * 0.5) * (this.viewport.width / 4);
            destY = Math.cos(t_sec * 0.5 * 2) * (this.viewport.height / 4);
        }

        const smoothFactor = 0.05;
        this.virtualMouse.x += (destX - this.virtualMouse.x) * smoothFactor;
        this.virtualMouse.y += (destY - this.virtualMouse.y) * smoothFactor;

        const targetX = this.virtualMouse.x;
        const targetY = this.virtualMouse.y;
        const globalRotation = t_sec * rotationSpeed;

        this.particles.forEach((particle, i) => {
            // Update internal particle time
            particle.t += particle.speed / 2;
            const pt = particle.t;

            const projectionFactor = 1 - particle.cz / 50;
            const projectedTargetX = targetX * projectionFactor;
            const projectedTargetY = targetY * projectionFactor;

            const dx = particle.mx - projectedTargetX;
            const dy = particle.my - projectedTargetY;
            const dist = Math.sqrt(dx * dx + dy * dy);

            let targetPos = {
                x: particle.mx,
                y: particle.my,
                z: particle.mz * depthFactor
            };

            if (dist < magnetRadius) {
                const angle = Math.atan2(dy, dx) + globalRotation;
                const wave = Math.sin(pt * waveSpeed + angle) * (0.5 * waveAmplitude);
                const deviation = particle.randomRadiusOffset * (5 / (fieldStrength + 0.1));
                const currentRingRadius = ringRadius + wave + deviation;

                targetPos.x = projectedTargetX + currentRingRadius * Math.cos(angle);
                targetPos.y = projectedTargetY + currentRingRadius * Math.sin(angle);
                targetPos.z = particle.mz * depthFactor + Math.sin(pt) * (1 * waveAmplitude * depthFactor);
            }

            // Lerp current position to target pos
            particle.cx += (targetPos.x - particle.cx) * lerpSpeed;
            particle.cy += (targetPos.y - particle.cy) * lerpSpeed;
            particle.cz += (targetPos.z - particle.cz) * lerpSpeed;

            this.dummy.position.set(particle.cx, particle.cy, particle.cz);

            // LookAt behavior: point towards projected target offset by current Z
            this.dummy.lookAt(projectedTargetX, projectedTargetY, particle.cz);
            this.dummy.rotateX(Math.PI / 2);

            const currentDistToMouse = Math.sqrt(
                Math.pow(particle.cx - projectedTargetX, 2) + Math.pow(particle.cy - projectedTargetY, 2)
            );

            // Ring scaling effect
            const distFromRing = Math.abs(currentDistToMouse - ringRadius);
            let scaleFactor = 1 - distFromRing / 10;
            scaleFactor = Math.max(0, Math.min(1, scaleFactor));

            const finalScale = scaleFactor * (0.8 + Math.sin(t_sec * pulseSpeed) * 0.2 * particleVariance) * particleSize;
            this.dummy.scale.set(finalScale, finalScale, finalScale);

            this.dummy.updateMatrix();
            this.mesh.setMatrixAt(i, this.dummy.matrix);
        });

        this.mesh.instanceMatrix.needsUpdate = true;
        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize after initial paint once DOM is ready.
function initAntigravity() {
    if (typeof THREE === 'undefined') return;
    const isAuthPage = !!document.querySelector('.auth-container');

    const start = () => {
        window.antigravity = new AntigravityBackground({
            count: isAuthPage ? 120 : 300
        });
    };

    const delay = isAuthPage ? 350 : 0;
    if ('requestIdleCallback' in window) {
        window.requestIdleCallback(() => setTimeout(start, delay), { timeout: 1000 });
        return;
    }

    setTimeout(start, delay);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAntigravity);
} else {
    initAntigravity();
}
