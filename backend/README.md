# Grocery Store Backend API

## Overview
Spring Boot backend for online grocery store with H2 database.

## Technologies
- Spring Boot 3.1.5
- Spring Security with JWT
- Spring Data JPA
- H2 Database
- Maven

## Features
- User authentication (signup/login)
- Product catalog with categories
- Shopping cart functionality
- Order management
- Delivery slot selection
- Payment processing
- Stock management

## Setup

### Prerequisites
- Java 17 or higher
- Maven 3.6+

### Installation
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

### Database Access
H2 Console: http://localhost:8080/h2-console
- URL: jdbc:h2:mem:grocerydb
- Username: admin
- Password: admin123

## API Endpoints

### Authentication
```
POST /api/auth/signup - Register new user
POST /api/auth/login - Login user
```

### Products
```
GET /api/products - Get all products
GET /api/products/{id} - Get product by ID
GET /api/products/category/{categoryId} - Get products by category
```

### Categories
```
GET /api/categories - Get all categories
GET /api/categories/{id} - Get category by ID
```

### Orders (Authenticated)
```
POST /api/orders - Create new order
GET /api/orders - Get user orders
GET /api/orders/{id} - Get order by ID
POST /api/orders/{id}/payment - Process payment
```

### Delivery Slots
```
GET /api/delivery-slots - Get available delivery slots
GET /api/delivery-slots/{id} - Get slot by ID
```

## Default Users
```
Admin:
Email: admin@grocery.com
Password: Admin@123

Test User:
Email: user@gmail.com
Password: User1234
```

## Sample Request Bodies

### Signup
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "phoneNumber": "1234567890",
  "address": "123 Main St"
}
```

### Create Order
```json
{
  "items": [
    {
      "productId": 1,
      "quantity": 2
    }
  ],
  "deliverySlotId": 1,
  "deliveryAddress": "123 Main Street",
  "phoneNumber": "1234567890",
  "paymentMethod": "CREDIT_CARD"
}
```

## Port
Server runs on: http://localhost:8080

