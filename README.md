# Style Lounge Salon & Academy
Luxury salon and beauty academy website built with React, TypeScript, Vite, and Tailwind CSS.

<p align="center">
  <img src="./assets/styleLounge.png" width="100%" />
</p>

## Features

- Responsive modern UI
- Luxury editorial design system
- Salon services showcase
- Academy course section
- WhatsApp appointment booking
- Interactive gallery & transformations
- Mobile-first optimized layout
- Local storage appointment management

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion

---

## 📁 Technical Architecture & Project Structure 

Here is a directory map of the codebase for clear navigation:

```bash
├── index.html                 # Main entry point with SEO meta tags & Local Business Schema
├── metadata.json              # Platform config file (App details and device permissions)
├── package.json               # Development dependency list & scripts
├── tailwind.config.ts         # Visual look configuration & theme variables
├── src/
│   ├── main.tsx               # Primary react mount point
│   ├── App.tsx                # Central Router & View manager (Scroll trackers, path hashsync)
│   ├── index.css              # Global styles, scrollbars, customized cursors, & Tailwind imports
│   ├── types.ts               # Shared TypeScript schemas (Service, Course, Booking, Team member)
│   ├── data.ts                # Central static records for all Services, Courses, Team members, and Lookbooks
│   │
│   └── components/            # Modular Component Suite
│       ├── Navbar.tsx         # Sticky Top Navigation with mobile drawer controls
│       ├── Home.tsx           # Home cover, statistics, USP sections, and short-cuts
│       ├── About.tsx          # Team credentials, brand story, and philosophy
│       ├── Services.tsx       # Live Services table with full search & booking redirects
│       ├── Gallery.tsx        # Immersive Before & After slider widget and filterable lookbook
│       ├── Academy.tsx        # Academy course curricula & team slide deck
│       ├── Contact.tsx        # Inquiry form with validation, operating coordinates, and Google Maps integration
│       ├── BookNow.tsx        # High-performance local scheduler & WhatsApp query generator
│       ├── Privacy.tsx        # Legal document covering data protection laws in India
│       ├── Terms.tsx          # Legal operations guidelines for Chunabhatti Salon
│       └── Footer.tsx         # Unified Brand blocks, instant links, and WhatsApp floating icon
```

---


Follow these directions to edit or run the platform locally on your machine:

### 1. Install Dependencies
Run the command below in the project directory to install packages:
```bash
npm install
```

### 2. Launch Development Server
Starts the local development stack with hot-reloading configurations:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000` to view the application live.

### 3. Build for Production
Compiles optimized production-grade static assets into the `dist/` directory:
```bash
npm run build
```

## Future Improvements

- Firebase integration / mongodb 
- Admin dashboard
- Online payments
- Cloud database
- AI beauty recommendations

## Author

Developed by Ravijatav