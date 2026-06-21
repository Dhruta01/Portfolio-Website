# Premium Glassmorphism Personal Portfolio

A recruiter-friendly, fully responsive, and highly interactive personal portfolio website for **Dhruta Santosh Nalawade** (Full Stack Developer & Cloud/DevOps Enthusiast).

Built from scratch using only **semantic HTML5**, **vanilla CSS3**, and **modern JavaScript (ES6+)**.

---

## 📂 Project Structure

```text
Portfolio-Website/
│
├── assets/
│   └── resume.pdf         # Resume PDF document (placeholder included, replace with real CV)
│
├── index.html             # Structure, SEO tags, Open Graph properties, and semantic layout
├── style.css              # Custom styling, dark/light theme properties, and glassmorphic designs
├── script.js              # Custom interactivity (modal, scroll progress, particles, and typing)
└── README.md              # Documentation and file explanations (this file)
```

---

## 📄 File Descriptions

### 1. `index.html`
* **Semantic Hierarchy**: Employs standard HTML5 tags (`<nav>`, `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`) to optimize browser accessibility and crawlability.
* **SEO & Social Tags**: Complete with customized meta titles, canonical references, robots settings, and Open Graph parameters for professional social sharing rendering.
* **SVG Graphics**: Embeds a premium abstract avatar SVG representing code structure, cloud operations, and DevOps configurations.
* **Accessibility (a11y)**: Focuses on ARIA labels (`aria-label`, `aria-hidden`, `aria-live`, `aria-expanded`) and semantic keyboard landmarks.

### 2. `style.css`
* **Theme Custom Properties**: Declares color tokens for Dark and Light modes toggled via `[data-theme="light"]`.
* **Glassmorphism**: Leverages `backdrop-filter: blur()`, semi-transparent borders, and multiple layered box shadows to achieve a highly premium "glass card" look.
* **Animations**: Integrates keyframes for background floating orbs, scroll indicator mouse wheels, conic rotation boundaries on certifications, and scroll-triggered fade entries.
* **Responsiveness**: Utilizes CSS Grid and Flexbox layouts mapped to fluid viewport units (`clamp()`) to look perfect on desktops, tablets, and phones.

### 3. `script.js`
* **Scroll Tracking**: Monitors vertical window scroll coordinates to dynamically fill the top scroll progress indicator bar and toggle visibility of the scroll-to-top button.
* **Details Modals**: Controls the dynamic population and display overlay for the 6 request-based projects. Fetches individual data dynamically upon button triggers.
* **Typing Interface**: Continuously loops through technical role names with configurable typewriter pause rates.
* **Interactive Tilt**: Employs real-time mouse coordinate bounding calculations to tilt cards slightly in 3D perspective during hovering events.
* **Particle canvas**: Renders lightweight floating particles connected by thin lines on a background HTML5 `<canvas>` inside the hero section.

### 4. `assets/`
* Stores download assets. Currently contains a placeholder `resume.pdf` file which should be overwritten with Dhruta's actual resume document.

---

## 🚀 How to Run the Project Locally

Since this is a client-side vanilla web project, it does not require any build stages or server-side runtimes.

1. **Direct Browser Execution**:
   Simply double-click the `index.html` file on your computer to open it in Google Chrome, Microsoft Edge, Mozilla Firefox, or Safari.
2. **Local Dev Server (Recommended)**:
   For local testing of the resume download action and file routing behavior:
   * **VS Code extension**: Install the "Live Server" extension, open the project workspace directory, and click **Go Live** in the status bar.
   * **Node.js (HTTP server)**: Alternatively, run the following in your terminal:
     ```bash
     npx http-server -p 3000
     ```
     Then navigate to `http://localhost:3000` in your web browser.
