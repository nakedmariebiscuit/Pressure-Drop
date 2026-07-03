/**
 * Pressure Drop - Final Refined Ripple Engine
 */

class RippleEngine {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        
        this.damping = 0.985; 
        this.resolution = 2; 
        this.speedFactor = 1.0; 
        this.dragSpacing = 15;  
        
        this.width = 0;
        this.height = 0;
        this.cols = 0;
        this.rows = 0;
        
        this.buffer1 = [];
        this.buffer2 = [];
        
        this.time = 0;
        this.resize();
    }

    resize() {
        this.width = this.canvas.clientWidth;
        this.height = this.canvas.clientHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        this.cols = Math.floor(this.width / this.resolution);
        this.rows = Math.floor(this.height / this.resolution);
        this.buffer1 = new Float32Array(this.cols * this.rows);
        this.buffer2 = new Float32Array(this.cols * this.rows);
    }

    setSpeed(value) {
        this.speedFactor = (value / 10) * 1.5 + 0.5; 
    }

    setDragSpacing(value) {
        this.dragSpacing = 35 - (value * 3); 
    }

    addRipple(x, y, strength = 512, radius = 2) {
        const gridX = Math.floor(x / this.resolution);
        const gridY = Math.floor(y / this.resolution);
        
        for (let i = -radius; i <= radius; i++) {
            for (let j = -radius; j <= radius; j++) {
                const cx = gridX + i;
                const cy = gridY + j;
                if (cx > 0 && cx < this.cols - 1 && cy > 0 && cy < this.rows - 1) {
                    const dist = Math.sqrt(i*i + j*j);
                    if (dist <= radius) {
                        const index = cx + cy * this.cols;
                        const impact = strength * (1 - dist / radius);
                        this.buffer1[index] += impact;
                    }
                }
            }
        }
    }

    update() {
        this.time += 0.01; 
        this.addAmbientWaves();

        let iterations = Math.max(1, Math.floor(this.speedFactor));
        for (let n = 0; n < iterations; n++) {
            this.computeRipples();
        }
    }

    computeRipples() {
        for (let i = 1; i < this.cols - 1; i++) {
            for (let j = 1; j < this.rows - 1; j++) {
                const index = i + j * this.cols;
                this.buffer2[index] = (
                    (this.buffer1[index - 1] + 
                     this.buffer1[index + 1] + 
                     this.buffer1[index - this.cols] + 
                     this.buffer1[index + this.cols]) / 2 - this.buffer2[index]
                ) * this.damping;
            }
        }
        let temp = this.buffer1;
        this.buffer1 = this.buffer2;
        this.buffer2 = temp;
    }

    addAmbientWaves() {
        // Reverted to subtle background noise
        if (Math.random() > 0.95) {
            const rx = Math.floor(Math.random() * (this.cols - 2)) + 1;
            const ry = Math.floor(Math.random() * (this.rows - 2)) + 1;
            this.buffer1[rx + ry * this.cols] += 2;
        }
    }

    render() {
        const imgData = this.ctx.createImageData(this.width, this.height);
        const data = imgData.data;
        
        const colors = [
            [8, 48, 107],   // #08306B
            [8, 81, 156],   // #08519C
            [33, 113, 181], // #2171B5
            [66, 146, 198], // #4292C6
            [107, 174, 214],// #6BAED6
            [158, 202, 225],// #9ECAE1
            [198, 219, 239] // #C6DBEF
        ];

        // Initial ripple color: #285d8f (RGB: 40, 93, 143)
        const initialRippleColor = [40, 93, 143];

        for (let x = 0; x < this.width; x++) {
            for (let y = 0; y < this.height; y++) {
                const gridX = Math.floor(x / this.resolution);
                const gridY = Math.floor(y / this.resolution);
                const gridIndex = gridX + gridY * this.cols;
                
                const val = this.buffer1[gridIndex];
                const pixelIndex = (x + y * this.width) * 4;
                
                if (Math.abs(val) > 0.05) {
                    let r, g, b;
                    if (Math.abs(val) > 50) { 
                        r = initialRippleColor[0];
                        g = initialRippleColor[1];
                        b = initialRippleColor[2];
                    } else { 
                        let intensity = (val + 30) / 60; 
                        intensity = Math.max(0, Math.min(0.99, intensity));
                        
                        const colorIdx = Math.floor(intensity * (colors.length - 1));
                        const color = colors[colorIdx];
                        r = color[0];
                        g = color[1];
                        b = color[2];
                    }
                    
                    data[pixelIndex] = r;
                    data[pixelIndex + 1] = g;
                    data[pixelIndex + 2] = b;
                    data[pixelIndex + 3] = Math.min(180, Math.abs(val) * 8); 
                } else {
                    data[pixelIndex + 3] = 0;
                }
            }
        }
        this.ctx.putImageData(imgData, 0, 0);
    }
}
