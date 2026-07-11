# Airbnb Listing Clone

A pixel-perfect, highly detailed clone of an Airbnb property listing page. This project accurately replicates the user interface, styling, and interactive components of a real Airbnb listing, designed entirely using React and Next.js.

## ✨ Features

- **Pixel-Perfect UI Replication:** Exact match of the provided Airbnb listing design, including typography, spacing, iconography (SVGs), and layout structure.
- **Interactive Photo Tour Modal:**
  - Full-screen scrollable gallery mirroring Airbnb's actual photo tour.
  - Sticky left-hand navigation and side-by-side photo grids.
  - Interactive top navigation highlighting the currently viewed room using an Intersection Observer.
- **Image Lightbox:** 
  - Click on any image in the photo tour or hero section to open a full-screen, navigable lightbox.
  - Includes keyboard controls (`ArrowLeft`, `ArrowRight`, `Escape`) and a dynamic image counter (e.g., `7 / 43`).
- **Sticky Secondary Navbar:** Appears dynamically on scroll once past the hero photo section, complete with smooth active-state highlights based on scroll position (`Photos`, `Amenities`, `Reviews`, `Location`).
- **Dynamic "Show More" Text Expansions:** Expandable text descriptions with fading gradient masks and rotating chevron animations.
- **Toast Notifications:** A custom global toast notification system mimicking Airbnb's "Saved to wishlist" and "Link copied" bottom popups.
- **Fully Responsive Design:** The layout gracefully degrades for smaller laptop and tablet screens.

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Library:** [React](https://reactjs.org/)
- **Styling:** Pure Vanilla CSS using custom BEM-like obfuscated class names to match the exact production source structure.
- **Icons:** Inline SVG paths for absolute precision.

## 🚀 Getting Started

To run this project locally, follow these instructions:

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (version 18 or above recommended) installed on your machine.

### Installation

1. **Extract the project:**
   Extract the provided `.zip` file to your local machine and navigate into the folder:
   ```bash
   cd Airbnb-clone
   ```

2. **Install dependencies:**
   Using npm:
   ```bash
   npm install
   ```
   *Alternatively, if you use yarn, pnpm, or bun, run the equivalent install command.*

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **View the application:**
   Open your browser and navigate to [http://localhost:3000](http://localhost:3000).

## 📁 Repository Structure

- `src/app/` — Contains the main Next.js page structure and the global CSS (`globals.css`) containing all the core design tokens and styling rules.
- `src/components/` — Modularized React components corresponding to sections of the page:
  - `Navbar.tsx` & `ListingHeader.tsx` (Top navigation and hero photos)
  - `ListingContent.tsx` (Description, Amenities, Calendar)
  - `ReservationCard.tsx` (Sticky booking widget)
  - `PhotoTourModal.tsx` (Advanced full-screen scrolling gallery + Lightbox logic)
  - `ReviewsSection.tsx`, `LocationSection.tsx`, `HostSection.tsx`, `NearbyStays.tsx`

---

*Note: This project is a front-end UI clone created for educational and demonstration purposes only. It is built to simulate the static view and interactive frontend features of a specific listing.*
