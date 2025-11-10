# Technical Architecture

## Overview

Your Online Store is a full-stack e-commerce application built with modern web technologies. The architecture follows a client-server model with a RESTful API backend and a single-page application (SPA) frontend.

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Layer                          │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              React.js Frontend Application            │  │
│  │  - React Router for Navigation                        │  │
│  │  - Context API for State Management                   │  │
│  │  - Axios for API Communication                        │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTP/REST API
                            │
┌─────────────────────────────────────────────────────────────┐
│                      Application Layer                       │
│  ┌───────────────────────────────────────────────────────┐  │
│  │            Node.js + Express.js Backend               │  │
│  │  - RESTful API Endpoints                              │  │
│  │  - JWT Authentication                                 │  │
│  │  - Request Validation                                 │  │
│  │  - Error Handling                                     │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ Mongoose ODM
                            │
┌─────────────────────────────────────────────────────────────┐
│                       Data Layer                             │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                  MongoDB Database                      │  │
│  │  - User Collection                                    │  │
│  │  - Product Collection                                 │  │
│  │  - Cart Collection                                    │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Technology Stack

### Frontend

- **React.js 18.2.0**: UI library for building user interfaces
- **React Router DOM 6.16.0**: Client-side routing and navigation
- **React Context API**: State management for authentication and cart
- **Axios 1.5.0**: HTTP client for API requests
- **React Icons 4.11.0**: Icon library
- **CSS3**: Styling with responsive design

### Backend

- **Node.js**: JavaScript runtime environment
- **Express.js 4.18.2**: Web application framework
- **Mongoose 7.5.0**: MongoDB object modeling tool
- **JSON Web Token (JWT) 9.0.2**: Authentication token management
- **bcryptjs 2.4.3**: Password hashing
- **CORS 2.8.5**: Cross-origin resource sharing
- **dotenv 16.3.1**: Environment variable management

### Database

- **MongoDB**: NoSQL document database
- **Mongoose ODM**: Object Data Modeling for MongoDB

## Frontend Architecture

### Component Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.js       # Navigation header with search, cart, auth
│   └── ProductCard.js  # Product display card
├── pages/              # Page components
│   ├── Home.js         # Product listing page
│   ├── ProductDetails.js  # Single product view
│   ├── Cart.js         # Shopping cart page
│   ├── Login.js        # User login page
│   └── Signup.js       # User registration page
├── context/            # React Context providers
│   ├── AuthContext.js  # Authentication state management
│   └── CartContext.js  # Shopping cart state management
├── App.js              # Main application component
└── index.js            # Application entry point
```

### State Management

#### Authentication Context (AuthContext)
- Manages user authentication state
- Handles login, signup, and logout operations
- Stores JWT token in localStorage
- Provides authentication status to components

#### Cart Context (CartContext)
- Manages shopping cart state
- Handles cart operations (add, update, remove, clear)
- Syncs with backend API for authenticated users
- Uses localStorage for guest users
- Calculates cart totals

### Routing

- `/` - Home page (product listing)
- `/product/:id` - Product details page
- `/cart` - Shopping cart page
- `/login` - User login page
- `/signup` - User registration page

### Data Flow

1. User interacts with UI component
2. Component calls context function (AuthContext/CartContext)
3. Context makes API request via Axios
4. Backend processes request and returns response
5. Context updates state with response data
6. Components re-render with updated state

## Backend Architecture

### Directory Structure

```
backend/
├── config/             # Configuration files
│   └── db.js          # MongoDB connection configuration
├── models/             # Database models
│   ├── User.js        # User model schema
│   ├── Product.js     # Product model schema
│   └── Cart.js        # Cart model schema
├── routes/             # API route handlers
│   ├── auth.js        # Authentication routes
│   ├── products.js    # Product routes
│   └── cart.js        # Cart routes
├── middleware/         # Custom middleware
│   └── auth.js        # JWT authentication middleware
├── scripts/            # Utility scripts
│   └── seedProducts.js # Database seeding script
└── server.js           # Application entry point
```

### API Architecture

#### RESTful Endpoints

**Authentication Routes** (`/api/auth`)
- `POST /register` - User registration
- `POST /login` - User login

**Product Routes** (`/api/products`)
- `GET /` - Get all products (with filtering and pagination)
- `GET /:id` - Get single product
- `GET /category/categories` - Get all categories

**Cart Routes** (`/api/cart`) - Protected
- `GET /` - Get user's cart
- `POST /` - Add item to cart
- `PUT /:itemId` - Update cart item quantity
- `DELETE /:itemId` - Remove item from cart
- `DELETE /` - Clear cart

### Authentication Flow

1. User submits login/signup credentials
2. Backend validates credentials
3. If valid, backend generates JWT token
4. Token is sent to frontend
5. Frontend stores token in localStorage
6. Token is included in Authorization header for protected routes
7. Middleware validates token on each protected request
8. Request proceeds if token is valid

### Request Processing Flow

1. Client sends HTTP request to Express server
2. Express middleware processes request (CORS, JSON parsing)
3. Route handler receives request
4. Authentication middleware validates token (if protected route)
5. Route handler processes business logic
6. Database operations via Mongoose
7. Response sent back to client
8. Error handling middleware catches any errors

## Database Schema

### User Model

```javascript
{
  username: String (unique, required, min: 3, max: 30),
  email: String (unique, required, validated),
  password: String (required, min: 6, hashed),
  firstName: String (required),
  lastName: String (required),
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  phone: String,
  createdAt: Date
}
```

### Product Model

```javascript
{
  name: String (required),
  description: String (required),
  price: Number (required, min: 0),
  category: String (required),
  image: String (default placeholder),
  images: [String],
  brand: String,
  stock: Number (required, min: 0),
  rating: Number (default: 0, min: 0, max: 5),
  numReviews: Number (default: 0),
  features: [String],
  createdAt: Date
}
```

### Cart Model

```javascript
{
  user: ObjectId (ref: User, required, unique),
  items: [{
    product: ObjectId (ref: Product, required),
    quantity: Number (required, min: 1),
    price: Number (required)
  }],
  totalPrice: Number (calculated),
  updatedAt: Date
}
```

## Security Architecture

### Authentication Security

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Tokens**: Secure token-based authentication
- **Token Expiration**: 30-day token validity
- **Protected Routes**: Middleware validation for sensitive endpoints

### Data Security

- **Input Validation**: Mongoose schema validation
- **SQL Injection Prevention**: Mongoose ODM protection
- **XSS Prevention**: React's built-in XSS protection
- **CORS Configuration**: Controlled cross-origin access
- **Environment Variables**: Sensitive data in .env files

### API Security

- **Authorization Headers**: Bearer token authentication
- **Error Handling**: Generic error messages to prevent information leakage
- **Rate Limiting**: Can be added for production
- **HTTPS**: Recommended for production deployment

## State Management

### Client-Side State

1. **Authentication State** (AuthContext)
   - User information
   - Authentication status
   - JWT token

2. **Cart State** (CartContext)
   - Cart items
   - Total price
   - Loading states

3. **Component State**
   - Form inputs
   - UI interactions
   - Temporary data

### Server-Side State

- User sessions (JWT tokens)
- Database records
- Cart data for authenticated users

### State Persistence

- **Authenticated Users**: Cart stored in MongoDB
- **Guest Users**: Cart stored in localStorage
- **Authentication**: JWT token in localStorage
- **User Data**: Stored in MongoDB

## Data Flow Diagrams

### User Registration Flow

```
User Input → Signup Form → AuthContext.signup()
  → POST /api/auth/register
  → Backend validates data
  → Create user in MongoDB
  → Hash password
  → Generate JWT token
  → Return user data + token
  → Store in localStorage
  → Update AuthContext state
  → Redirect to home page
```

### Add to Cart Flow

```
User clicks "Add to Cart" → ProductCard component
  → CartContext.addToCart()
  → Check authentication status
  → If authenticated: POST /api/cart
  → If guest: Update localStorage
  → Backend: Validate product, update cart
  → Return updated cart
  → Update CartContext state
  → UI updates with new cart count
```

### Product Browsing Flow

```
Page Load → Home component mounts
  → Fetch categories: GET /api/products/category/categories
  → Fetch products: GET /api/products
  → Display products in grid
  → User filters by category
  → Update query parameters
  → Fetch filtered products
  → Update product list
```

## Scalability Considerations

### Current Architecture

- **Monolithic Backend**: Single Express server
- **Single Database**: MongoDB instance
- **Client-Side Rendering**: React SPA

### Scalability Options

1. **Horizontal Scaling**
   - Load balancer for multiple backend instances
   - MongoDB replica sets
   - CDN for static assets

2. **Database Optimization**
   - Indexing on frequently queried fields
   - Database sharding for large datasets
   - Caching layer (Redis)

3. **Performance Optimization**
   - API response caching
   - Image optimization and CDN
   - Code splitting in React
   - Lazy loading components

4. **Microservices Architecture** (Future)
   - Separate authentication service
   - Separate product service
   - Separate cart service
   - API gateway

## Deployment Architecture

### Development Environment

```
Local Machine
├── Frontend: React Development Server (Port 3000)
├── Backend: Express Server (Port 5000)
└── Database: MongoDB (Local or Atlas)
```

### Production Environment (Recommended)

```
┌─────────────────────────────────────┐
│         CDN / Static Hosting        │
│    (Vercel, Netlify, AWS S3)       │
│         React Build Files           │
└─────────────────────────────────────┘
                 │
┌─────────────────────────────────────┐
│      Load Balancer / API Gateway    │
└─────────────────────────────────────┘
                 │
┌─────────────────────────────────────┐
│    Backend Servers (Multiple)       │
│    (Heroku, AWS EC2, DigitalOcean)  │
│         Express.js Application      │
└─────────────────────────────────────┘
                 │
┌─────────────────────────────────────┐
│      MongoDB Atlas / Database       │
│         (Managed MongoDB)           │
└─────────────────────────────────────┘
```

## Error Handling

### Frontend Error Handling

- Try-catch blocks in async functions
- Error states in components
- User-friendly error messages
- Network error handling

### Backend Error Handling

- Express error middleware
- Mongoose validation errors
- JWT validation errors
- Database connection errors
- Generic error responses

## Testing Strategy (Future Enhancement)

### Unit Testing
- Component testing (React Testing Library)
- Function testing (Jest)
- API route testing (Supertest)

### Integration Testing
- API endpoint testing
- Database integration testing
- Authentication flow testing

### End-to-End Testing
- User journey testing (Cypress, Selenium)
- Cart workflow testing
- Checkout process testing

## Performance Metrics

### Key Performance Indicators

- **Page Load Time**: Target < 2 seconds
- **API Response Time**: Target < 200ms
- **Time to Interactive**: Target < 3 seconds
- **First Contentful Paint**: Target < 1 second

### Optimization Techniques

- Code splitting and lazy loading
- Image optimization
- API response caching
- Database query optimization
- CDN for static assets

## Future Enhancements

### Planned Features

1. **Order Management System**
   - Order creation and tracking
   - Order history
   - Invoice generation

2. **Payment Integration**
   - Payment gateway integration
   - Multiple payment methods
   - Transaction management

3. **Admin Panel**
   - Product management
   - User management
   - Order management
   - Analytics dashboard

4. **Advanced Features**
   - Product reviews and ratings
   - Wishlist functionality
   - Product recommendations
   - Email notifications
   - Search with filters and sorting

5. **Performance Enhancements**
   - Server-side rendering (SSR)
   - Progressive Web App (PWA)
   - Offline functionality
   - Push notifications

## Conclusion

The technical architecture of Your Online Store is designed to be:
- **Scalable**: Can handle growth in users and products
- **Maintainable**: Clean code structure and separation of concerns
- **Secure**: Authentication and data protection measures
- **Performant**: Optimized for fast load times and responsiveness
- **Extensible**: Easy to add new features and functionality

The architecture follows modern web development best practices and provides a solid foundation for future enhancements and scaling.

