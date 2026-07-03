# Pressure Drop - Calming Water Simulation 

## About

"Pressure Drop" is an interactive web application that simulates a calming water surface, with ripple effects, user controls and immersive effects. Users can interact with the water by clicking anywhere on the screen to create droplets and ripples, or dragging to generate flowing waves that interfere with other ripples. The app is designed to be meditative and mindless to use, creating a chance to distract your mind with meditative visuals.

## Features

*   **Dynamic Water Background with Subtle Gradients:** The background features a slow, shifting gradient, providing a calm and soothing base for the water simulation. The previous attempt at a GIF-inspired wave texture has been removed to maintain a serene aesthetic.
*   **Soundboard:** Individual volume controls for master, ambient water sounds, droplet effects, and drag-through-water sounds.
*   **Visual Droplet Effects:** A cursor that visually expands outward and grows smoothly in size the longer a click is held, providing clear feedback on the droplet's impending size before release. The droplet also features a smooth falling animation.
*   **Adjustable Ripple Speed:** A slider to control how fast ripples generate and fade across the water surface.
*   **Adjustable Ripple Spacing (for Dragging):** A slider that controls the distance *between* ripples created by dragging the mouse, allowing for denser or minimal wave patterns.
*   **Blue Ripple Gradients:** Ripples render with a gradient of blue colors (from `#08306B` to `#F7FBFF`), providing a more realistic and visually appealing effect. The initial ripple color has been adjusted to `#285d8f` for better blending.
*   **Lightweight & Responsive:** Built with standard web technologies (HTML, CSS, Vanilla JavaScript) for optimal performance on desktop browsers.
*   **Embeddable Design:** Structured to be easily integrated into other websites or applications.


## Customization

The "Pressure Drop" app is designed with extensive customization in mind. Here are some common elements you might want to adjust:

*   **Water Colors & Background:** The base water color and moving gradients are defined in `src/css/styles.css` (`.app-container` and `.background-gradient` styles). The `ripple-engine.js` now uses a transparent overlay for ripples, allowing the CSS background to shine through. Adjust the `radial-gradient` in `styles.css` for different background color shifts.
*   **Ripple Physics:** Adjust `this.damping` in `src/js/ripple-engine.js` to fine-tune ripple decay. The `ripple-speed` and `ripple-width` sliders in the UI dynamically adjust the simulation speed and drag ripple spacing.
*   **Ambient Waves:** The `addAmbientWaves` function in `src/js/ripple-engine.js` controls the subtle background wave generation.
*   **Sound Volumes:** Use the individual volume sliders in the UI for master, ambience, droplet, and drag sounds. Default values are set in `src/js/audio-controller.js` within the `this.volumes` object.
*   **Sound Effects:** The synthesized sound parameters (frequencies, gains, envelopes) for droplets and waves can be modified in `src/js/audio-controller.js`.
*   **Droplet Visuals:** The size and appearance of the custom droplet cursor and falling animation can be adjusted in `src/css/styles.css` (`.droplet` class) and `src/js/ui-controller.js` (`currentDropletSize` logic and `animateDropletFall` function).
*   **Embed Size:** The app is designed to fill its parent container. To embed it at a specific size, place the `<div id="pressure-drop-container">` within a parent element (e.g., another `div` or `iframe`) and define the `width` and `height` of that parent element using CSS.
