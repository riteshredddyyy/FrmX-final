# FarmStockExchange - Demo Login Credentials

## 🔐 Demo Account Credentials

All demo accounts are set up and ready to use. No additional setup needed!

---

## Farmer Account

**Email:** `farmer@frmx.com`  
**Password:** `farmer123`  
**Name:** John Farmer  
**Role:** Farmer

### Access Points
- Dashboard: `http://localhost:5173/farmer/dashboard`
- My Listings: `http://localhost:5173/farmer/my-listings`
- Create Listing: `http://localhost:5173/farmer/create-listing`
- Orders: `http://localhost:5173/farmer/orders`
- Payouts: `http://localhost:5173/farmer/payouts`
- Messages: `http://localhost:5173/farmer/messages`
- Settings: `http://localhost:5173/farmer/settings`

---

## Admin Account

**Email:** `admin@frmx.com`  
**Password:** `admin123`  
**Name:** Admin User  
**Role:** Admin

### Access Points
- Dashboard: `http://localhost:5173/admin/dashboard`

---

## Buyer Account

**Email:** `buyer@frmx.com`  
**Password:** `buyer123`  
**Name:** Jane Buyer  
**Role:** Buyer

### Access Points
- Marketplace: `http://localhost:5173/marketplace`
- Cart: `http://localhost:5173/cart`
- Checkout: `http://localhost:5173/checkout`

---

## 📝 Where Credentials Are Stored

**File:** `server/routes.ts` (lines 86-107)

```typescript
const demoUsers: Record<string, { id: string; password: string; name: string; role: "admin" | "farmer" | "buyer" }> = {
  "farmer@frmx.com": {
    id: "farmer-1",
    password: "farmer123",
    name: "John Farmer",
    role: "farmer"
  },
  "admin@frmx.com": {
    id: "admin-1",
    password: "admin123",
    name: "Admin User",
    role: "admin"
  },
  "buyer@frmx.com": {
    id: "buyer-1",
    password: "buyer123",
    name: "Jane Buyer",
    role: "buyer"
  }
};
```

---

## 🚀 How to Login

1. **Start the application:**
   ```bash
   npm run dev
   ```

2. **Go to login page:**
   ```
   http://localhost:5173/login
   ```

3. **Enter credentials:**
   - Email: `farmer@frmx.com`
   - Password: `farmer123`

4. **Click Login**

5. **You'll be redirected to:** `http://localhost:5173/farmer/dashboard`

---

## ✅ Test All Features

### As Farmer
- View dashboard with mock KPIs
- Browse active batches
- Check pending orders
- View earnings and payouts
- Manage listings

### As Admin
- View admin dashboard
- Check platform metrics
- Monitor orders
- Review batches
- Manage top produce

### As Buyer
- Browse marketplace
- View produce listings
- Add to cart
- Checkout

---

## 🔄 Add More Demo Users

To add more demo credentials, edit `server/routes.ts` (line 87):

```typescript
const demoUsers = {
  "farmer@frmx.com": { ... },
  "new-user@frmx.com": {
    id: "user-1",
    password: "password123",
    name: "User Name",
    role: "farmer" // or "admin" or "buyer"
  },
  // ... more users
};
```

Then restart the server: `npm run dev`

---

## 🔐 Production Notes

**⚠️ IMPORTANT:** These hardcoded credentials are for **development only**.

For production:
1. Remove demo users
2. Implement proper database authentication
3. Use bcrypt for password hashing
4. Add JWT token validation
5. Implement HTTPS
6. Add rate limiting on login

---

## 🛠️ Troubleshooting

### "Invalid email or password"
- Double-check spelling (case-sensitive)
- Verify server is running: `npm run dev`
- Check browser console for errors

### "Cannot connect to server"
- Ensure development server is running
- Check port 5173 is available
- Restart with `npm run dev`

### "Login successful but redirected to home"
- Check user role is correctly set
- Verify route paths match your setup
- Check for auth token storage

---

**Happy testing! 🚀**
