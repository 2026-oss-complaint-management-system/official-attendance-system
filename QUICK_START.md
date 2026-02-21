# ⚡ Quick Start - Separated Frontend & Backend

## 🚀 Run Everything - 3 Easy Steps

### Step 1: Open Terminal 1 - Start Frontend
```bash
# Terminal 1
cd frontend
npm run dev
```
✅ Frontend runs on: **http://localhost:5175/**

### Step 2: Open Terminal 2 - Start Backend  
```bash
# Terminal 2
cd backend
npm run dev
```
✅ Backend runs on: **http://localhost:5000/**

### Step 3: Access the App
- **Home:** http://localhost:5175/
- **Demo Student Login:** student@example.com (any password)
- **Demo Admin Login:** admin@example.com (any password)

---

## 📁 Project Structure After Separation

```
Complaint/
├── frontend/              ← Run this for React app (Port 5175)
│   ├── package.json       (Frontend deps only)
│   ├── src/
│   │   ├── components/    (8 components)
│   │   ├── pages/         (8 pages)
│   │   ├── layouts/       (2 layouts)
│   │   └── services/      (mockApi.js)
│   └── node_modules/
│
├── backend/               ← Run this for API (Port 5000)
│   ├── package.json       (Backend deps only)
│   ├── server.js
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── node_modules/
│
└── SEPARATED_SETUP.md     (Full documentation)
```

---

## ✅ Verification Checklist

A

- [ ] Frontend running on http://localhost:5175
  - [ ] Home page loads
  - [ ] Can click Student Login
  - [ ] Can click Admin Login
  
- [ ] Backend running on http://localhost:5000
  - [ ] No errors in terminal
  - [ ] MongoDB connected message shows
  
- [ ] Can login with demo credentials
  - [ ] Student email: student@example.com
  - [ ] Admin email: admin@example.com
  - [ ] Any password works (mock auth)

---

## 🎯 Frontend URLs

| Route | Access | Purpose |
|-------|--------|---------|
| `/` | Public | Home page & login links |
| `/login` | Public | Student login |
| `/admin-login` | Public | Admin login |
| `/dashboard` | Student | View complaints stats |
| `/raise-complaint` | Student | Create new complaint |
| `/my-complaints` | Student | Manage own complaints |
| `/profile` | Student | View student profile |
| `/admin-dashboard` | Admin | Manage all complaints |

---

## 🔧 npm Commands

### Frontend Commands
```bash
cd frontend

# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run preview      # Preview production build
```

### Backend Commands
```bash
cd backend

# Development
npm run dev          # Start with auto-reload (nodemon)
npm start            # Start server

# Production
npm run server       # Same as npm start
npm run server-dev   # Same as npm run dev
```

---

## 📊 Features Ready to Use

### Student Features
✅ Login with email
✅ View complaint statistics  
✅ Raise new complaint with up to 5 images
✅ View own complaints
✅ Delete own complaints
✅ View profile information

### Admin Features
✅ Login with email
✅ View all complaints
✅ Filter by status or college
✅ Update complaint status (inline dropdown)
✅ View overall statistics

---

## 🛠️ Ports Used

| Service | Port | URL |
|---------|------|-----|
| Frontend | 5175 | http://localhost:5175/ |
| Backend | 5000 | http://localhost:5000/ |
| MongoDB | N/A | Atlas (Cloud) |

---

## 💾 Mock vs Real API

**Current Setup (Frontend):**
- Uses **Mock API** (localStorage)
- No backend connection needed
- Data resets on refresh
- Perfect for testing UI

**Backend Ready:**
- Full Node.js/Express API
- MongoDB integration complete
- JWT authentication implemented
- Cloudinary image upload configured
- Can be integrated when needed

---

## 🔐 Demo Credentials

### Student
```
Email:    student@example.com
Password: any password
```

### Admin
```
Email:    admin@example.com
Password: any password
```

---

## ❌ Common Issues & Solutions

### Frontend not loading?
```bash
cd frontend
npm install
npm run dev
```

### Port already in use?
```bash
# Use different port
cd frontend
npm run dev -- --port 5176
```

### Backend not starting?
```bash
cd backend
# Check .env file exists
cat .env
# Try starting again
npm start
```

### nodemon not found?
```bash
cd backend
npm install -D nodemon
npm run dev
```

---

## 📝 Next Steps

1. **Test both applications:**
   - Start frontend and backend
   - Login with demo credentials
   - Create a complaint
   - Check admin dashboard

2. **Explore the code:**
   - `frontend/src/components/` - React components
   - `frontend/src/pages/` - Page components
   - `backend/controllers/` - API logic
   - `backend/models/` - Database schemas

3. **Customize:**
   - Modify styles in `frontend/src/index.css`
   - Update colors in `frontend/tailwind.config.js`
   - Change API endpoints in backend
   - Modify complaint form fields

---

## 📚 Documentation

- **Full documentation:** See `SEPARATED_SETUP.md`
- **Backend README:** See `backend/README.md`
- **Frontend README:** See `README.md`

---

## ✨ What's New

✅ **Frontend** is now fully independent with own package.json
✅ **Backend** is now fully independent with own package.json  
✅ Both can run in separate terminals
✅ Clean separation of concerns
✅ Ready for independent deployment

---

**Happy Coding! 🎉**
