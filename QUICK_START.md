# VidyaMitra - Quick Start Guide

Get up and running with VidyaMitra in just a few minutes.

## ⚡ 2-Minute Setup

### Step 1: Open Two Terminals/Command Prompts

### Step 2: Start Backend (Terminal 1)
```bash
cd backend
python run.py
```
✅ Backend running on http://localhost:8001

### Step 3: Start Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```
✅ Frontend running on http://localhost:5173

### Step 4: Open Your Application
Navigate to http://localhost:5173 in your web browser

---

## 📊 System Status

| Service | URL | Status |
|---------|-----|--------|
| 🎨 Frontend | http://localhost:5173 | Interactive UI |
| 🔌 Backend API | http://localhost:8001 | REST API |
| 📖 API Documentation | http://localhost:8001/docs | Swagger UI |

## 🔐 Create Your First Account

When signing up, provide:
- **Name** — Your full name (2+ characters)
- **Email** — Unique email address (one account per email)
- **Password** — Strong password (8+ characters)
- **Career Goal** — Your target role (e.g., "Data Scientist", "Product Manager")
- **Experience Level** — Your professional level

## 🚀 First Steps After Signup

1. **Upload Your Resume** → Get AI-powered analysis
2. **Practice Interview Questions** → Prepare with mock interviews
3. **Build Career Roadmap** → Create a personalized growth plan
4. **Review Recommendations** → Access learning resources

## 🔧 Troubleshooting

### ❌ "Port Already in Use"

**To use a different port:**

Backend (change to port 8002):
```bash
cd backend
# Edit .env file and set: SERVER_PORT=8002
python run.py
```

Frontend (change to port 3000):
```bash
cd frontend
npm run dev -- --port 3000
```

### ❌ "Command Not Found: npm"
Install Node.js from https://nodejs.org/ and restart your terminal.

### ❌ "Command Not Found: python"
Install Python 3.8+ from https://www.python.org/ and restart your terminal.

### ❌ "Module not found" (Backend)
```bash
cd backend
pip install -r requirements.txt
```

### ❌ "Connection Refused"
Verify:
- ✅ Both terminals show "running" messages
- ✅ Backend is running on port 8001
- ✅ Frontend is running on port 5173
- ✅ Open browser console (F12) to check for errors

---

## 📚 Need More Help?

- **[Backend Documentation](./backend/SERVER.md)** — Detailed setup guide
- **[Frontend Documentation](./frontend/FRONTEND.md)** — Frontend configuration
- **[Main README](./README.md)** — Project overview
- **[Main README](./README.md)** - Complete project documentation

## 🚀 Next Steps

1. **Explore the UI** - Try uploading a resume, starting a mock interview
2. **Review API** - Visit http://localhost:8001/docs for interactive API explorer
3. **Check the code** - See how frontend calls backend APIs
4. **Make changes** - Edit code and see live updates
5. **Deploy** - See deployment guides in detailed documentation

## 🆘 Quick Reference

| Task | Command |
|------|---------|
| Start backend | `cd backend && python run.py` |
| Start frontend | `cd frontend && npm run dev` |
| Install dependencies | `pip install -r requirements.txt` (backend) or `npm install` (frontend) |
| Build for production | `npm run build` (frontend) |
| View API docs | http://localhost:8001/docs |

## ✅ Checklist Before Deploying

- [ ] Both frontend and backend running locally
- [ ] Can sign up/login successfully
- [ ] Can upload a resume
- [ ] Can start an interview
- [ ] All features working as expected
- [ ] No console errors in browser (F12)
- [ ] Changed SECRET_KEY in backend `.env` for production

---

**Everything working?** You're ready to start using VidyaMitra! 🎉
