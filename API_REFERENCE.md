# API Reference

## Base URL
```
http://localhost:5000/api
```

## Authentication

### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "1234567890",
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  }
}
```

**Response:**
```json
{
  "_id": "user_id",
  "username": "johndoe",
  "email": "john@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "token": "jwt_token_here"
}
```

### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "johndoe",
  "password": "password123"
}
```

**Response:**
```json
{
  "_id": "user_id",
  "username": "johndoe",
  "email": "john@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "token": "jwt_token_here"
}
```

## Products

### Get All Products
```http
GET /api/products
```

**Query Parameters:**
- `category` - Filter by category (optional)
- `search` - Search in name, description, brand (optional)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 12)

**Example:**
```
GET /api/products?category=Electronics&search=laptop&page=1&limit=12
```

**Response:**
```json
{
  "products": [
    {
      "_id": "product_id",
      "name": "Product Name",
      "description": "Product description",
      "price": 99.99,
      "category": "Electronics",
      "image": "image_url",
      "brand": "Brand Name",
      "stock": 50,
      "rating": 4.5,
      "numReviews": 120,
      "features": ["Feature 1", "Feature 2"]
    }
  ],
  "totalPages": 5,
  "currentPage": 1,
  "total": 60
}
```

### Get Single Product
```http
GET /api/products/:id
```

**Response:**
```json
{
  "_id": "product_id",
  "name": "Product Name",
  "description": "Product description",
  "price": 99.99,
  "category": "Electronics",
  "image": "image_url",
  "images": ["image1", "image2"],
  "brand": "Brand Name",
  "stock": 50,
  "rating": 4.5,
  "numReviews": 120,
  "features": ["Feature 1", "Feature 2"],
  "createdAt": "2023-01-01T00:00:00.000Z"
}
```

### Get Categories
```http
GET /api/products/category/categories
```

**Response:**
```json
["Electronics", "Fashion", "Home & Kitchen", "Furniture", "Sports"]
```

## Cart (Protected Routes - Requires Authentication)

All cart endpoints require authentication. Include the JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

### Get User's Cart
```http
GET /api/cart
Authorization: Bearer <token>
```

**Response:**
```json
{
  "_id": "cart_id",
  "user": "user_id",
  "items": [
    {
      "_id": "item_id",
      "product": {
        "_id": "product_id",
        "name": "Product Name",
        "price": 99.99,
        "image": "image_url"
      },
      "quantity": 2,
      "price": 99.99
    }
  ],
  "totalPrice": 199.98,
  "updatedAt": "2023-01-01T00:00:00.000Z"
}
```

### Add Item to Cart
```http
POST /api/cart
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "product_id",
  "quantity": 1
}
```

**Response:**
```json
{
  "_id": "cart_id",
  "user": "user_id",
  "items": [...],
  "totalPrice": 99.99
}
```

### Update Cart Item Quantity
```http
PUT /api/cart/:itemId
Authorization: Bearer <token>
Content-Type: application/json

{
  "quantity": 3
}
```

**Response:**
```json
{
  "_id": "cart_id",
  "user": "user_id",
  "items": [...],
  "totalPrice": 299.97
}
```

### Remove Item from Cart
```http
DELETE /api/cart/:itemId
Authorization: Bearer <token>
```

**Response:**
```json
{
  "_id": "cart_id",
  "user": "user_id",
  "items": [...],
  "totalPrice": 99.99
}
```

### Clear Cart
```http
DELETE /api/cart
Authorization: Bearer <token>
```

**Response:**
```json
{
  "_id": "cart_id",
  "user": "user_id",
  "items": [],
  "totalPrice": 0
}
```

## Health Check

### Check Server Status
```http
GET /api/health
```

**Response:**
```json
{
  "message": "Server is running"
}
```

## Error Responses

All error responses follow this format:

```json
{
  "message": "Error message here"
}
```

### Common Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

## Authentication Token

After successful login or registration, you'll receive a JWT token. Include this token in the Authorization header for protected routes:

```
Authorization: Bearer <your_jwt_token>
```

The token is valid for 30 days.

