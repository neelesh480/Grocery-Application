# 🛒 Grocery E-Commerce Application

A full-stack online grocery store built with React (Frontend) and Spring Boot (Backend) with H2 database.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Default Credentials](#default-credentials)
- [Project Structure](#project-structure)

## ✨ Features

### Customer Features
- ✅ User Registration & Authentication (JWT based)
- ✅ Browse Products by Categories
- ✅ Add/Remove Items from Cart
- ✅ Select Delivery Time Slots
- ✅ Multiple Payment Methods (Credit Card, Debit Card, UPI, Net Banking, COD)
- ✅ Order Tracking
- ✅ Real-time Stock Management

### Admin Features
- ✅ Product Management
- ✅ Category Management
- ✅ Order Management
- ✅ Delivery Slot Configuration

## 🛠 Tech Stack

### Frontend
- **React 18** - UI Framework
- **Vite** - Build Tool
- **Material-UI (MUI)** - UI Components
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Axios** - HTTP Client
- **React Hook Form** - Form Management

### Backend
- **Spring Boot 3.1.5** - Framework
- **Spring Security** - Authentication & Authorization
- **Spring Data JPA** - ORM
- **H2 Database** - In-Memory Database
- **JWT** - Token-based Authentication
- **Lombok** - Code Generator
- **Maven** - Build Tool

## 📦 Prerequisites

### Backend
- Java 17 or higher
- Maven 3.6+

### Frontend
- Node.js 16+ and npm/yarn

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/grocery-store.git
cd grocery-store
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies and build
mvn clean install

# Run the application
mvn spring-boot:run
```

The backend server will start on **http://localhost:8080**

### 3. Frontend Setup

```bash
# Navigate to frontend directory (root of project)
cd ..

# Install dependencies
npm install

# Create .env file
echo "VITE_API_BASE_URL=http://localhost:8080/api" > .env

# Run development server
npm run dev
```

The frontend will start on **http://localhost:5173**

## 🎮 Running the Application

### Start Backend
```bash
cd backend
mvn spring-boot:run
```

### Start Frontend
```bash
npm run dev
```

### Access H2 Database Console
- URL: http://localhost:8080/h2-console
- JDBC URL: `jdbc:h2:mem:grocerydb`
- Username: `admin`
- Password: `admin123`

## 📱 Default Credentials

### Test User
```
Email: user@gmail.com
Password: User1234
```

### Admin User
```
Email: admin@grocery.com
Password: Admin@123
```

## 📚 API Documentation

### Authentication Endpoints
```
POST /api/auth/signup     - Register new user
POST /api/auth/login      - Login user
```

**Signup Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "phoneNumber": "1234567890",
  "address": "123 Main St"
}
```

**Login Request:**
```json
{
  "email": "user@gmail.com",
  "password": "User1234"
}
```

### Product Endpoints
```
GET /api/products                    - Get all products
GET /api/products/{id}               - Get product by ID
GET /api/products/category/{id}      - Get products by category
```

### Category Endpoints
```
GET /api/categories                  - Get all categories
GET /api/categories/{id}             - Get category by ID
```

### Order Endpoints (Requires Authentication)
```
POST /api/orders                     - Create new order
GET  /api/orders                     - Get user orders
GET  /api/orders/{id}                - Get order by ID
POST /api/orders/{id}/payment        - Process payment
```

**Create Order Request:**
```json
{
  "items": [
    {
      "productId": 1,
      "quantity": 2
    }
  ],
  "deliverySlotId": 1,
  "deliveryAddress": "123 Main Street, New York",
  "phoneNumber": "1234567890",
  "paymentMethod": "CREDIT_CARD"
}
```

### Delivery Slot Endpoints
```
GET /api/delivery-slots              - Get available delivery slots
GET /api/delivery-slots/{id}         - Get slot by ID
```

## 📁 Project Structure

```
grocery-store/
├── backend/                         # Spring Boot Backend
│   ├── src/main/java/com/grocery/
│   │   ├── entity/                  # JPA Entities
│   │   ├── repository/              # Data Repositories
│   │   ├── service/                 # Business Logic
│   │   ├── controller/              # REST Controllers
│   │   ├── dto/                     # Data Transfer Objects
│   │   ├── security/                # Security Configuration
│   │   └── config/                  # Application Configuration
│   └── pom.xml                      # Maven Dependencies
│
├── src/                             # React Frontend
│   ├── Components/                  # React Components
│   │   ├── Authantication/
│   │   ├── Cart/
│   │   ├── Products/
│   │   ├── Home/
│   │   └── ...
│   ├── services/                    # API Service Layer
│   │   └── api.js                   # Axios Configuration
│   ├── utils/                       # Utility Functions
│   └── App.jsx                      # Main App Component
│
├── .env                             # Environment Variables
├── package.json                     # NPM Dependencies
└── README.md                        # Project Documentation
```

## 🔐 Security

- **JWT Authentication**: Secure token-based authentication
- **Password Encryption**: BCrypt password hashing
- **CORS**: Configured for localhost development
- **Protected Routes**: Cart and order endpoints require authentication

## 🎨 Key Features Implementation

### 1. User Flow
1. User browses products
2. Adds items to cart
3. Proceeds to checkout
4. Fills delivery details
5. Selects delivery time slot
6. Chooses payment method
7. Completes order

### 2. Stock Management
- Real-time stock tracking
- Automatic stock deduction on order
- Out-of-stock prevention

### 3. Delivery Slots
- 7 days advance booking
- 3 time slots per day:
  - Morning (8 AM - 12 PM)
  - Afternoon (12 PM - 4 PM)
  - Evening (4 PM - 8 PM)
- 50 orders per slot capacity

### 4. Payment Methods
- Credit Card
- Debit Card
- UPI
- Net Banking
- Cash on Delivery

## 🐛 Troubleshooting

### Backend Issues
```bash
# Clear Maven cache
mvn clean

# Rebuild
mvn clean install -U
```

### Frontend Issues
```bash
# Clear node modules
rm -rf node_modules package-lock.json

# Reinstall
npm install

# Clear Vite cache
npm run dev -- --force
```

### CORS Issues
Make sure both frontend and backend are running on correct ports:
- Backend: `http://localhost:8080`
- Frontend: `http://localhost:5173`

## 📝 Development Notes

### Adding New Products
Use H2 Console or update `DataInitializer.java`

### Environment Variables
Create `.env` file in root directory:
```env
VITE_API_BASE_URL=http://localhost:8080/api
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Developed by [Your Name]

## 🙏 Acknowledgments

- React Team
- Spring Boot Team
- Material-UI Team
- All open-source contributors

---

**Happy Coding! 🚀**

## 🧰 Scripts (Windows)

Helpful helper scripts are provided under the `scripts/` folder to build and run the project on Windows (PowerShell and .bat).

PowerShell examples (from repository root):

- Install frontend deps:
  powershell -NoProfile -ExecutionPolicy Bypass -File scripts\install-frontend.ps1

- Start frontend dev server:
  powershell -NoProfile -ExecutionPolicy Bypass -File scripts\start-frontend-dev.ps1

- Build backend (Maven):
  powershell -NoProfile -ExecutionPolicy Bypass -File scripts\build-backend.ps1

- Full build (backend then frontend build):
  powershell -NoProfile -ExecutionPolicy Bypass -File scripts\build-all.ps1

Batch examples (Command Prompt):

- Install frontend deps:
  scripts\install-frontend.bat

- Start frontend dev server:
  scripts\start-frontend-dev.bat

- Build backend:
  scripts\build-backend.bat [skip-tests]

- Full build:
  scripts\build-all.bat [skip-tests]

Verification checks:

- Backend build success: check for `backend\target\grocery-store-1.0.0.jar` or look for `BUILD SUCCESS` in the Maven output.
- Frontend dev: visit http://localhost:5173 after starting `npm run dev`.
- Frontend build: check for `dist/` folder after `npm run build`.

Troubleshooting quick tips:

- If `mvn` or `npm` are not found, install Maven (https://maven.apache.org/) or Node.js (https://nodejs.org/) and ensure the binaries are on your PATH.
- For reproducible frontend installs in CI, prefer `npm ci` (available in the PowerShell script when `package-lock.json` exists).
- To force Vite to re-bundle, start the dev server with `npm run dev -- --force`.
