# Portfolio Frontend - React.js

Professional portfolio frontend built with React.js showcasing Java development expertise.

## Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn

### Setup & Run

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm start
   ```

3. **Access site**
   ```
   http://localhost:3000
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/
│   ├── common/
│   │   ├── Navbar.jsx       # Navigation bar
│   │   └── Footer.jsx       # Footer section
│   └── sections/
│       ├── Hero.jsx         # Hero section
│       ├── About.jsx        # About section
│       ├── Skills.jsx       # Skills showcase
│       ├── Projects.jsx     # Projects gallery
│       └── Experience.jsx   # Experience timeline
├── services/
│   └── api.js              # API integration
├── styles/
│   └── global.css          # Global styles
├── App.jsx
└── index.jsx
```

## Features

### UI/UX
- Responsive design (mobile-first)
- Smooth scroll animations
- Color-coded sections
- Interactive hover effects
- Professional typography

### Sections
1. **Navbar**: Sticky navigation with social links
2. **Hero**: Intro with stats and CTA buttons
3. **About**: Professional summary with highlights
4. **Skills**: Categorized skills with proficiency bars
5. **Projects**: Filtered project cards with tech tags
6. **Experience**: Timeline view of work history
7. **Footer**: Contact info and social links

## Color Scheme

- **Primary**: `#0f3460` (Dark Blue)
- **Secondary**: `#e94560` (Red)
- **Accent**: `#16213e` (Navy)
- **Light**: `#f4f4f4` (Off-white)

## Components

### Common Components
- `Navbar.jsx` - Responsive navigation
- `Footer.jsx` - Footer with contact info

### Section Components
- `Hero.jsx` - Hero with introduction
- `About.jsx` - About with stats
- `Skills.jsx` - Skills with progress bars
- `Projects.jsx` - Projects with filters
- `Experience.jsx` - Experience timeline

## API Integration

```javascript
// Example API call
import { projectAPI } from './services/api';

useEffect(() => {
  projectAPI.getAllProjects()
    .then(res => setProjects(res.data))
    .catch(err => console.error(err));
}, []);
```

## Customization

### Update Content
Edit component files to update:
- Contact information
- Skills and proficiencies
- Projects and descriptions
- Experience details

### Update Styling
- Modify `global.css` for global styles
- Component-specific CSS files for detailed styling
- Update color variables in `:root` section

### Add New Sections
1. Create component in `components/sections/`
2. Create corresponding CSS file
3. Import in `App.jsx`
4. Add to render

## Responsive Design

Breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## Performance

- Code splitting ready
- Lazy loading capable
- Optimized animations
- Minimal re-renders

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## NPM Scripts

- `npm start` - Dev server
- `npm run build` - Production build
- `npm test` - Run tests
- `npm run eject` - Eject from CRA

## Dependencies

- React 18.3.1 - UI library
- React Router - Navigation
- Axios - HTTP client
- React Icons - Icon library
- Framer Motion - Animations

## Best Practices

1. **Component Structure**: Reusable, single-responsibility components
2. **State Management**: Local state with hooks
3. **API Integration**: Centralized API service
4. **Styling**: CSS modules and global CSS
5. **Accessibility**: Semantic HTML, ARIA labels
6. **Performance**: Memoization, proper key usage

## Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop 'build' folder to Netlify
```

### Traditional Hosting
1. Run `npm run build`
2. Upload `build` folder to server
3. Configure server for SPA routing

## Environment Variables

Create `.env` file:
```
REACT_APP_API_URL=http://localhost:8080/api
```

## Troubleshooting

- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Clear browser cache
- Check CORS policy
- Verify backend is running

## Contributing

Feel free to fork and submit pull requests.

## License

MIT License
