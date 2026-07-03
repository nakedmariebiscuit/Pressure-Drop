/**
 * Pressure Drop - Refined UI Controller
 */

class UIController {
    constructor(app) {
        this.app = app;
        
        this.canvas = document.getElementById('water-canvas');
        this.dropletEl = document.getElementById('visual-droplet');
        this.soundToggle = document.getElementById('sound-toggle');
        
        this.masterVol = document.getElementById('master-volume');
        this.ambienceVol = document.getElementById('ambience-volume');
        this.dropletVol = document.getElementById('droplet-volume');
        this.dragVol = document.getElementById('drag-volume');
        this.rippleSpeed = document.getElementById('ripple-speed');
        this.rippleWidth = document.getElementById('ripple-width');
        
        this.isMouseDown = false;
        this.holdStartTime = 0;
        this.lastMousePos = { x: 0, y: 0 };
        this.currentDropletSize = 12;
        
        this.setupEventListeners();
        this.animateUI();
    }

    setupEventListeners() {
        this.canvas.addEventListener('mousedown', (e) => this.handleMouseDown(e));
        window.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        window.addEventListener('mouseup', (e) => this.handleMouseUp(e));
        
        window.addEventListener('mousemove', (e) => {
            this.lastMousePos = { x: e.clientX, y: e.clientY };
        });

        this.soundToggle.addEventListener('click', () => this.toggleSound());
        
        this.masterVol.addEventListener('input', (e) => this.app.audioController.setVolume('master', e.target.value));
        this.ambienceVol.addEventListener('input', (e) => this.app.audioController.setVolume('ambience', e.target.value));
        this.dropletVol.addEventListener('input', (e) => this.app.audioController.setVolume('droplet', e.target.value));
        this.dragVol.addEventListener('input', (e) => this.app.audioController.setVolume('drag', e.target.value));
        
        this.rippleSpeed.addEventListener('input', (e) => this.app.rippleEngine.setSpeed(e.target.value));
        this.rippleWidth.addEventListener('input', (e) => this.app.rippleEngine.setDragSpacing(e.target.value));
        
        window.addEventListener('resize', () => this.app.rippleEngine.resize());
    }

    animateUI() {
        // Continuous UI update for smooth droplet growth
        const update = () => {
            this.updateCustomCursor();
            requestAnimationFrame(update);
        };
        update();
    }

    updateCustomCursor() {
        this.dropletEl.classList.remove('hidden');
        this.dropletEl.style.left = `${this.lastMousePos.x}px`;
        this.dropletEl.style.top = `${this.lastMousePos.y}px`;

        if (this.isMouseDown) {
            const duration = Date.now() - this.holdStartTime;
            // Smoothly expand from 12px to 80px over 2.5 seconds
            const targetSize = 12 + Math.min(68, duration / 35);
            
            // Linear interpolation for smoothness
            this.currentDropletSize += (targetSize - this.currentDropletSize) * 0.1;
            
            this.dropletEl.style.width = `${this.currentDropletSize}px`;
            this.dropletEl.style.height = `${this.currentDropletSize}px`;
        } else {
            this.currentDropletSize += (12 - this.currentDropletSize) * 0.2;
            this.dropletEl.style.width = `${this.currentDropletSize}px`;
            this.dropletEl.style.height = `${this.currentDropletSize}px`;
        }
    }

    handleMouseDown(e) {
        this.isMouseDown = true;
        this.holdStartTime = Date.now();
        this.lastDragPos = { x: e.clientX, y: e.clientY };
        this.app.audioController.init();
    }

    handleMouseMove(e) {
        if (!this.isMouseDown) return;
        
        const dx = e.clientX - this.lastDragPos.x;
        const dy = e.clientY - this.lastDragPos.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        // Use the dragSpacing from Ripple Engine (controlled by Ripple Width slider)
        if (dist > this.app.rippleEngine.dragSpacing) {
            this.app.rippleEngine.addRipple(e.clientX, e.clientY, 80, 3);
            this.app.audioController.playWaveSound();
            this.lastDragPos = { x: e.clientX, y: e.clientY };
        }
    }

    handleMouseUp(e) {
        if (!this.isMouseDown) return;
        
        const holdDuration = Date.now() - this.holdStartTime;
        const strengthMultiplier = Math.min(2500, holdDuration) / 400 + 1;
        const strength = 500 * strengthMultiplier;
        
        this.animateDropletFall(e.clientX, e.clientY, strength, strengthMultiplier);
        this.isMouseDown = false;
    }

    animateDropletFall(x, y, strength, multiplier) {
        const faller = document.createElement('div');
        faller.className = 'droplet';
        faller.style.width = `${this.currentDropletSize}px`;
        faller.style.height = `${this.currentDropletSize}px`;
        faller.style.left = `${x}px`;
        faller.style.top = `${y}px`;
        faller.style.opacity = '1';
        faller.style.transition = 'all 0.4s cubic-bezier(0.5, 0, 0.7, 0.4)';
        
        document.body.appendChild(faller);
        
        requestAnimationFrame(() => {
            // Shrink and fade as it "hits" the water
            faller.style.transform = 'translate(-50%, -50%) scale(0.1)';
            faller.style.opacity = '0';
        });
        
        setTimeout(() => {
            // Add ripple with radius proportional to hold time
            const radius = Math.floor(multiplier) + 2;
            this.app.rippleEngine.addRipple(x, y, strength, radius);
            this.app.audioController.playDropSound(multiplier);
            faller.remove();
        }, 400);
    }

    toggleSound() {
        const isMuted = this.app.audioController.toggleMute();
        this.soundToggle.textContent = isMuted ? '🔇 Unmute All' : '🔈 Mute All';
    }
}
