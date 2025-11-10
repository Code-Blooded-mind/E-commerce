# Your Online Store

A full-stack e-commerce website built with React.js, Node.js, Express.js, and MongoDB. Features user authentication, product browsing, shopping cart management, and a clean, responsive UI inspired by Amazon.

## Features

- **User Authentication**
  - User sign up with comprehensive details (username, email, password, name, address, phone)
  - User login with username and password
  - JWT-based authentication
  - Protected routes

- **Product Management**
  - Browse products by category
  - Search products
  - View detailed product information
  - Product ratings and reviews display

- **Shopping Cart**
  - Add products to cart
  - Update quantities
  - Remove items
  - View cart total
  - Persistent cart (localStorage for guests, database for authenticated users)

- **User Interface**
  - Clean, responsive design
  - Amazon-inspired UI
  - Mobile-friendly
  - Modern and intuitive navigation

## Tech Stack

### Frontend
- React.js 18.2.0
- React Router DOM 6.16.0
- Axios for API calls
- React Icons
- CSS3 for styling

### Backend
- Node.js
- Express.js 4.18.2
- MongoDB with Mongoose 7.5.0
- JWT for authentication
- bcryptjs for password hashing
- CORS enabled

## Project Structure

```
ecommerce-website/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Cart.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   └── cart.js
│   ├── middleware/
│   │   └── auth.js
│   ├── scripts/
│   │   └── seedProducts.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── Header.css
│   │   │   ├── ProductCard.js
│   │   │   └── ProductCard.css
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Home.css
│   │   │   ├── ProductDetails.js
│   │   │   ├── ProductDetails.css
│   │   │   ├── Cart.js
│   │   │   ├── Cart.css
│   │   │   ├── Login.js
│   │   │   ├── Signup.js
│   │   │   └── Auth.css
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   └── CartContext.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_secret_key_here_change_in_production
NODE_ENV=development
```

5. Make sure MongoDB is running on your system (or update MONGODB_URI to your MongoDB Atlas connection string).

6. Seed the database with sample products (optional):
```bash
node scripts/seedProducts.js
```

7. Start the backend server:
```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products (supports query params: category, search, page, limit)
- `GET /api/products/:id` - Get single product
- `GET /api/products/category/categories` - Get all categories

### Cart (Protected)
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:itemId` - Update cart item quantity
- `DELETE /api/cart/:itemId` - Remove item from cart
- `DELETE /api/cart` - Clear cart

## Usage

1. **Sign Up**: Create a new account with your details
2. **Login**: Sign in with your username and password
3. **Browse Products**: Explore products by category or search
4. **View Details**: Click on any product to see detailed information
5. **Add to Cart**: Add products to your shopping cart
6. **Manage Cart**: Update quantities or remove items from cart
7. **Checkout**: Proceed to checkout (UI ready, payment integration can be added)

## Features in Detail

### User Registration
- Username (unique, min 3 characters)
- Email (unique, validated)
- Password (min 6 characters)
- First Name and Last Name
- Phone number (optional)
- Address details (optional): Street, City, State, Zip Code, Country

### Product Features
- Product name, description, and price
- Category classification
- Brand information
- Stock management
- Ratings and reviews count
- Product images
- Feature list

### Cart Features
- Add multiple products
- Update quantities
- Remove items
- Calculate total price
- Persistent storage (database for authenticated users, localStorage for guests)

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `NODE_ENV` - Environment (development/production)

## Future Enhancements

- Payment gateway integration
- Order management system
- Product reviews and ratings (user-submitted)
- User profile management
- Wishlist functionality
- Product filtering and sorting
- Admin panel for product management
- Email notifications
- Order tracking

## License

This project is open source and available under the MIT License.

## Support

For issues and questions, please open an issue in the repository.

---

Happy Shopping! 🛒

