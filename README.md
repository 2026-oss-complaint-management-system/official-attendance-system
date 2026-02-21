# Smart Complaint System

A complete, fully functional frontend application for managing complaints in educational institutions. Built with React, Vite, Tailwind CSS, and React Router DOM.

## Features

### Student Features
- **Dashboard**: View statistics and recent complaints
- **Raise Complaint**: Submit new complaints with image uploads (up to 5 images)
- **My Complaints**: View all your complaints with delete option
- **Profile**: View personal information and college details

### Admin Features
- **Admin Dashboard**: Centralized complaint management system
- **View All Complaints**: Browse all complaints from all students
- **Filter Complaints**: Filter by status, college, and priority
- **Update Status**: Change complaint status (Pending, In Progress, Resolved, Rejected)
- **Statistics**: View real-time complaint statistics

## Project Structure

```
smart-complaint-system/
├── index.html                 # Main HTML file
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── postcss.config.js         # PostCSS configuration
├── package.json              # Project dependencies
│
├── src/
│   ├── main.jsx              # Application entry point
│   ├── App.jsx               # Main routing component
│   ├── index.css             # Global styles with Tailwind
│   │
│   ├── components/           # Reusable components
│   │   ├── Navbar.jsx        # Navigation bar
│   │   ├── Sidebar.jsx       # Sidebar menu (collapsible on mobile)
│   │   ├── Footer.jsx        # Footer component
│   │   ├── StatCard.jsx      # Statistics display card
│   │   ├── StatusBadge.jsx   # Status indicator badge
│   │   ├── ComplaintForm.jsx # Form for creating complaints
│   │   ├── ComplaintTable.jsx # Table display for complaints
│   │   └── ProfileCard.jsx   # User profile card
│   │
│   ├── pages/                # Page components
│   │   ├── Home.jsx          # Landing page
│   │   ├── Login.jsx         # Student login page
│   │   ├── AdminLogin.jsx    # Admin login page
│   │   ├── Dashboard.jsx     # Student dashboard
│   │   ├── RaiseComplaint.jsx # Complaint submission page
│   │   ├── MyComplaints.jsx  # Student's complaints list
│   │   ├── Profile.jsx       # Student profile page
│   │   └── AdminDashboard.jsx # Admin dashboard
│   │
│   ├── layouts/              # Layout components
│   │   ├── UserLayout.jsx    # Student layout wrapper
│   │   └── AdminLayout.jsx   # Admin layout wrapper
│   │
│   └── services/             # API and services
│       └── mockApi.js        # Mock API with CRUD operations

└── public/                   # Static assets
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation Steps

1. **Navigate to project directory**
   ```bash
   cd smart-complaint-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## Usage

### Running the Application

The application will be available at `http://localhost:5173/`

### Demo Credentials

**Student Login:**
- Email: `student@example.com`
- Password: `any password`

**Admin Login:**
- Email: `admin@example.com`
- Password: `any password`

### Student Workflow

1. **Login**: Navigate to the login page and enter student credentials
2. **View Dashboard**: See complaint statistics and recent complaints
3. **Raise Complaint**: Click "Raise Complaint" to submit a new complaint with:
   - Title and detailed description
   - College and department selection
   - Category and priority level
   - Up to 5 image attachments
4. **Track Complaints**: View all your complaints in "My Complaints" with status tracking
5. **Delete Complaint**: Delete any of your complaints anytime
6. **View Profile**: Check your profile information

### Admin Workflow

1. **Login**: Navigate to the admin login page and enter admin credentials
2. **View All Complaints**: See all complaints from all students
3. **Filter Complaints**: 
   - Filter by status (Pending, In Progress, Resolved, Rejected)
   - Filter by college
   - Combine multiple filters
4. **Update Status**: Change complaint status using the dropdown in the table
5. **View Statistics**: Monitor real-time complaint statistics

## Technical Stack

- **Frontend Framework**: React 18 (Functional Components)
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 3
- **Routing**: React Router DOM 6
- **State Management**: React Hooks (useState, useEffect)
- **Data Storage**: Mock API with localStorage-backed operations

## Design Features

### Responsive Design
- **Mobile-First**: Optimized for mobile, tablet, and desktop
- **Collapsible Sidebar**: Sidebar collapses on mobile devices
- **Responsive Tables**: Tables scroll horizontally on small screens
- **Flexible Grid Layouts**: Components adapt to screen sizes

### Corporate Light Theme
- **Color Scheme**: 
  - Primary: `#1E3A8A` (professional blue)
  - Background: `#F8FAFC` (light gray-blue)
  - Cards: White with subtle shadows
- **No Dark Mode**: Clean, professional light theme throughout
- **Smooth Animations**: Subtle transitions and hover effects

### Components Used

#### StatusBadge
Displays complaint status with dynamic colors:
- Pending: Yellow
- In Progress: Blue
- Resolved: Green
- Rejected: Red

#### StatCard
Shows statistics with icons and color-coded backgrounds

#### ComplaintForm
Comprehensive form with:
- Input validation
- Image upload with preview
- Maximum 5 image limit
- Dynamic field options

#### ComplaintTable
Displays complaints with:
- Horizontal scrolling on mobile
- Inline status updates for admins
- Delete option for students
- Responsive design

## API/Services

### Mock API Functions (mockApi.js)

**Complaint Management:**
- `getAllComplaints()` - Get all complaints
- `getComplaintById(id)` - Get specific complaint
- `getStudentComplaints(email)` - Get complaints by student
- `createComplaint(data)` - Submit new complaint
- `updateComplaintStatus(id, status)` - Update complaint status
- `deleteComplaint(id)` - Delete complaint
- `filterComplaints(filters)` - Filter complaints

**Statistics:**
- `getStatistics()` - Get complaint statistics

**Authentication:**
- `loginStudent(email, password)` - Student login
- `loginAdmin(email, password)` - Admin login

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Features

- **Lazy Loading**: Pages load on demand
- **Optimized Images**: Image previews handled efficiently
- **Minimal Bundle**: Production build ~150KB gzipped
- **Fast HMR**: Hot Module Replacement for development

## Accessibility

- Semantic HTML structure
- Proper form labels and ARIA attributes
- Keyboard navigation support
- High contrast colors for legibility
- Responsive design for all devices

## Error Handling

- Input validation on forms
- Error messages displayed to users
- Graceful error recovery
- Console logging for debugging

## Future Enhancements

- Real API integration
- User authentication with JWT
- Email notifications
- Real image file uploads to server
- Advanced filtering and search
- Complaint assignment to departments
- Comment/reply system
- Export complaints to PDF/Excel

## Notes

- This is a frontend-only prototype using mock data
- All data is stored in browser's state (lost on refresh)
- Image uploads are stored as base64 in memory
- For production, integrate with a real backend API

## License

This project is open source and available under the MIT License.

---

**Created**: February 2026
**Version**: 1.0.0
