# LiveMedConnect | Interactive Pitch Suite 2026

Welcome to the premium interactive pitch suite for **LiveMedConnect**. This project transforms your static 11-slide PDF deck into a high-end, multi-format digital experience.

## ✨ Features

- **Interactive Presentation (`/`)**: A scrolling, dynamic landing page with glassmorphism, depth animations (Framer Motion), and responsive design.
- **Pitch Mode (`/pitch`)**: A dedicated "slide-by-slide" presenter view with keyboard controls (Arrow Keys/Space) and progress tracking.
- **PDF Export Mode (`/pdf`)**: A clean, high-resolution vertical layout optimized for the browser's "Print to PDF" functionality.
- **Global Navigation**: A floating premium navbar to switch between modes instantly.
- **Premium Design**: Built with a custom "Emerald Tech" design system, Outfit & Inter typography, and Framer Motion micro-interactions.

## 🚀 Getting Started

1.  **Navigate to the project folder**:
    ```bash
    cd livemed-pitch-suite
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Run the development server**:
    ```bash
    npm run dev
    ```
4.  **Open in your browser**: [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

- `src/app/page.tsx`: The main interactive landing experience.
- `src/app/pitch/page.tsx`: The click-to-advance presentation mode.
- `src/app/pdf/page.tsx`: Static, print-ready view.
- `src/app/globals.css`: Custom design tokens and premium utility classes.
- `src/components/Navbar.tsx`: Floating global navigation.

## 🛠 Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Vanilla CSS with Design Tokens
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Typography**: Google Fonts (Outfit & Inter)

---
*Created with ❤️ for LiveMedConnect*
