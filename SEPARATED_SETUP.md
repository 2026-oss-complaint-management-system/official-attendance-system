# Smart Complaint System - Separated Frontend & Backend

This project is now organized with **independent frontend and backend** that can be run separately.

## Project Structure

```
Complaint/
├── frontend/                 (Independent React + Vite frontend)
│   ├── src/
│   │   ├── components/      (8 components)
│   │   ├── pages/           (8 pages)
│   │   ├── layouts/         (2 layouts)
│   │   ├── services/        (mockApi.js)
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json         (Frontend-only dependencies)
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── index.html
│   └── node_modules/
│
├── backend/                 (Independent Node.js + Express backend)
│   ├── config/
│   │   ├── db.js           (MongoDB connection)
│   │   └── cloudinary.js   (Cloudinary setup)
│   ├── controllers/        (Business logic)
│   ├── models/             (Mongoose schemas)
│   ├── routes/             (API endpoints)
│   ├── middleware/         (Auth, upload, etc)
│   ├── utils/
│   ├── server.js           (Express app entry point)
│   ├── .env                (Environment variables)
│   ├── package.json        (Backend-only dependencies)
│   ├── README.md
│   └── node_modules/
│
├── src/                    (Old root frontend files - can be deleted)
├── public/                 (Static files)
├── package.json            (Root - deprecated, use frontend/ & backend/)
└── README.md
```

## Running Frontend (Independent)

### Terminal 1 - Frontend Development Server

```bash
# Navigate to frontend directory
cd frontend

# Start development server
npm run dev

# Frontend will run on http://localhost:5175/ (or next available port)
```

**Frontend Scripts:**
- `npm run dev` - Start development server with HMR
- `npm run build` - Create production build
- `npm run preview` - Preview production build

## Running Backend (Independent)

### Terminal 2 - Backend Development Server

```bash
# Navigate to backend directory
cd backend

# Start backend server
npm start
# OR with auto-reload (development)
npm run dev

# Backend will run on http://localhost:5000/
```

**Backend Scripts:**
- `npm start` - Start server
- `npm run dev` - Start with nodemon (auto-reload on file changes)
- `npm run server` - Alias for npm start
- `npm run server-dev` - Alias for npm run dev

**Backend API Base URL:** `http://localhost:5000/api`

## Architecture

### Frontend Stack
- **React 18** - UI framework
- **Vite 7** - Build tool and dev server
- **Tailwind CSS 3.4.1** - Styling
- **React Router DOM 6** - Routing with protected routes
- **Mock API** - localStorage-backed data

### Backend Stack
- **Node.js + Express 5** - API server
- **MongoDB Atlas** - Cloud database
- **Mongoose 9** - ODM
- **JWT** - Authentication (7-day tokens)
- **Cloudinary** - Image storage
- **Multer** - File upload handling

## Environment Configuration

### Frontend (.env - Create if needed)
```
# Frontend uses mock API, no backend URL needed for demo
# Update if integrating with real backend API
VITE_API_URL=http://localhost:5000/api
```

### Backend (.env - Already configured)
```
PORT=5000
MONGO_URI=mongodb+srv://indreshharshan26_db_user:indresh5522@complaint.fr8wcdg.mongodb.net/complaint_db
JWT_SECRET=your-secret-key-here
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
NODE_ENV=development
```

## Running Both Projects (Full Stack)

### Development Setup (Two Terminals)

**Terminal 1 - Frontend:**
```bash
cd frontend
npm run dev
# Runs on http://localhost:5175/
```

**Terminal 2 - Backend:**
```bash
cd backend
npm run dev
# Runs on http://localhost:5000/
```

## Demo Credentials

### Student Login
- **Email:** student@example.com
- **Password:** any password
- **URL:** http://localhost:5175/login

### Admin Login
- **Email:** admin@example.com
- **Password:** any password
- **URL:** http://localhost:5175/admin-login

## API Endpoints

The backend provides the following API endpoints:

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Student login
- `POST /api/auth/admin/login` - Admin login

### User Management
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile/update` - Update profile

### Complaints
- `POST /api/complaints` - Create complaint (with images)
- `GET /api/complaints/my` - Get user's complaints
- `GET /api/complaints/stats` - Get statistics
- `DELETE /api/complaints/:id` - Delete complaint

### Admin
- `GET /api/admin/complaints` - Get all complaints (with filters)
- `PATCH /api/admin/complaints/:id/status` - Update complaint status

## Frontend Pages

### Student Pages
- `/` - Home page
- `/login` - Student login
- `/dashboard` - Student dashboard with statistics
- `/raise-complaint` - Create new complaint
- `/my-complaints` - View and delete own complaints
- `/profile` - View profile information

### Admin Pages
- `/admin-login` - Admin login
- `/admin-dashboard` - Manage all complaints and update status

## Key Features Implemented

✅ **Frontend**
- Responsive mobile-first design
- Role-based routing (Student vs Admin)
- Form validation with error messages
- Image upload with preview (max 5 images)
- Real-time complaint status tracking
- Statistics dashboard
- Collapsible sidebar on mobile

✅ **Backend**
- JWT authentication with 7-day tokens
- Role-based authorization
- Complaint CRUD operations
- Image upload to Cloudinary
- MongoDB for persistent storage
- Error handling and validation
- CORS enabled for frontend communication

## Troubleshooting

### Port Already in Use
If port 5173/5174/5175 is taken:
```bash
# Frontend can use different port
cd frontend
npm run dev -- --port 5176
```

### MongoDB Connection Error
- Check backend/.env has correct MONGO_URI
- Ensure IP address is whitelisted in MongoDB Atlas

### Image Upload Issues
- Verify Cloudinary credentials in backend/.env
- Check API key and secret are correct

### Frontend Can't Connect to Backend
- Ensure backend is running on port 5000
- Check VITE_API_URL in frontend setup
- Frontend uses mock API by default (localStorage)

## Next Steps for Production

1. **Backend Integration:**
   - Update frontend API calls to use backend endpoints
   - Remove mockApi.js, use fetch/axios instead

2. **Database:**
   - Configure MongoDB Atlas properly
   - Add database migrations if needed

3. **Image Handling:**
   - Test Cloudinary upload with various file sizes
   - Implement image compression

4. **Deployment:**
   - Build frontend: `cd frontend && npm run build`
   - Deploy frontend to Vercel/Netlify
   - Deploy backend to Heroku/Railway/DigitalOcean

5. **Security:**
   - Switch to real JWT secrets
   - Enable HTTPS
   - Set proper CORS origins
   - Implement rate limiting

## File Structure Details

### Frontend Independent Files
- `frontend/package.json` - Only React/Vite dependencies
- `frontend/vite.config.js` - Vite configuration
- `frontend/tailwind.config.js` - Tailwind setup
- `frontend/postcss.config.js` - PostCSS configuration
- `frontend/index.html` - HTML template
- `frontend/node_modules/` - Installed packages

### Backend Independent Files
- `backend/package.json` - Only Node/Express dependencies
- `backend/server.js` - Express app setup
- `backend/.env` - Environment variables
- `backend/node_modules/` - Installed packages

## Statistics Displayed

### Student Dashboard
- Total Complaints
- Pending Complaints
- In Progress Complaints
- Resolved Complaints

### Admin Dashboard
- Same statistics across all complaints
- Filter by status and college
- Update complaint status inline

## File Upload Specifications

- **Max Files:** 5 images per complaint
- **Max Size:** 5MB per image
- **Supported Formats:** JPG, JPEG, PNG, GIF
- **Storage:** Cloudinary (complaint_system folder)

## Status Workflow

- **Pending** (Yellow) - New complaint
- **In Progress** (Blue) - Being addressed
- **Resolved** (Green) - Issue fixed
- **Rejected** (Red) - Cannot be resolved

## Support

For issues or questions:
1. Check that both frontend and backend are running
2. Verify environment variables in backend/.env
3. Check browser console for frontend errors
4. Check backend terminal for server errors
5. Ensure ports 5175 and 5000 are available

---

**Status:** ✅ Fully Separated and Independent
**Frontend:** Independent React + Vite app
**Backend:** Independent Node.js + Express app
**Database:** MongoDB Atlas (shared)
**Ready for:** Development and Deployment
