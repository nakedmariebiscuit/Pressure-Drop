# Pressure Drop - Calming Water Simulation (Refined Background)

## Overview

"Pressure Drop" is an interactive web application that simulates a calming water surface, now featuring highly refined visuals, dynamic controls, and immersive effects. Users can interact with the water by clicking to create droplets and ripples, or dragging to generate flowing waves and wave interference patterns. The app is designed to be meditative and mindless to use, offering a gentle visual and auditory experience with extensive customization.

## Key Features & Enhancements

*   **Dynamic Water Background with Subtle Gradients:** The background features slow, shifting color gradients, providing a calm and soothing base for the water simulation. The previous attempt at a GIF-inspired wave texture has been removed to maintain a serene aesthetic.
*   **Detailed Soundboard:** Individual volume controls for master, ambient water sounds, droplet effects, and drag-through-water sounds.
*   **Enhanced Visual Droplet Effects:** A custom cursor that visually expands outward and grows smoothly in size the longer a click is held, providing clear feedback on the droplet's impending size before release. The droplet also features a smooth falling animation.
*   **Adjustable Ripple Speed:** A slider to precisely control how fast ripples propagate and fade across the water surface.
*   **Adjustable Ripple Spacing (for Dragging):** A slider that controls the distance *between* ripples created by dragging the mouse, allowing for denser or sparser wave patterns.
*   **Vibrant Blue Ripple Gradients:** Ripples now render with a rich gradient of blue colors (from `#08306B` to `#F7FBFF`), providing a more realistic and visually appealing effect. The initial ripple color has been adjusted to `#285d8f` for better blending.
*   **Lightweight & Responsive:** Built with standard web technologies (HTML, CSS, Vanilla JavaScript) for optimal performance on desktop browsers.
*   **Embeddable Design:** Structured to be easily integrated into other websites or applications.

## How to Run Locally

To experience "Pressure Drop" on your local machine, follow these simple steps:

1.  **Clone the Repository (or Download):**
    If you have Git installed, you can clone this repository:
    ```bash
    git clone https://github.com/your-username/pressure-drop.git
    ```
    Alternatively, you can download the project files as a ZIP archive and extract them.

2.  **Navigate to the Project Directory:**
    Open your terminal or command prompt and change into the `pressure-drop` directory:
    ```bash
    cd pressure-drop
    ```

3.  **Open `index.html`:**
    Simply open the `index.html` file in your preferred modern web browser (Chrome, Firefox, Edge, Safari). You can do this by double-clicking the file in your file explorer or by dragging it into an open browser window.

    ```bash
    # Example for Linux/macOS
    open index.html
    # Example for Windows
    start index.html
    ```

    The application should load immediately, and you can start interacting with the water surface.

## Project Structure

The project follows a clear and organized structure to ensure maintainability and readability:

```
pressure-drop/
├── index.html                  # Main HTML file, entry point of the application
├── README.md                   # This file
└── src/
    ├── css/
    │   └── styles.css          # All CSS rules for styling and layout
    ├── js/
    │   ├── app.js              # Main application logic, initializes components and animation loop
    │   ├── ripple-engine.js    # Core logic for water ripple and wave simulation
    │   ├── audio-controller.js # Manages all sound generation and playback
    │   └── ui-controller.js    # Handles user input and updates UI elements
    └── assets/
        ├── audio/              # Placeholder for potential future audio files
        └── images/             # Placeholder for potential future image assets
```

## Customization

The "Pressure Drop" app is designed with extensive customization in mind. Here are some common elements you might want to adjust:

*   **Water Colors & Background:** The base water color and moving gradients are defined in `src/css/styles.css` (`.app-container` and `.background-gradient` styles). The `ripple-engine.js` now uses a transparent overlay for ripples, allowing the CSS background to shine through. Adjust the `radial-gradient` in `styles.css` for different background color shifts.
*   **Ripple Physics:** Adjust `this.damping` in `src/js/ripple-engine.js` to fine-tune ripple decay. The `ripple-speed` and `ripple-width` sliders in the UI dynamically adjust the simulation speed and drag ripple spacing.
*   **Ambient Waves:** The `addAmbientWaves` function in `src/js/ripple-engine.js` controls the subtle background wave generation.
*   **Sound Volumes:** Use the individual volume sliders in the UI for master, ambience, droplet, and drag sounds. Default values are set in `src/js/audio-controller.js` within the `this.volumes` object.
*   **Sound Effects:** The synthesized sound parameters (frequencies, gains, envelopes) for droplets and waves can be modified in `src/js/audio-controller.js`.
*   **Droplet Visuals:** The size and appearance of the custom droplet cursor and falling animation can be adjusted in `src/css/styles.css` (`.droplet` class) and `src/js/ui-controller.js` (`currentDropletSize` logic and `animateDropletFall` function).
*   **Embed Size:** The app is designed to fill its parent container. To embed it at a specific size, place the `<div id="pressure-drop-container">` within a parent element (e.g., another `div` or `iframe`) and define the `width` and `height` of that parent element using CSS.

## How to Embed in Another Webpage

"Pressure Drop" is built to be easily embedded into existing websites, such as a personal portfolio. The key is its `app-container` structure and relative sizing.

### Option 1: Using an `<iframe>` (Recommended for Isolation)

This is the simplest and most robust method, as it isolates the app's styles and scripts from your main page.

1.  **Host the App:** Ensure your `pressure-drop` folder is hosted on a web server (e.g., GitHub Pages, Netlify, or your own server) so it has a URL (e.g., `https://your-domain.com/pressure-drop/index.html`).

2.  **Add the `<iframe>` Tag:** In your target webpage, add an `<iframe>` element, pointing its `src` attribute to the hosted `index.html`.

    ```html
    <iframe 
        src="https://your-domain.com/pressure-drop/index.html" 
        width="100%" 
        height="500px" 
        frameborder="0" 
        style="border: none;"
        title="Pressure Drop Water Simulation">
    </iframe>
    ```

    Adjust `width` and `height` as needed. The `pressure-drop-container` inside the iframe will automatically fill the iframe's dimensions.

### Option 2: Direct Embedding (Advanced)

If you want the app to be a seamless part of your page's DOM, you can directly include its HTML, CSS, and JavaScript. This requires more careful management to avoid style or script conflicts.

1.  **Include CSS:** Link `styles.css` in your main page's `<head>` section:
    ```html
    <link rel="stylesheet" href="path/to/pressure-drop/src/css/styles.css">
    ```

2.  **Include HTML:** Copy the `<div id="pressure-drop-container" ...>` block from `index.html` into your desired location in your main page's `<body>`.

3.  **Include JavaScript:** Add the script tags for `ripple-engine.js`, `audio-controller.js`, `ui-controller.js`, and `app.js` at the end of your main page's `<body>`, ensuring they load in the correct order.
    ```html
    <script src="path/to/pressure-drop/src/js/ripple-engine.js"></script>
    <script src="path/to/pressure-drop/src/js/audio-controller.js"></script>
    <script src="path/to/pressure-drop/src/js/ui-controller.js"></script>
    <script src="path/to/pressure-drop/src/js/app.js"></script>
    ```

    **Important Considerations for Direct Embedding:**
    *   **CSS Conflicts:** Be aware that `styles.css` might conflict with your existing website's styles. You may need to adjust selectors or use more specific CSS rules.
    *   **Global Variables:** The app uses `window.app`. Ensure this doesn't conflict with other global variables in your project.
    *   **Container Sizing:** The `app-container` will try to fill its parent. Make sure the parent element has defined dimensions for the app to render correctly.

## Code Quality and Learning

This project prioritizes readability and maintainability. The code is extensively commented to explain the purpose and functionality of each major block, making it beginner-friendly and easy to understand for those learning web development or simulation techniques. Concerns are separated into distinct files (HTML for structure, CSS for styling, JavaScript for interaction and logic) to promote good development practices.

## License

[Optional: Add your desired license here, e.g., MIT, Apache 2.0, etc.]
