# VidyaMitra Frontend Documentation

Modern, professional React application for career growth and AI-powered insights.

## 📋 Prerequisites

- **Node.js** 16+ ([Download](https://nodejs.org/))
- **npm** or **yarn** (comes with Node.js)

## 🚀 Installation & Setup

### Automated Setup (Recommended)

**Windows:**
```bash
cd frontend
start.bat
```

**macOS/Linux:**
```bash
cd frontend
chmod +x start.sh
./start.sh
```

### Manual Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Server runs at **http://localhost:5173**

## 🏗️ Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Header.jsx       # Navigation header
│   │   ├── Dashboard.jsx    # Main dashboard
│   │   ├── AuthPanel.jsx    # Login/signup
│   │   ├── UI.jsx           # UI utilities
│   │   └── ...
│   ├── api/
│   │   └── client.js        # API communication
│   ├── App.jsx              # Root component
│   ├── main.jsx             # React entry point
│   └── styles.css           # Global styles (1800+ lines)
│
├── index.html               # HTML template with SEO
├── vite.config.js          # Build configuration
├── package.json            # Dependencies & scripts
├── start.bat               # Windows launcher
├── start.sh                # Unix launcher
└── FRONTEND.md             # This file
```

## ✨ Key Features

### 🎯 Dashboard
- **Metrics Overview** — Resume score, interview progress, active recommendations
- **Action Cards** — Quick access to all AI tools
- **Results Display** — View analysis, feedback, and recommendations
- **Progress Tracking** — Monitor your growth journey

### 📄 Resume Analysis
- AI-powered skill extraction and scoring
- Gap analysis and improvement suggestions
- Resume plan generation with priority milestones
- Actionable recommendations

### 💬 Mock Interviews
- AI-generated role-specific questions
- Customizable focus areas (e.g., "system design", "behavioral")
- Detailed feedback on responses
- Confidence and quality assessments

### 🗺️ Career Planning
- Personalized roadmaps based on target role and timeline
- Priority skill identification
- Phased action plans
- Curated learning resources

## ⚙️ Configuration

### API Connection

By default, connects to backend at `http://localhost:8001`.

To change the API endpoint, edit `src/api/client.js`:
```javascript
const API_BASE_URL = 'http://your-backend-url:8001';
```

Or set environment variable:
```bash
# Create .env.local file
VITE_API_BASE_URL=http://your-backend-url:8001
```

### Styling System

Global styles use CSS variables in `:root {}`:

**Colors:**
```css
--primary: #5b21b6          /* Main brand color */
--primary-light: #7c3aed   /* Light variant */
--secondary: #06b6d4       /* Accent color */
--success: #10b981         /* Success states */
--error: #ef4444           /* Error states */
```

**Spacing (4px base):**
```css
--spacing-xs: 4px
--spacing-sm: 8px
--spacing-md: 16px
--spacing-lg: 24px
--spacing-xl: 32px
--spacing-2xl: 48px
```

**Border Radius:**
```css
--radius-sm: 6px
--radius-md: 8px
--radius-lg: 12px
--radius-xl: 16px
```

Customize in `src/styles.css` for theme changes.

## 🛠️ Development

### Component Architecture

Functional components using React hooks:

```jsx
import { useState } from 'react';

export function MyComponent({ title }) {
  const [state, setState] = useState(null);

  useEffect(() => {
    // Side effects here
  }, []);

  return <div>{/* JSX */}</div>;
}
```

### Available Hooks

- **`useState`** — Manage component state
- **`useEffect`** — Handle side effects
- **`useCallback`** — Memoize functions for optimization
- **`localStorage`** — Persist user session

### Reusable Components

Located in `src/components/`:

- **`Button`** — Themed button with variants (primary, secondary, danger)
- **`Card`** — Content container with icon and subtitle
- **`FormGroup`** — Form field with label and validation
- **`MetricCard`** — Stats display with icon
- **`EmptyState`** — Placeholder for empty data
- **`TabsContainer`** — Tab navigation
- **`ProgressBar`** — Progress visualization

Usage:
```jsx
import { Card, Button, FormGroup } from './components/UI';

<Card title="My Card" subtitle="subtitle" icon={SomeIcon}>
  <FormGroup label="Name">
    <input type="text" required />
  </FormGroup>
  <Button variant="primary" onClick={handleClick}>
    Click me
  </Button>
</Card>
```

## 📦 Build & Deployment

### Development Build
```bash
npm run dev
```

### Production Build
```bash
# Create optimized production bundle
npm run build

# Preview production bundle locally
npm run preview
```

Production build is optimized for:
- Minimal bundle size
- Tree-shaking unused code
- Code splitting for faster initial load
- Asset minification and compression

## 🐛 Debugging

### Browser DevTools
1. Press **F12** to open DevTools
2. Check **Console** tab for errors
3. Use **Network** tab to inspect API calls
4. Use **Elements** tab to inspect DOM

### Common Issues

**"Cannot POST /login"**
- Ensure backend is running on http://localhost:8001
- Check network tab for actual URL being called

**"Styles not loading"**
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server with `npm run dev`

**"API calls timeout"**
- Backend may be slow or unresponsive
- Check backend terminal for errors
- Verify network connectivity

## 📚 Resources

- **[React Documentation](https://react.dev/)** — Official React guide
- **[Vite Documentation](https://vitejs.dev/)** — Build tool docs
- **[MDN Web Docs](https://developer.mozilla.org/)** — Web standard reference
- **[Backend API Docs](../backend/SERVER.md)** — API specification

## 👥 Contributing

When adding features:
1. Create components in `src/components/`
2. Use existing UI building blocks
3. Follow the established styling patterns
4. Test on multiple screen sizes (mobile, tablet, desktop)
5. Add comments for complex logic

---

**Last Updated:** March 2026  
**React Version:** 18+  
**Node Version:** 16+
- Context API
- Redux or Zustand
- TanStack Query (for server state)

### API Integration
All API calls go through `api/client.js`:

```javascript
// Add new endpoint
myNewEndpoint: (params, token) => 
  request("/api/path", 
    { method: "POST", body: JSON.stringify(params) }, 
    token
  )
```

Usage in components:
```javascript
const data = await api.myNewEndpoint(params, token);
```

## Testing

Currently no test framework is configured. To add tests:

```bash
# Install testing libraries
npm install -D vitest @testing-library/react @testing-library/dom

# Create test files with .test.jsx extension
# Run tests
npm run test
```

## Performance Optimization

Current optimizations:
- Vite for fast HMR (hot module replacement)
- CSS Grid for efficient layouts
- Minimal re-renders with proper state management

Further improvements:
- Code splitting and lazy loading
- Image optimization
- CSS-in-JS for smaller bundle
- Request memoization

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

The design is fully responsive for:
- Desktop (1200px+)
- Tablet (720px - 1200px)
- Mobile (< 720px)

## Troubleshooting

### Dependencies Not Installing
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and lock file
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Port 5173 Already in Use
```bash
# Use a different port
npm run dev -- --port 3000
```

### API Connection Issues
1. Ensure backend is running on http://localhost:8001
2. Check browser console for CORS errors
3. Verify `VITE_API_BASE_URL` environment variable
4. Backend CORS settings in `core/config.py`

### Styling Issues
1. Clear browser cache (Ctrl+Shift+Delete)
2. Restart dev server
3. Check CSS variable definitions in `styles.css`
4. Inspect elements in browser DevTools

## Build & Deployment

### Development Build
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

Creates optimized build in `dist/` directory.

### Deployment Platforms

#### Vercel
```bash
npx vercel
```

#### Netlify
```bash
# Install netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

#### Traditional Hosting
1. Run `npm run build`
2. Upload `dist/` folder to web server
3. Configure server to serve `index.html` for all routes
4. Update `VITE_API_BASE_URL` for production API

#### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

## Environment Variables

### Development
```
VITE_API_BASE_URL=http://localhost:8001
```

### Production
```
VITE_API_BASE_URL=https://api.vidyamitra.com
```

## Contributing

When making changes:
1. Follow existing code style
2. Test on multiple screen sizes
3. Ensure WCAG 2.1 AA accessibility
4. Update documentation
5. Test API integration thoroughly

## Performance Metrics

Target Core Web Vitals:
- LCP (Largest Contentful Paint): < 2.5s
- FID (First Input Delay): < 100ms
- CLS (Cumulative Layout Shift): < 0.1

Monitor with Lighthouse (DevTools) or PageSpeed Insights.

## Support

For issues or questions:
- Check [troubleshooting section](#troubleshooting)
- Review [backend documentation](../backend/SERVER.md)
- Check main [README.md](../README.md)

## License

See LICENSE file in project root.
