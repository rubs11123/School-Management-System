# 🚀 Deployment Guide

## Prerequisites for Deployment

1. **GitHub Repository**: Push your code to a public GitHub repository
2. **MySQL Database**: Set up a production MySQL database
3. **Environment Variables**: Prepare production environment variables

## Option 1: Vercel (Recommended)

### Step 1: Prepare for Deployment
1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: School Management System"
   git branch -M main
   git remote add origin https://github.com/yourusername/school-management.git
   git push -u origin main
   ```

### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with your GitHub account
3. Click "New Project"
4. Import your GitHub repository
5. Configure environment variables:
   - `DB_HOST`: Your production MySQL host
   - `DB_USER`: Your database username
   - `DB_PASSWORD`: Your database password
   - `DB_NAME`: school_management
   - `NEXTAUTH_URL`: Your production URL
   - `NEXTAUTH_SECRET`: A secure random string

### Step 3: Set up Production Database
1. **Option A**: Use PlanetScale (MySQL-compatible)
   - Create account at [planetscale.com](https://planetscale.com)
   - Create database and get connection string
   
2. **Option B**: Use Railway MySQL
   - Create account at [railway.app](https://railway.app)
   - Add MySQL service
   - Get connection details

3. **Option C**: Use your own MySQL server
   - Ensure it's accessible from the internet
   - Configure firewall rules

### Step 4: Import Database Schema
```sql
-- Connect to your production database and run:
CREATE DATABASE school_management;
USE school_management;

-- Then import the schema from database/schema.sql
```

## Option 2: Railway (Full-Stack)

1. Connect GitHub repository to Railway
2. Add MySQL service to your project
3. Set environment variables
4. Deploy automatically

## Option 3: Netlify (Frontend Only)

⚠️ **Note**: Netlify doesn't support API routes, so this won't work for the full application.

## Environment Variables for Production

```env
# Production Database
DB_HOST=your-production-db-host
DB_USER=your-db-username
DB_PASSWORD=your-db-password
DB_NAME=school_management

# Next.js Production
NEXTAUTH_URL=https://your-app-name.vercel.app
NEXTAUTH_SECRET=your-secure-random-string-here
```

## Post-Deployment Checklist

- [ ] Application loads without errors
- [ ] Add School form works correctly
- [ ] Image upload functionality works
- [ ] Show Schools page displays data
- [ ] Responsive design works on all devices
- [ ] Database connection is successful
- [ ] All validations work properly

## Troubleshooting Deployment Issues

### Common Issues:

1. **Database Connection Error**
   - Verify database credentials
   - Check if database allows external connections
   - Ensure database exists

2. **Environment Variables Not Set**
   - Double-check all required env vars are set
   - Restart deployment after setting env vars

3. **Image Upload Issues**
   - Ensure file upload size limits are appropriate
   - Check if hosting platform supports file uploads

4. **Build Errors**
   - Check for any TypeScript/ESLint errors
   - Ensure all dependencies are in package.json

## Success! 🎉

Your School Management System should now be live and accessible worldwide!

**Live URLs to submit:**
- GitHub Repository: `https://github.com/yourusername/school-management`
- Live Application: `https://your-app-name.vercel.app`

## Features Deployed:
✅ Add School Form with Validation  
✅ Image Upload Functionality  
✅ Show Schools Grid Layout  
✅ Responsive Design  
✅ MySQL Database Integration  
✅ Professional UI/UX  

Your assignment is complete and ready for submission! 🚀
