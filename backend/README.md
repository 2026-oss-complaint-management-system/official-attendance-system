# Smart Complaint System - Backend

Complete production-ready backend for the Smart Complaint System using Node.js, Express.js, MongoDB, JWT, and Cloudinary.

## Project Structure

```
backend/
├── config/
│   ├── db.js                  # MongoDB connection
│   └── cloudinary.js          # Cloudinary configuration
├── models/
│   ├── User.js                # User schema
│   └── Complaint.js           # Complaint schema
├── controllers/
│   ├── authController.js      # Authentication logic
│   ├── userController.js      # User profile management
│   ├── complaintController.js # Complaint operations
│   └── adminController.js     # Admin operations
├── routes/
│   ├── authRoutes.js          # Auth endpoints
│   ├── userRoutes.js          # User endpoints
│   ├── complaintRoutes.js     # Complaint endpoints
│   └── adminRoutes.js         # Admin endpoints
├── middleware/
│   ├── authMiddleware.js      # JWT authentication
│   ├── roleMiddleware.js      # Role-based access control
│   └── uploadMiddleware.js    # Multer + Cloudinary setup
├── utils/
│   └── generateToken.js       # JWT token generation
├── server.js                  # Main server file
└── .env                       # Environment variables
```

## Environment Variables

Create a `.env` file in the `backend` directory:

```env
PORT=5000

MONGO_URI=mongodb+srv://indreshharshan26_db_user:indresh5522@complaint.fr8wcdg.mongodb.net/?appName=Complaint
JWT_SECRET=smartComplaintSuperSecretKey123!

CLOUDINARY_CLOUD_NAME=Complaint
CLOUDINARY_API_KEY=465266636572493
CLOUDINARY_API_SECRET=eKhLnB1ZThhXl4mGRTNA_JEkDc0

NODE_ENV=development
```

## Installation

```bash
npm install
```

## Running the Server

### Development
```bash
npm run server-dev
```

### Production
```bash
npm start
```

### Frontend Development
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register student
- `POST /api/auth/login` - Login student
- `POST /api/auth/admin/login` - Login admin

### User (Protected)
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile/update` - Update profile

### Complaints (Protected)
- `POST /api/complaints` - Create complaint with images
- `GET /api/complaints/my` - Get user's complaints
- `GET /api/complaints/stats` - Get complaint statistics
- `DELETE /api/complaints/:id` - Delete own complaint

### Admin (Protected + Admin Role)
- `GET /api/admin/complaints` - Get all complaints
- `GET /api/admin/complaints?status=Pending` - Filter by status
- `PATCH /api/admin/complaints/:id/status` - Update complaint status

## Features

✅ JWT Authentication
✅ Role-based Access Control (Student/Admin)
✅ MongoDB with Mongoose ORM
✅ Multiple image uploads with Cloudinary
✅ Complaint CRUD operations
✅ Student profile management
✅ Admin complaint management
✅ CORS enabled for frontend integration
✅ Error handling and validation
✅ Environment variable configuration

## Database Models

### User Model
- name (required)
- email (required, unique)
- password (required, hashed)
- role (student/admin)
- college (Engineering, Arts, Medical, Polytechnic)
- department
- timestamps

### Complaint Model
- title (required)
- description (required)
- college (required)
- department (required)
- category (Academic, Hostel, Lab, Infrastructure, Other)
- priority (Low, Medium, High)
- images (array of Cloudinary URLs)
- status (Pending, In Progress, Resolved, Rejected)
- user (reference to User)
- timestamps

## Authentication Flow

1. User registers with name, email, password, college, department
2. Password is hashed using bcryptjs (10 salt rounds)
3. JWT token is generated with 7-day expiration
4. Token is sent in Authorization header: `Bearer <token>`
5. Routes are protected with authMiddleware
6. Admin routes are protected with roleMiddleware

## Image Upload

- Multiple images (max 5 per complaint)
- Uploaded to Cloudinary folder: `complaint_system`
- File types: jpg, jpeg, png, gif
- Max file size: 5MB
- URLs stored in complaint document

## Error Handling

- Validation errors with appropriate HTTP status codes
- JWT verification errors
- MongoDB connection errors
- Cloudinary upload errors
- Role-based access errors

## Security Features

✅ Password hashing with bcryptjs
✅ JWT token-based authentication
✅ Role-based authorization
✅ CORS protection
✅ Input validation
✅ Error message sanitization

## Tech Stack

- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT
- **Password Hashing**: bcryptjs
- **File Upload**: Multer + Cloudinary
- **CORS**: cors
- **Environment**: dotenv

## Dependencies

- express: ^5.2.1
- mongoose: ^9.2.1
- jsonwebtoken: ^9.0.3
- bcryptjs: ^3.0.3
- multer: ^2.0.2
- cloudinary: ^2.9.0
- multer-storage-cloudinary: ^4.0.0
- cors: ^2.8.6
- dotenv: ^17.3.1

## Notes

- All timestamps in UTC
- JWT expires in 7 days
- Students cannot delete complaints after 24 hours
- Admins can update status to any valid value
- Images are automatically optimized by Cloudinary

---
**Project Status**: ✅ Complete and Production-Ready
**Last Updated**: February 2026
