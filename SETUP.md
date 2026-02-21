# Smart Complaint System - Full Setup Guide

## Project Overview

Complete full-stack complaint management system for educational institutions with:
- React + Vite frontend with Tailwind CSS
- Node.js + Express backend
- MongoDB database
- JWT authentication
- Cloudinary image uploads

## Installation & Setup

### Prerequisites
- Node.js v14+
- npm
- MongoDB Atlas account
- Cloudinary account

### Project Structure
```
complaint-system/
├── frontend files (src/, index.html, vite.config.js, etc.)
├── backend/
│   ├── config/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── server.js
│   ├── .env
│   └── README.md
├── package.json
└── README.md
```

## Installation Steps

### 1. Install Dependencies
```bash
# Install all dependencies (frontend + backend)
npm install
```

### 2. Configure Environment
Create/update `backend/.env` with your credentials:
```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
NODE_ENV=development
```

### 3. Start the Application

#### Terminal 1: Start Backend
```bash
npm run server-dev
```
Backend runs on http://localhost:5000

#### Terminal 2: Start Frontend
```bash
npm run dev
```
Frontend runs on http://localhost:5174

## Demo Credentials

### Student
- Email: student@example.com
- Password: any password

### Admin
- Email: admin@example.com
- Password: any password

## Frontend URLs

- Home: http://localhost:5174/
- Student Login: http://localhost:5174/login
- Admin Login: http://localhost:5174/admin-login
- Dashboard: http://localhost:5174/dashboard (after login)

## Backend API Base URL

http://localhost:5000/api

## Testing the APIs

### 1. Register Student
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "college": "Engineering",
    "department": "CSE"
  }'
```

### 2. Login Student
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### 3. Get User Profile
```bash
curl -X GET http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer <token>"
```

### 4. Create Complaint with Images
```bash
curl -X POST http://localhost:5000/api/complaints \
  -H "Authorization: Bearer <token>" \
  -F "title=Hostel Food Quality" \
  -F "description=Food quality is poor" \
  -F "college=Engineering" \
  -F "department=CSE" \
  -F "category=Hostel" \
  -F "priority=High" \
  -F "images=@image1.jpg" \
  -F "images=@image2.jpg"
```

### 5. Get My Complaints
```bash
curl -X GET http://localhost:5000/api/complaints/my \
  -H "Authorization: Bearer <token>"
```

### 6. Get Complaint Stats
```bash
curl -X GET http://localhost:5000/api/complaints/stats \
  -H "Authorization: Bearer <token>"
```

### 7. Admin: Get All Complaints
```bash
curl -X GET http://localhost:5000/api/admin/complaints \
  -H "Authorization: Bearer <admin_token>"
```

### 8. Admin: Filter Complaints
```bash
curl -X GET "http://localhost:5000/api/admin/complaints?status=Pending&college=Engineering" \
  -H "Authorization: Bearer <admin_token>"
```

### 9. Admin: Update Complaint Status
```bash
curl -X PATCH http://localhost:5000/api/admin/complaints/<complaint_id>/status \
  -H "Authorization: Bearer <admin_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "In Progress"
  }'
```

## Frontend Features

- Student Dashboard with statistics
- Raise Complaint form with image upload (max 5 images)
- View My Complaints
- Delete own complaints
- Update profile
- Admin Dashboard
- Filter complaints by status/college
- Update complaint status
- Responsive design (mobile + desktop)
- Corporate light theme

## Backend Features

- User registration and authentication
- JWT-based authorization
- Role-based access control (Student/Admin)
- Multiple image uploads to Cloudinary
- Complaint CRUD operations
- Student profile management
- Admin complaint management
- Filtering and sorting
- Complete error handling
- MongoDB data persistence

## Technology Stack

### Frontend
- React 18
- Vite (build tool)
- Tailwind CSS 3
- React Router DOM 6
- Functional components with hooks

### Backend
- Node.js
- Express.js 5
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- Multer for file uploads
- Cloudinary for image storage
- CORS enabled

## Troubleshooting

### Backend won't start
1. Check if MongoDB URI is correct
2. Ensure Cloudinary credentials are valid
3. Check if port 5000 is available
4. Install nodemon: `npm install -g nodemon`

### Frontend won't compile
1. Clear node_modules: `rm -rf node_modules && npm install`
2. Clear Vite cache: `rm -rf .vite`
3. Check Tailwind CSS configuration

### Images not uploading
1. Verify Cloudinary credentials
2. Check internet connection
3. Ensure file size is < 5MB
4. Check browser console for errors

### Database connection error
1. Verify MongoDB URI
2. Check network access in MongoDB Atlas
3. Ensure IP address is whitelisted
4. Check firewall settings

## Project Status

✅ Frontend: Complete and fully functional
✅ Backend: Complete and fully functional
✅ Database: Connected and validated
✅ Image uploads: Working via Cloudinary
✅ Authentication: JWT implemented
✅ Authorization: Role-based access control

## Future Enhancements

- Email notifications
- Advanced search and filtering
- PDF export for complaints
- Real-time notifications
- Comments/replies on complaints
- Department assignment
- Complaint tracking timeline
- Performance metrics
- Analytics dashboard

---
**Last Updated**: February 2026
** Status**: Production Ready
