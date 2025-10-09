# 🚀 Complete Setup Guide - Grocery Store Application

## Step-by-Step Installation

### Step 1: Prerequisites Check

Ensure you have the following installed:

```bash
# Check Java version (should be 17+)
java -version

# Check Maven version (should be 3.6+)
mvn -version

# Check Node.js version (should be 16+)
node -v

# Check npm version
npm -v
```

If any are missing, install them from:
- **Java 17**: https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html
- **Maven**: https://maven.apache.org/download.cgi
- **Node.js**: https://nodejs.org/

---

### Step 2: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Clean and install dependencies
mvn clean install

# If you face any issues, try:
mvn clean install -U
```

**Expected Output:**
```
[INFO] BUILD SUCCESS
[INFO] Total time: XX.XXX s
```

---

### Step 3: Start Backend Server

```bash
# From backend directory
mvn spring-boot:run
```

**You should see:**
```
Started GroceryStoreApplication in X.XXX seconds
```

**Backend is now running on:** http://localhost:8080

**Verify backend is working:**
- Open browser: http://localhost:8080/h2-console
- Test API: http://localhost:8080/api/products

---

### Step 4: Frontend Setup

Open a **NEW TERMINAL** window (keep backend running!)

```bash
# Navigate to project root (not backend folder)
cd ..  # if you're in backend folder

# Install dependencies
npm install
```

**If you encounter errors:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

---

### Step 5: Create Environment File

Create a file named `.env` in the **root directory** (not in backend):

```bash
# For Windows PowerShell
New-Item .env

# For Mac/Linux
touch .env
```

Add this content to `.env`:
```env
VITE_API_BASE_URL=http://localhost:8080/api
```

---

### Step 6: Start Frontend

```bash
# From project root
npm run dev
```

**You should see:**
```
  VITE v4.x.x  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

**Frontend is now running on:** http://localhost:5173

---

### Step 7: Access the Application

Open your browser and go to: **http://localhost:5173**

---

## 🎮 Testing the Application

### Test User Login

1. Click "Log in" button in navigation
2. Use these credentials:

```
Email: user@gmail.com
Password: User1234
```

3. You should be redirected to home page

### Test Shopping Flow

1. **Browse Products**: Navigate to "Products" or click on categories
2. **Add to Cart**: Click "Add to cart" on any product
3. **View Cart**: Click cart icon in navbar
4. **Checkout**: 
   - Fill delivery details
   - Select delivery slot
   - Choose payment method
   - Complete order

### View Database (Optional)

1. Go to: http://localhost:8080/h2-console
2. Enter:
   - JDBC URL: `jdbc:h2:mem:grocerydb`
   - Username: `admin`
   - Password: `admin123`
3. Click "Connect"
4. You can now see all tables and data

---

## 🔧 Troubleshooting

### Backend Won't Start

**Error: "Port 8080 already in use"**
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID_NUMBER> /F

# Mac/Linux
lsof -ti:8080 | xargs kill -9
```

**Error: "Java version incompatible"**
```bash
# Check Java version
java -version

# If wrong version, set JAVA_HOME
# Windows: Set in Environment Variables
# Mac/Linux:
export JAVA_HOME=/path/to/java17
```

**Error: "Maven dependencies failed"**
```bash
# Delete .m2 cache and reinstall
rm -rf ~/.m2/repository
mvn clean install -U
```

---

### Frontend Won't Start

**Error: "EADDRINUSE: Port 5173 already in use"**
```bash
# Change port
npm run dev -- --port 3000
```

**Error: "Module not found"**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

**Error: "Network request failed"**
- Check if backend is running on port 8080
- Verify `.env` file exists with correct content
- Check browser console for CORS errors

---

### CORS Issues

If you see CORS errors in browser console:

1. **Verify backend SecurityConfig.java** has:
```java
configuration.setAllowedOrigins(List.of("http://localhost:5173"));
```

2. **Restart both backend and frontend**

---

### Database Issues

**H2 Console won't connect:**
- Verify credentials:
  - URL: `jdbc:h2:mem:grocerydb`
  - Username: `admin`
  - Password: `admin123`

**Data not showing:**
- Check `DataInitializer.java` ran successfully
- Look for logs: `Created XX products`

---

## 📊 Testing API with Postman/cURL

### 1. Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@gmail.com",
    "password": "User1234"
  }'
```

### 2. Get Products
```bash
curl http://localhost:8080/api/products
```

### 3. Create Order (with token)
```bash
curl -X POST http://localhost:8080/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "items": [{"productId": 1, "quantity": 2}],
    "deliverySlotId": 1,
    "deliveryAddress": "123 Main St",
    "phoneNumber": "1234567890",
    "paymentMethod": "CREDIT_CARD"
  }'
```

---

## 🎯 Quick Start Summary

```bash
# Terminal 1 - Backend
cd backend
mvn clean install
mvn spring-boot:run

# Terminal 2 - Frontend
npm install
echo "VITE_API_BASE_URL=http://localhost:8080/api" > .env
npm run dev

# Browser
# Open: http://localhost:5173
# Login: user@gmail.com / User1234
```

---

## 📞 Common Questions

**Q: Can I use a different database instead of H2?**
A: Yes, update `application.properties` with your database config.

**Q: How do I add new products?**
A: Use H2 console or update `DataInitializer.java`.

**Q: Can I change the ports?**
A: Yes:
- Backend: Update `server.port` in `application.properties`
- Frontend: Run `npm run dev -- --port YOUR_PORT`
- Update CORS config and `.env` accordingly

**Q: How do I deploy to production?**
A: 
- Backend: `mvn clean package` → Deploy JAR file
- Frontend: `npm run build` → Deploy `dist` folder
- Use PostgreSQL/MySQL instead of H2
- Update CORS to production URL
- Use proper JWT secret

---

## ✅ Verification Checklist

Before reporting issues, verify:

- [ ] Java 17+ installed
- [ ] Maven 3.6+ installed
- [ ] Node.js 16+ installed
- [ ] Backend running on http://localhost:8080
- [ ] Frontend running on http://localhost:5173
- [ ] `.env` file created with correct content
- [ ] No CORS errors in browser console
- [ ] H2 console accessible
- [ ] Can login with test credentials
- [ ] Products loading on homepage

---

## 🆘 Getting Help

If you're still stuck:

1. Check browser console for errors (F12)
2. Check backend logs in terminal
3. Verify all ports are correct
4. Try restarting both servers
5. Clear browser cache

---

**Happy Coding! 🎉**

