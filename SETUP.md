# School Management System - Setup Instructions

## Quick Start Guide

### 1. Database Setup

1. **Install MySQL** (if not already installed)
   - Download from [MySQL Official Website](https://dev.mysql.com/downloads/)
   - Or use XAMPP/WAMP for local development

2. **Create Database**
   ```sql
   CREATE DATABASE school_management;
   ```

3. **Import Schema**
   ```bash
   mysql -u root -p school_management < database/schema.sql
   ```

### 2. Environment Configuration

Create a `.env.local` file in the root directory:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=school_management

# Next.js Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run Development Server

```bash
npm run dev
```

Visit: http://localhost:3000

## Features Completed ✅

- [x] Next.js project setup with App Router
- [x] MySQL database integration
- [x] React Hook Form implementation
- [x] File upload functionality for school images
- [x] Form validation (email, phone, required fields)
- [x] Responsive design with Tailwind CSS
- [x] Add School page (`/addSchool`)
- [x] Show Schools page (`/showSchools`)
- [x] Home page with navigation
- [x] API routes for CRUD operations
- [x] Image storage in `public/schoolImages`
- [x] Error handling and loading states
- [x] Professional UI/UX design

## Database Schema

The `schools` table contains:
- `id` (AUTO_INCREMENT PRIMARY KEY)
- `name` (TEXT, required)
- `address` (TEXT, required)  
- `city` (TEXT, required)
- `state` (TEXT, required)
- `contact` (VARCHAR(15), required)
- `email_id` (VARCHAR(255), required)
- `image` (TEXT, optional)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

## Deployment Ready

The project is ready for deployment on:
- **Vercel** (recommended for Next.js)
- **Netlify** (frontend only)
- **Railway** (with database)
- **Heroku** (traditional hosting)

Remember to:
1. Set up environment variables on your hosting platform
2. Configure your production MySQL database
3. Update the database connection settings

## Testing the Application

1. **Add a School**:
   - Navigate to `/addSchool`
   - Fill in all required fields
   - Upload an image (optional)
   - Submit the form

2. **View Schools**:
   - Navigate to `/showSchools`
   - See the grid layout of schools
   - Test responsive behavior

3. **Validation Testing**:
   - Try submitting the form with invalid email
   - Try submitting with incomplete fields
   - Test phone number validation (10 digits required)

Your School Management System is ready! 🎉
