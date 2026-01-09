# ABC Website

The homepage of the Algorand Builder's Community (ABC).

## Tech Stack

- **React** + **Vite** - Fast development and build tooling
- **TypeScript** - Type safety
- **Tailwind CSS v3** - Utility-first styling
- **Framer Motion** - Smooth animations
- **React Router** - Client-side routing
- **IBM Plex Mono** - Typography

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
  app/
    App.tsx              # Main app component with routing
    routes/              # Page components
      Home.tsx
      Feedback.tsx
      Links.tsx
      Join.tsx
      Projects.tsx
  components/
    layout/              # Layout components (Nav, Footer, Container)
    ui/                  # Reusable UI components
  data/                  # Mock data (projects, links)
  styles/                # Global styles
  utils/                 # Utility functions
```

## Features

- ✅ Responsive design (mobile-first)
- ✅ Smooth page transitions
- ✅ Form validation and localStorage storage
- ✅ Project filtering and search
- ✅ Curated resource links
- ✅ Modern, minimal design with ABC branding

## Pages

- `/` - Home page with hero, about, and featured projects
- `/feedback` - Submit ideas and feedback
- `/links` - Curated resources and links
- `/join` - How to join and contribute
- `/projects` - All projects with filtering

## Notes

- Feedback form submissions are stored in `localStorage` for MVP
- All data is currently mock data (easy to replace with API later)
- Designed to be easily extensible for backend integration
