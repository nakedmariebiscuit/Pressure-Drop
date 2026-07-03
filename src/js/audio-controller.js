/**
 * Pressure Drop - Enhanced Audio Controller
 */

class AudioController {
    constructor() {
        this.audioCtx = null;
        this.masterGain = null;
        this.ambienceGain = null;
        this.dropletGain = null;
        this.dragGain = null;
        
        this.isMuted = false;
        this.volumes = {
            master: 0.5,
            ambience: 0.4,
            droplet: 0.7,
            drag: 0.3
        };
        
        this.isInitialized = false;
    }

    init() {
        if (this.isInitialized) return;

        try {
            this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            
            // Master Gain
            this.masterGain = this.audioCtx.createGain();
            this.masterGain.connect(this.audioCtx.destination);
            this.masterGain.gain.value = this.volumes.master;

            // Sub-gains for individual categories
            this.ambienceGain = this.audioCtx.createGain();
            this.ambienceGain.connect(this.masterGain);
            this.ambienceGain.gain.value = this.volumes.ambience;

            this.dropletGain = this.audioCtx.createGain();
            this.dropletGain.connect(this.masterGain);
            this.dropletGain.gain.value = this.volumes.droplet;

            this.dragGain = this.audioCtx.createGain();
            this.dragGain.connect(this.masterGain);
            this.dragGain.gain.value = this.volumes.drag;
            
            this.startAmbience();
            this.isInitialized = true;
        } catch (e) {
            console.error("Audio init failed:", e);
        }
    }

    startAmbience() {
        const bufferSize = 2 * this.audioCtx.sampleRate;
        const noiseBuffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
        const output = noiseBuffer.getChannelData(0);

        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }

        const whiteNoise = this.audioCtx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        const filter = this.audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 350;

        whiteNoise.connect(filter);
        filter.connect(this.ambienceGain);
        whiteNoise.start();
    }

    playDropSound(size = 1) {
        if (!this.isInitialized || this.isMuted) return;

        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        const frequency = 700 / (size * 0.4 + 0.6);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(frequency, this.audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(frequency * 0.4, this.audioCtx.currentTime + 0.15);

        gain.gain.setValueAtTime(0.15 * size, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + 0.25);

        osc.connect(gain);
        gain.connect(this.dropletGain);

        osc.start();
        osc.stop(this.audioCtx.currentTime + 0.3);
    }

    playWaveSound() {
        if (!this.isInitialized || this.isMuted) return;

        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(200, this.audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, this.audioCtx.currentTime + 0.1);

        gain.gain.setValueAtTime(0.05, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + 0.1);

        osc.connect(gain);
        gain.connect(this.dragGain);

        osc.start();
        osc.stop(this.audioCtx.currentTime + 0.1);
    }

    setVolume(category, value) {
        const volume = value / 100;
        this.volumes[category] = volume;
        
        let targetGain = null;
        switch(category) {
            case 'master': targetGain = this.masterGain; break;
            case 'ambience': targetGain = this.ambienceGain; break;
            case 'droplet': targetGain = this.dropletGain; break;
            case 'drag': targetGain = this.dragGain; break;
        }

        if (targetGain) {
            targetGain.gain.setTargetAtTime(volume, this.audioCtx.currentTime, 0.1);
        }
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        if (this.masterGain) {
            this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : this.volumes.master, this.audioCtx.currentTime, 0.1);
        }
        return this.isMuted;
    }
}
