# VidyaMitra 🎓

An AI-assisted career growth platform combining resume intelligence, mock interviews, and execution planning in one modern workflow.

## Overview

VidyaMitra helps professionals advance their careers through:
- **Resume Analysis**: Skills extraction, gap detection, and improvement planning
- **Mock Interviews**: AI-generated question practice with personalized feedback
- **Career Roadmaps**: Customized 3-6 month plans with priority skills and milestones
- **Learning Recommendations**: Role-aware resource suggestions

## Technology Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **CSS3** - Modern styling with variables and grid/flexbox
- **JavaScript ES6+** - Modern JavaScript

### Backend
- **FastAPI** - Python async web framework
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation
- **Python 3.8+** - Programming language

## Quick Start (All Platforms)

### Step 1: Clone/Open Project
```bash
cd "vidya mitra"
```

### Step 2: Start Backend (Terminal 1)
Navigate to backend folder and run the startup script:

**Windows:**
```bash
cd backend
start.bat
```

**macOS/Linux:**
```bash
cd backend
chmod +x start.sh
./start.sh
```

The backend will start at **http://localhost:8001**

### Step 3: Start Frontend (Terminal 2)
Navigate to frontend folder and run the startup script:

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

The frontend will start at **http://localhost:5173**

### Step 4: Open in Browser
Open http://localhost:5173 in your web browser

## Project Structure

```
vidya-mitra/
├── backend/
│   ├── app/                 # Backend application
│   │   ├── main.py         # FastAPI app setup
│   │   ├── core/           # Configuration & security
│   │   ├── routers/        # API endpoints
│   │   ├── services/       # Business logic
│   │   ├── models/         # Data schemas
│   │   └── db/             # Data layer
│   ├── run.py              # Server startup
│   ├── start.bat           # Windows launcher
│   ├── start.sh            # Unix/Linux launcher
│   ├── requirements.txt    # Python dependencies
│   ├── .env.example        # Configuration template
│   └── SERVER.md           # Backend documentation
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx         # Main component
│   │   ├── main.jsx        # Entry point
│   │   ├── styles.css      # Global styling
│   │   └── api/
│   │       └── client.js   # API client
│   ├── index.html          # HTML template
│   ├── vite.config.js      # Build configuration
│   ├── start.bat           # Windows launcher
│   ├── start.sh            # Unix/Linux launcher
│   ├── package.json        # NPM dependencies
│   └── FRONTEND.md         # Frontend documentation
│
└── README.md               # This file
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Sign in

### Resume
- `POST /api/resumes/upload` - Upload resume
- `POST /api/resumes/plan` - Generate improvement plan
- `GET /api/resumes/dashboard` - Get dashboard data

### Interviews
- `POST /api/interviews/start` - Start session
- `POST /api/interviews/{sessionId}/submit` - Submit answers

### Recommendations
- `POST /api/recommendations/career-plan` - Generate roadmap

See full API docs at http://localhost:8001/docs

## Configuration

### Backend Configuration
Create `backend/.env` from `backend/.env.example`:
```env
ENV=development
SERVER_PORT=8001
SECRET_KEY=your-secret-key
ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

### Frontend Configuration
Create `frontend/.env.local`:
```env
VITE_API_BASE_URL=http://localhost:8001
```

## Development

### Prerequisites
- **Python 3.8+** - Backend runtime
- **Node.js 16+** - Frontend runtime
- **npm** - Package manager

### Installing Dependencies

Backend:
```bash
cd backend
pip install -r requirements.txt
```

Frontend:
```bash
cd frontend
npm install
```

### Development Workflow

1. **Backend changes**: Restart `python run.py` (or auto-reload in dev mode)
2. **Frontend changes**: Save files for hot module replacement
3. **API testing**: Use Swagger UI at http://localhost:8001/docs
4. **Browser DevTools**: Debug frontend in Developer Tools

### Common Tasks

```bash
# Backend: Run tests (when implemented)
python -m pytest

# Frontend: Build for production
npm run build

# Frontend: Preview production build
npm run preview

# Backend: Install new package
pip install package-name
# then update requirements.txt
pip freeze > requirements.txt

# Frontend: Install new package
npm install package-name
```

## Detailed Documentation

- **[Backend Documentation](./backend/SERVER.md)** - Server setup, deployment, API reference
- **[Frontend Documentation](./frontend/FRONTEND.md)** - Component structure, styling, build process

## Troubleshooting

### Backend Issues
- **Port in use**: Change `SERVER_PORT` in `.env`
- **Import errors**: Reinstall with `pip install --force-reinstall -r requirements.txt`
- **No module found**: Ensure Python path includes backend directory

### Frontend Issues
- **Dependencies missing**: Run `npm install`
- **Port 5173 in use**: Run `npm run dev -- --port 3000`
- **API not connecting**: Verify backend is running and check browser console

### Both
- **CORS errors**: Check `ALLOWED_ORIGINS` in backend `.env`
- **Changes not appearing**: Clear browser cache (Ctrl+Shift+Delete)

See detailed guides in [backend](./backend/SERVER.md#troubleshooting) and [frontend](./frontend/FRONTEND.md#troubleshooting) documentation.

## Deployment

### Production Backend
See [Backend Deployment Guide](./backend/SERVER.md#deployment)

### Production Frontend
See [Frontend Deployment Guide](./frontend/FRONTEND.md#build--deployment)

## Performance

### Optimization Tips
- Backend: Use production ASGI server (Gunicorn)
- Frontend: Build with `npm run build`
- Database: Switch to PostgreSQL for production
- Caching: Implement Redis caching layer

### Monitoring
- Backend: Enable logging in `.env` (`LOG_LEVEL=info`)
- Frontend: Use Lighthouse Chrome DevTool
- Overall: Set up error tracking (Sentry, etc.)

## Security Checklist

- [ ] Change `SECRET_KEY` in backend `.env`
- [ ] Use HTTPS in production
- [ ] Set proper CORS origins
- [ ] Implement rate limiting
- [ ] Add database authentication
- [ ] Use environment variables for secrets
- [ ] Enable CSRF protection
- [ ] Validate all user inputs

## Contributing

When adding features:
1. Follow existing code style
2. Update relevant documentation
3. Test on multiple platforms
4. Ensure backward compatibility
5. Update this README if needed

## Architecture Decisions

- **Monorepo Structure**: Frontend and backend in single repository for easier development
- **In-Memory Database**: Quick iteration during development (use PostgreSQL for production)
- **FastAPI**: Modern, fast, with built-in API documentation
- **React Hooks**: Functional components only, simpler state management
- **CSS-first Styling**: No frameworks, maximum control and minimal bundle

## Future Enhancements

- [ ] Real database (PostgreSQL)
- [ ] User authentication improvements
- [ ] File upload improvements
- [ ] Advanced analytics
- [ ] Mobile app
- [ ] Real-time notifications
- [ ] Video interview support
- [ ] Integration with job boards

## Support & Issues

For problems or questions:
1. Check [Troubleshooting section](#troubleshooting)
2. Review detailed documentation (Backend/Frontend)
3. Check browser console for errors
4. Ensure all prerequisites are installed

## License

See LICENSE file (if available).

---

**Ready to get started?** Follow the [Quick Start](#quick-start-all-platforms) guide above!
