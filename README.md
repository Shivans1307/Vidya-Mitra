# VidyaMitra 🎓

> An intelligent career growth platform powered by artificial intelligence, combining resume analysis, mock interviews, personalized learning paths, and career roadmaps.

[![Status](https://img.shields.io/badge/status-active-brightgreen)]()
[![Version](https://img.shields.io/badge/version-1.0.0-blue)]()
[![License](https://img.shields.io/badge/license-MIT-green)]()

## 🚀 Overview

VidyaMitra empowers professionals to accelerate their career growth through AI-powered insights and guided learning. Whether you're a student, entry-level professional, or seasoned expert, VidyaMitra provides personalized recommendations to reach your career goals.

### Key Features

- **🎯 Resume Intelligence** - AI-powered analysis reveals skill gaps, strengths, and actionable improvements
- **💬 Mock Interviews** - Practice with realistic, role-specific interview questions with AI feedback
- **📊 Career Roadmaps** - Personalized 3-6 month development plans with milestone tracking
- **📚 Smart Learning** - Curated resource recommendations based on your career goals
- **📈 Progress Tracking** - Monitor your growth across all dimensions

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern UI framework with hooks and latest features
- **Vite** - Lightning-fast build tool and dev server
- **CSS3** - Advanced styling with CSS variables and grid/flexbox
- **Lucide Icons** - Beautiful, consistent icon library

### Backend
- **FastAPI** - Modern, high-performance Python web framework
- **Uvicorn** - Lightning-fast ASGI application server
- **Pydantic** - Robust data validation and settings management
- **Python 3.8+** - Latest Python runtime

## 📦 Quick Start

### Prerequisites
- Node.js 16+
- Python 3.8+
- Git

### Installation (All Platforms)

**1. Clone or Open Project**
```bash
cd "vidya mitra"
```

**2. Start Backend (Terminal 1)**
```bash
cd backend
# Windows
start.bat

# macOS/Linux
chmod +x start.sh
./start.sh
```
Backend runs at **http://localhost:8001**

**3. Start Frontend (Terminal 2)**
```bash
cd frontend
# Windows
start.bat

# macOS/Linux
chmod +x start.sh
./start.sh
```
Frontend runs at **http://localhost:5173**

**4. Open Application**
Navigate to http://localhost:5173 in your browser

## 📁 Project Structure

```
vidya-mitra/
├── frontend/                    # React application
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── Header.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── AuthPanel.jsx
│   │   │   ├── UI.jsx
│   │   │   └── ...
│   │   ├── api/                # API client
│   │   │   └── client.js
│   │   ├── App.jsx             # Main application
│   │   ├── main.jsx            # Entry point
│   │   └── styles.css          # Global styles
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/                     # FastAPI application
│   ├── app/
│   │   ├── main.py             # FastAPI app setup
│   │   ├── core/               # Configuration
│   │   │   ├── config.py
│   │   │   └── security.py
│   │   ├── routers/            # API endpoints
│   │   │   ├── auth.py
│   │   │   ├── resumes.py
│   │   │   ├── interviews.py
│   │   │   ├── learning.py
│   │   │   └── ...
│   │   ├── services/           # Business logic
│   │   │   ├── ai_engine.py
│   │   │   ├── auth_service.py
│   │   │   └── ...
│   │   ├── models/             # Data schemas
│   │   │   └── schemas.py
│   │   └── db/                 # Data layer
│   │       └── memory.py
│   ├── run.py
│   ├── requirements.txt
│   └── SERVER.md
│
└── README.md (this file)
```

## 🔧 Configuration

See [Backend Documentation](backend/SERVER.md) and [Frontend Documentation](frontend/FRONTEND.md) for detailed configuration options.

## 🤝 Contributing

We welcome contributions! Please ensure:
- Code follows PEP 8 (Python) and Prettier (JavaScript) standards
- All tests pass before submitting
- Documentation is updated accordingly

## 📝 License

This project is licensed under the MIT License - see LICENSE file for details.

## 📞 Support

For issues, questions, or suggestions:
- Open an issue in the repository
- Check existing documentation in `/backend/SERVER.md` and `/frontend/FRONTEND.md`
- Review the [Quick Start Guide](QUICK_START.md)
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
