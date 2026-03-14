# VidyaMitra Frontend

Modern React-based UI for the VidyaMitra AI-assisted career growth platform.

## Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation & Running

#### On Windows
```bash
# 1. Navigate to frontend directory
cd frontend

# 2. Start the dev server (installs dependencies automatically)
start.bat
```

#### On macOS/Linux
```bash
# 1. Navigate to frontend directory
cd frontend

# 2. Make the script executable
chmod +x start.sh

# 3. Start the dev server
./start.sh
```

#### Manual Setup
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be available at **http://localhost:5173**

## Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── main.jsx           # React entry point
│   ├── App.jsx            # Main application component
│   ├── styles.css         # Global styling
│   └── api/
│       └── client.js      # API client configuration
├── index.html             # HTML template
├── vite.config.js        # Vite configuration
├── package.json          # NPM dependencies
├── start.bat             # Windows startup script
└── start.sh              # Unix/Linux startup script
```

## Features

### Dashboard
- Real-time resume analysis and scoring
- Mock interview practice with feedback
- Career roadmap generation
- Learning recommendations
- Progress tracking

### Resume Analysis
- Skills extraction
- Gap analysis
- Resume planning with milestones
- Improvement suggestions

### Interview Practice
- AI-generated interview questions
- Answer submission and evaluation
- Detailed feedback on tone, confidence, and accuracy
- Focus-area customization

### Career Planning
- Customized roadmaps by role and timeline
- Priority skill identification
- Phased action plans
- Resource recommendations

## Configuration

### API Connection
The frontend connects to the backend at `http://localhost:8001` by default.

To change the API endpoint, create a `.env.local` file:
```
VITE_API_BASE_URL=http://your-backend-url:8001
```

### Styling
Global styles are defined in `styles.css` with CSS variables:
- Colors: `--primary`, `--accent`, `--bg`, etc.
- Typography: `--text`, `--muted`
- Spacing and sizing scales

Customize these variables in `:root {}` selector.

## Development

### Code Style
- React hooks with functional components
- Modern ES6+ JavaScript
- Semantic HTML5
- CSS Grid and Flexbox layouts

### Adding New Components

Create reusable components in `src/`:
```jsx
function MyComponent({ prop1, prop2 }) {
  return <div>{/* component content */}</div>;
}
```

Import and use in App.jsx:
```jsx
import MyComponent from "./MyComponent";

// In App component
<MyComponent prop1="value" />
```

### State Management
Uses React's built-in hooks:
- `useState` - Component state
- `useEffect` - Side effects
- `useCallback` - Memoized callbacks (for optimization)

For complex state, consider adding:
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
