<div align="center">

# 🌐 Tanishq Mehta — Portfolio

A modern, Instagram-inspired personal portfolio website built with vanilla **HTML**, **CSS**, and **JavaScript**.

[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

**[🔗 Live Demo](https://tanishqmehta.vercel.app/)**

</div>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🎨 **Dark Theme UI** | Deep blue/indigo color scheme with clean typography using DM Sans & DM Serif Display |
| 📂 **Tab Navigation** | Switch between Projects, About, and Photo sections using a sticky tab bar |
| 🧭 **Sidebar Navigation** | Fixed sidebar with icon-based quick links to all sections |
| 💼 **Projects Section** | Showcases live projects with tech-stack tags and external links |
| 📜 **Certificates Section** | Displays earned certifications with downloadable PDF links |
| 🛠️ **Skills Section** | Categorized skill pills (Technical, Backend & Data, Tools) |
| 📬 **Contact Section** | Direct links to LinkedIn, GitHub, Gmail, and Instagram |
| 📸 **Photo Gallery** | Grid-based photo gallery with hover effects |
| 📄 **Resume Download** | One-click resume download from the sidebar |
| 📱 **Fully Responsive** | Adapts to mobile screens (≤ 640px) with compact sidebar and stacked layouts |
| 🎞️ **Smooth Animations** | Fade-up section transitions and hover micro-interactions |

---

## 📁 Project Structure

```
Portfolio/
├── Certificates/               # PDF certificate files
│   ├── Coursera_Core_Java.pdf
│   ├── CyberYuva.pdf
│   ├── DAA.pdf
│   ├── DSA Certificate .pdf
│   ├── Fundamentals of UI UX Design.pdf
│   └── Programming in Python.pdf
├── Photos/                     # Gallery images
│   ├── GDG.jpg
│   ├── GT3.png
│   ├── Img1.jpg
│   ├── Img2.jpeg
│   └── Img3.jpeg
├── index.html                  # Main HTML – layout, sections, content
├── port.css                    # All styles – layout, components, responsive
├── port.js                     # Tab switching, sidebar nav, scroll logic
├── Profile.JPG                 # Profile avatar image
├── TM.ico                      # Favicon
├── resume.pdf                  # Downloadable resume
└── README.md                   # This file
```

---

## 🖥️ Sections Overview

### 🔹 Profile Header
Displays the avatar, username, tagline, bio-lines listing tech stack, and external links (Instagram, portfolio, GitHub). Includes **Explore** and **Message** action buttons.

### 🔹 Projects
Lists real-world projects as interactive cards with descriptions and tech-stack tags:
- **GT Edits Portfolio Website** — Deployed on Vercel with Firebase Realtime Database
- **Desi Safar — Travel Explorer** — PHP & MySQL powered travel platform
- **Paav Esports** — Gaming community site with Google Sheet API integration

### 🔹 Photo Gallery
A 3-column grid of images with hover zoom and overlay effects.

### 🔹 About
A short personal bio highlighting skills, tools, and areas of interest.

### 🔹 Certificates
Clickable cards linking to PDF certificates for courses in Java, DSA, Python, UI/UX, Algorithms, and Cyber Awareness.

### 🔹 Skills
Grouped skill pills across three categories:
- **Technical** — HTML, CSS, JavaScript
- **Backend & Data** — PHP, Java, Python, MySQL, Firebase
- **Tools** — VS Code, Git, GitHub, Vercel, Figma

### 🔹 Contact
Card-based links to LinkedIn, GitHub, Gmail, and Instagram.

---

## 🚀 Getting Started

### Prerequisites
No build tools or dependencies required — this is a **pure HTML/CSS/JS** project.

### Run Locally
1. **Clone the repository**
   ```bash
   git clone https://github.com/gt228-tan/Portfolio.git
   cd Portfolio
   ```
2. **Open in browser**
   - Simply open `index.html` in any modern browser, **or**
   - Use a local server (e.g. VS Code Live Server extension) for the best experience.

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--bg` | `#020049` | Page background |
| `--sidebar` | `#2d2960` | Sidebar background |
| `--card` | `#cee9ff` | Light card backgrounds |
| `--text` | `#ffffff` | Primary text |
| `--muted` | `#7a776f` | Secondary text / labels |
| `--accent` | `#ffffff` | Accent / borders / active states |
| `--link` | `#c8e6fd` | Hyperlink color |
| `--tag-bg` | `#e2ded8` | Tech-stack tag backgrounds |

**Fonts:** [DM Serif Display](https://fonts.google.com/specimen/DM+Serif+Display) (headings) · [DM Sans](https://fonts.google.com/specimen/DM+Sans) (body)

---

## 📱 Responsive Breakpoints

| Breakpoint | Changes |
|------------|---------|
| `≤ 640px` | Sidebar shrinks to 72px, profile header stacks vertically, contact grid becomes single-column, action buttons stack, section padding reduced |

---

## 🛠️ Tech Stack

- **HTML5** — Semantic markup and structure
- **CSS3** — Custom properties, Flexbox, Grid, animations, responsive media queries
- **JavaScript (Vanilla)** — Tab switching, sidebar navigation, smooth scrolling

---

## 📄 License

This project is open source and available for personal use and learning.

---

<div align="center">

Made with ❤️ by **Tanishq Mehta**

</div>
