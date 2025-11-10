# Setup Instructions

## Quick Start Guide

Follow these steps to get your e-commerce website up and running:

## Step 1: Install MongoDB

### Option A: Local MongoDB Installation
1. Download and install MongoDB from https://www.mongodb.com/try/download/community
2. Start MongoDB service on your system
3. MongoDB will run on `mongodb://localhost:27017` by default

### Option B: MongoDB Atlas (Cloud)
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Get your connection string
4. Update the MONGODB_URI in backend/.env file

## Step 2: Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create .env file:**
   Create a file named `.env` in the `backend` directory with the following content:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/ecommerce
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   NODE_ENV=development
   ```
   
   **Important:** Change the JWT_SECRET to a random string for security.

4. **Seed the database with sample products (optional but recommended):**
   ```bash
   npm run seed
   ```
   This will add 12 sample products to your database.

5. **Start the backend server:**
   ```bash
   # Development mode (with auto-reload)
   npm run dev
   
   # Production mode
   npm start
   ```

   The backend server will run on `http://localhost:5000`

## Step 3: Frontend Setup

1. **Open a new terminal and navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

   The frontend will automatically open in your browser at `http://localhost:3000`

## Step 4: Verify Installation

1. **Backend:** Check if the server is running by visiting `http://localhost:5000/api/health`
   - You should see: `{"message":"Server is running"}`

2. **Frontend:** The React app should open automatically in your browser

3. **Database:** Verify products were seeded by checking the home page for products

## Testing the Application

### 1. Create an Account
- Click "Sign In" in the header
- Click "Sign up here" to create a new account
- Fill in the registration form:
  - Username (min 3 characters)
  - Email
  - Password (min 6 characters)
  - First Name, Last Name
  - Optional: Phone and Address

### 2. Browse Products
- View products on the home page
- Use category filters to filter products
- Use the search bar to search for products
- Click on any product to view details

### 3. Add to Cart
- Click "Add to Cart" on any product
- View your cart by clicking the "Cart" link in the header
- Update quantities or remove items

### 4. Test Authentication
- Logout and login again
- Your cart will persist if you're logged in

## Troubleshooting

### Backend Issues

**MongoDB Connection Error:**
- Make sure MongoDB is running
- Check your MONGODB_URI in the .env file
- Verify MongoDB is accessible on the specified port

**Port Already in Use:**
- Change the PORT in backend/.env file
- Or stop the process using port 5000

**Dependencies Installation Failed:**
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again
- Make sure you have Node.js version 14 or higher

### Frontend Issues

**Port 3000 Already in Use:**
- React will ask to use a different port (usually 3001)
- Or change the port in package.json scripts

**API Calls Failing:**
- Make sure the backend server is running
- Check the proxy setting in frontend/package.json
- Verify CORS is enabled in the backend

**Products Not Showing:**
- Make sure you've run the seed script: `npm run seed` in the backend directory
- Check MongoDB connection
- Verify products exist in the database

## Environment Variables Reference

### Backend (.env)
- `PORT` - Backend server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens (change in production!)
- `NODE_ENV` - Environment mode (development/production)

## Next Steps

1. **Customize Products:** Add your own products to the database
2. **Styling:** Modify CSS files to match your brand
3. **Features:** Add payment integration, order management, etc.
4. **Deployment:** Deploy to services like Heroku, Vercel, or AWS

## Support

If you encounter any issues:
1. Check the console for error messages
2. Verify all dependencies are installed
3. Ensure MongoDB is running
4. Check that both frontend and backend servers are running

Happy coding! 🚀

