# VidyaMitra - Getting Started Guide

Fast setup for running VidyaMitra locally on your machine.

## ⚡ 2-Minute Setup

### Windows Users

**Terminal 1 - Start Backend:**
```
cd backend
python run.py
```

**Terminal 2 - Start Frontend:**
```
cd frontend
npm run dev
```

**Then:** Open http://localhost:5173 in your browser

---

### macOS/Linux Users

**Terminal 1 - Start Backend:**
```bash
cd backend
python run.py
```

**Terminal 2 - Start Frontend:**
```bash
cd frontend
npm run dev
```

**Then:** Open http://localhost:5173 in your browser

---

## 🎯 What's Running

| What | URL | Port |
|------|-----|------|
| Frontend (Your App) | http://localhost:5173 | 5173 |
| Backend (API) | http://localhost:8001 | 8001 |
| API Docs | http://localhost:8001/docs | 8001 |

## 📋 Creating Your First Account

When you sign up in the app:
- **Name:** Enter any name (2+ characters)
- **Email:** Use a unique email (you can only register once per email)
- **Password:** Use 8+ characters
- **Career Goal:** Your target role/goal (3+ characters)
- **Experience Level:** Select from the dropdown

## 🛠️ Troubleshooting

### "Port already in use"
If port 8001 or 5173 is already in use:

**Backend (change port):**
```bash
# Windows - edit backend\.env
# Set: SERVER_PORT=8002
python run.py
```

**Frontend (change port):**
```bash
npm run dev -- --port 3000
```

### "Command not found" (start.sh)
```bash
chmod +x start.sh   # Make it executable
./start.sh          # Try again
```

### "npm: command not found"
- Install Node.js from https://nodejs.org/
- Restart your terminal

### "python: command not found"
- Install Python from https://www.python.org/
- Restart your terminal

### Still not connecting?
1. Both servers running? ✅
2. Check browser console (F12) for errors
3. Backend running on http://localhost:8001?
4. Frontend connecting to right API?

## 📚 Full Documentation

- **[Backend Setup](./backend/SERVER.md)** - Detailed backend guide
- **[Frontend Setup](./frontend/FRONTEND.md)** - Detailed frontend guide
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
