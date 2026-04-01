# Admin Panel Setup Guide

## Quick Start

### Local Development
1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Access admin panel:
   - Main website: `http://localhost:5173`
   - Admin login: `http://localhost:5173/admin`
   - Password: `admin@123`

## Login Credentials
- **URL**: `/admin`
- **Password**: `admin@123`

## Admin Dashboard Features

### 1. Dashboard Overview
- Total projects count
- Website analytics
- Message statistics

### 2. Portfolio Management
- View all projects
- Add new projects
- Edit existing projects
- Delete projects
- Manage project details

### 3. Settings
- Update profile information
- Manage technical skills
- Update social media links

## File Structure

```
src/
├── components/
│   ├── AdminLogin.tsx          # Login page
│   ├── AdminDashboard.tsx      # Dashboard interface
│   └── ProtectedRoute.tsx      # Route protection
├── context/
│   ├── AdminAuthProvider.tsx   # Authentication context
│   └── LoadingProvider.tsx     # Existing loading context
└── styles/
    ├── AdminLogin.css          # Login styles
    └── AdminDashboard.css      # Dashboard styles
```

## Authentication System

The admin panel uses localStorage for authentication. The authentication context:
- Stores login state
- Protects dashboard routes
- Manages user session

### Change Password
Edit `src/context/AdminAuthProvider.tsx`:
```typescript
if (password === 'YOUR_NEW_PASSWORD') {
  // Login success
}
```

## Production Security

⚠️ **Important Security Notes for Production:**

1. **Backend Authentication**: Replace localStorage with JWT tokens
2. **Secure Password**: Change default password to a strong one
3. **HTTPS**: Ensure HTTPS is enabled (Vercel does this automatically)
4. **API Calls**: Implement backend API for data persistence
5. **Database**: Use a database service (MongoDB, PostgreSQL, etc.)
6. **Rate Limiting**: Add rate limiting on login attempts
7. **2FA**: Implement two-factor authentication

### Recommended Backend Implementation

```typescript
// Example: Connect to backend API
const login = async (password: string): Promise<boolean> => {
  try {
    const response = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password })
    });
    
    if (response.ok) {
      const { token } = await response.json();
      localStorage.setItem('authToken', token);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Login failed', error);
    return false;
  }
};
```

## Deploying to Vercel

See [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md) for detailed deployment instructions.

Quick deploy:
```bash
npm run build
vercel
```

## Customization

### Change Admin Panel Theme
Edit `src/styles/AdminDashboard.css`:
```css
/* Change primary color */
background: linear-gradient(135deg, #YOUR_COLOR 0%, #YOUR_COLOR2 100%);
```

### Add New Admin Features
1. Create new component in `src/components/`
2. Add route in `src/App.tsx`
3. Protect route with `<ProtectedRoute>`
4. Add navigation in `AdminDashboard.tsx`

### Connect to Backend
1. Create API service (e.g., `src/services/api.ts`)
2. Replace localStorage with API calls
3. Implement proper error handling
4. Add loading states

## Troubleshooting

### Admin panel not showing
- Check browser console for errors
- Verify you're accessing `/admin` route
- Clear localStorage and try again

### Password not working
- Ensure you're using `admin@123`
- Check browser console for errors
- Verify context provider is wrapping app

### Styles not loading
- Clear browser cache
- Rebuild project: `npm run build`
- Check CSS file imports

## Next Steps

1. **Add Database**: Connect to MongoDB/PostgreSQL for persistence
2. **Implement Backend API**: Create Node.js/Python backend
3. **Add Features**:
   - Email notifications
   - File upload for project images
   - Project analytics
   - Blog/Articles management
4. **Enhanced Security**:
   - JWT authentication
   - Password hashing
   - Rate limiting
   - CORS configuration

## Support & Resources

- [Vercel Documentation](https://vercel.com/docs)
- [React Router Documentation](https://reactrouter.com)
- [Vite Documentation](https://vitejs.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)

---

**Last Updated**: 2024
