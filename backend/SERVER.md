# VidyaMitra Backend Server

AI-assisted career growth platform backend API for resume analysis, mock interviews, and career roadmap generation.

## Quick Start

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)

### Installation & Running

#### On Windows
```bash
# 1. Navigate to backend directory
cd backend

# 2. Install dependencies (first time only)
pip install -r requirements.txt

# 3. Start the server
start.bat
```

#### On macOS/Linux
```bash
# 1. Navigate to backend directory
cd backend

# 2. Make the script executable
chmod +x start.sh

# 3. Install dependencies (first time only)
pip3 install -r requirements.txt

# 4. Start the server
./start.sh
```

#### Alternative: Direct Python
```bash
cd backend
python3 run.py
```

## Server Configuration

### Environment Variables
Create a `.env` file in the backend directory using `.env.example` as a template:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```
# Server
ENV=development
SERVER_HOST=0.0.0.0
SERVER_PORT=8001

# Security
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# CORS (allowed frontend origins)
ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

## API Endpoints

### Health Check
- `GET /` - API status
- `GET /health` - Health check endpoint

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Sign in to existing account

### Resume Management
- `POST /api/resumes/upload` - Upload and analyze resume
- `POST /api/resumes/plan` - Generate resume improvement plan
- `GET /api/resumes/dashboard` - Get user dashboard data

### Interviews
- `POST /api/interviews/start` - Start mock interview session
- `POST /api/interviews/{sessionId}/submit` - Submit interview answers

### Recommendations
- `POST /api/recommendations/career-plan` - Generate career roadmap

## API Documentation

When the server is running, access the interactive API documentation:
- **Swagger UI**: http://localhost:8001/docs
- **ReDoc**: http://localhost:8001/redoc

## Development

### Project Structure
```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI app setup
│   ├── core/
│   │   ├── config.py        # Configuration management
│   │   └── security.py      # Authentication & security
│   ├── db/
│   │   └── memory.py        # In-memory data storage
│   ├── models/
│   │   └── schemas.py       # Data models & schemas
│   ├── routers/
│   │   ├── auth.py
│   │   ├── resumes.py
│   │   ├── interviews.py
│   │   ├── recommendations.py
│   │   └── health.py
│   └── services/
│       ├── ai_engine.py     # AI/ML logic
│       ├── auth_service.py
│       └── content_service.py
├── run.py                   # Server startup script
├── start.bat               # Windows startup script
├── start.sh               # Unix/Linux startup script
├── requirements.txt       # Python dependencies
└── .env.example          # Environment template
```

### Installing Development Dependencies
```bash
pip install -r requirements.txt
```

### Making Code Changes
The server runs with auto-reload enabled in development mode. Save your Python files and changes will be reflected immediately.

## Deployment

### Production Setup

1. **Set environment variable**:
   ```bash
   ENV=production
   ```

2. **Use a production ASGI server** (instead of development uvicorn):
   ```bash
   # Using Gunicorn with Uvicorn workers
   pip install gunicorn
   gunicorn -w 4 -k uvicorn.workers.UvicornWorker app.main:app --bind 0.0.0.0:8001
   ```

3. **Database**: Configure a production database (PostgreSQL recommended)

4. **Reverse Proxy**: Use Nginx or Apache reverse proxy

### Docker (Optional)

Create `Dockerfile`:
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["python", "run.py"]
```

Build and run:
```bash
docker build -t vidyamitra-backend .
docker run -p 8001:8001 vidyamitra-backend
```

## Troubleshooting

### Port Already in Use
If port 8001 is already in use:
```bash
ENV=development SERVER_PORT=8002 python run.py
```

### Python Not Found
- **Windows**: Install Python from [python.org](https://www.python.org) and add to PATH
- **macOS**: Use Homebrew: `brew install python3`
- **Linux**: Use package manager: `sudo apt-get install python3`

### Import Errors
Clear Python cache and reinstall:
```bash
find . -type d -name __pycache__ -exec rm -r {} +
pip install --force-reinstall -r requirements.txt
```

## Connecting Frontend

The frontend (running on http://localhost:5173) is automatically configured to connect to this backend.

If you change the backend port, update the frontend's `.env`:
```
VITE_API_BASE_URL=http://localhost:8001
```

## Performance Considerations

- In-memory database: Data is stored in RAM and lost on restart
- Single-threaded by default: Use production setup for concurrency
- No request rate limiting: Add rate limiting middleware in production

## Security Notes

- Change `SECRET_KEY` before deploying to production
- Implement HTTPS in production
- Add database authentication
- Set appropriate CORS origins for production
- Consider adding API key authentication

## Support & Documentation

For more information:
- See main [README.md](../README.md) in project root
- Check API documentation at `/docs` endpoint
- Review source code in `app/` directory
