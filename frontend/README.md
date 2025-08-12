# WorkBuddy - Promotional Website

A modern promotional website for WorkBuddy, the AI-powered productivity and wellness companion.

## Features

- 🎯 **Modern Landing Page** - Professional promotional design inspired by top SaaS websites
- 🎨 **Interactive Tour** - Step-by-step feature showcase with navigation
- 💰 **Pricing Section** - Clear pricing tiers with feature comparison
- 📱 **Responsive Design** - Optimized for all devices
- ⚡ **Fast & Lightweight** - No backend dependencies, pure frontend

## Pages

- **Landing Page** (`/`) - Main promotional page with hero, features, pricing, and download sections
- **Getting Started** (`/getting-started`) - Interactive tour showcasing WorkBuddy features

## Tech Stack

- **React 18** with TypeScript
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Vite** for build tooling
- **Framer Motion** for animations

## Getting Started

### Prerequisites

- Node.js 16+
- npm 8+

### Installation

1. Clone the repository
2. Navigate to the frontend directory:
   ```bash
   cd web-app/frontend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # Reusable components (currently none)
├── pages/              # Page components
│   ├── LandingPage.tsx # Main promotional page
│   └── GettingStartedPage.tsx # Feature tour page
├── App.tsx             # Main app component with routing
├── main.tsx           # App entry point
└── index.css          # Global styles
```

## Customization

### Styling
- Modify Tailwind configuration in `tailwind.config.js`
- Update global styles in `src/index.css`
- Component-specific styles are inline with Tailwind classes

### Content
- Update pricing in `LandingPage.tsx`
- Modify features in `GettingStartedPage.tsx`
- Change branding and copy throughout the components

### Routing
- Add new pages in `src/pages/`
- Update routes in `App.tsx`

## Deployment

This is a static React application that can be deployed to any static hosting service:

- **Vercel**: Connect your GitHub repository
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Use GitHub Actions
- **AWS S3**: Upload built files to S3 bucket

## License

MIT License - see LICENSE file for details 