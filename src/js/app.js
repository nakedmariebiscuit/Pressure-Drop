/**
 * Pressure Drop - Main Application
 * This file initializes all components and runs the main animation loop.
 */

class PressureDropApp {
    constructor() {
        // Initialize Components
        const canvas = document.getElementById('water-canvas');
        
        this.rippleEngine = new RippleEngine(canvas);
        this.audioController = new AudioController();
        this.uiController = new UIController(this);
        
        // Start the animation loop
        this.animate();
    }

    /**
     * The main loop that runs at 60 frames per second.
     */
    animate() {
        // 1. Update the physics simulation
        this.rippleEngine.update();
        
        // 2. Render the new state to the canvas
        this.rippleEngine.render();
        
        // 3. Request the next frame
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize the app when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new PressureDropApp();
});
