# Owais Raza - Personal Portfolio

A dark, high-fashion editorial portfolio website built with React, Vite, and Tailwind CSS. Showcasing sales expertise combined with technical capabilities.

## Features

- **Modern Stack**: React 18 + Vite + Tailwind CSS
- **Smooth Navigation**: React Router for multi-page routing
- **Animations**: Framer Motion for subtle, performant transitions
- **Responsive Design**: Mobile-first approach with proper breakpoints
- **Dark Editorial Aesthetic**: Minimalist design inspired by high-fashion editorials
  - Near-black background (#0a0a0a)
  - Off-white type (#f2f2f2) with muted gray accents
  - Minimal grid layouts with thin dividers
  - Bracket-style navigation labels
  - Bold condensed sans-serif headlines

## Pages

- **Home**: Hero section with stacked headlines, marquee, and CTAs
- **About**: Work experience and internship timeline
- **Work**: Clickable table of all roles with detailed view
- **Mastery**: Skills and tools grouped by category
- **Footer**: Consistent across all pages with contact info

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── Header.jsx      # Navigation header
│   └── Footer.jsx      # Footer with contact info
├── pages/
│   ├── Home.jsx        # Hero/home page
│   ├── About.jsx       # Experience timeline
│   ├── Work.jsx        # Work table/list
│   ├── WorkDetail.jsx  # Work detail view
│   └── Mastery.jsx     # Skills & tools
├── data.js             # Shared work data
├── App.jsx             # Main router
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## Customization

### Adding New Work Entries

Edit `src/data.js` and add to the `workData` array:

```javascript
{
  id: 6,
  title: 'Your Role',
  company: 'Company Name',
  dates: 'Month Year – Month Year',
  type: 'experience', // or 'internship'
  description: ['Point 1', 'Point 2', 'Point 3']
}
```

### Adding New Skills

Edit `src/data.js` and add to the `masteryTools` array:

```javascript
{
  category: 'Category Name',
  tools: ['Tool 1', 'Tool 2', 'Tool 3']
}
```

### Updating Colors

Edit `tailwind.config.js` to modify the color scheme:

```javascript
colors: {
  'dark-bg': '#0a0a0a',
  'off-white': '#f2f2f2',
  'muted-gray': '#888888',
}
```

## Design System

- **Typography**: System UI, Inter, Archivo (fallback to sans-serif)
- **Spacing**: Tailwind's default 4px grid
- **Colors**: 
  - Background: #0a0a0a
  - Primary Text: #f2f2f2
  - Secondary Text: #888888
  - Accents: Thin gray dividers (#222222)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Vite provides ultra-fast HMR during development
- Production build is optimized with code splitting
- Lazy loading for route components
- Framer Motion animations are GPU-accelerated

## Contact

- Email: muhammad.owaisrazaa@gmail.com
- Phone: +92 336 480 7568
- LinkedIn: [Profile](https://linkedin.com)

---

© 2026 OWAIS RAZA. ALL RIGHTS RESERVED.
