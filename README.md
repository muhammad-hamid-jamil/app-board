# App Board - Dashboard Management System

A modern, responsive dashboard management system built with Next.js, React, and TailwindCSS featuring state-based authentication and Power BI integration.

## 🚀 Features

- **Modern UI/UX**: Clean, responsive design with TailwindCSS
- **Authentication System**: State-based login with role-based access control
- **Multi-Role Support**: Admin and User dashboards with different permissions
- **Power BI Integration**: Embedded Power BI dashboard for data visualization
- **Admin Panel**: User management with edit functionality and localStorage persistence
- **Edit User Modal**: Professional modal interface for updating user details
- **Dynamic Statistics**: Real-time user counts and status tracking
- **Responsive Design**: Fully responsive across mobile, tablet, and desktop
- **Professional Styling**: Modern card layouts, hover effects, and smooth transitions

## 🛠️ Tech Stack

- **Framework**: Next.js 15.5.3 (App Router)
- **Frontend**: React 19.1.0
- **Styling**: TailwindCSS 4.1.13
- **Language**: TypeScript
- **Authentication**: Custom state-based auth context
- **Icons**: Heroicons (via SVG)

## 📁 Project Structure

```
app-board/
├── app/
│   ├── components/
│   │   ├── Navbar.tsx          # Navigation component
│   │   └── EditUserModal.tsx   # Edit user modal component
│   ├── contexts/
│   │   └── AuthContext.tsx     # Authentication context
│   ├── dashboard/
│   │   ├── admin/
│   │   │   └── page.tsx        # Admin dashboard with edit functionality
│   │   └── user/
│   │       └── page.tsx        # User dashboard
│   ├── login/
│   │   └── page.tsx            # Login page
│   ├── utils/
│   │   └── userStorage.ts      # localStorage utility for user management
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page (redirects)
├── public/                     # Static assets
├── package.json
└── README.md
```

## 🔐 Authentication

The application uses a simple state-based authentication system with the following credentials:

### Demo Credentials

| Role  | Username | Password | Redirect To        |
|-------|----------|----------|--------------------|
| Admin | `admin`  | `1234`   | `/dashboard/admin` |
| User  | `user1`  | `1234`   | `/dashboard/user`  |

## 📄 Pages Overview

### 1. Login Page (`/login`)
- Responsive centered card design
- Form validation with error handling
- Gradient background
- Demo credentials display
- Loading states and transitions

### 2. User Dashboard (`/dashboard/user`)
- Power BI dashboard embed
- Full-screen responsive layout
- Navigation bar with user info
- Additional dashboard cards
- Professional styling

### 3. Admin Dashboard (`/dashboard/admin`)
- User management table with edit functionality
- Statistics cards (dynamic counts)
- "View Dashboard" and "Edit" buttons for each user
- Edit user modal with form validation
- localStorage persistence for user changes
- Role-based access control
- Modern admin panel design

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd app-board
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
npm start
```

## 🎨 UI Guidelines

### Design Principles
- **Clean & Modern**: Minimalist design with focus on usability
- **Responsive**: Mobile-first approach with breakpoints for all devices
- **Consistent**: Unified color scheme and spacing throughout
- **Accessible**: Proper focus states and keyboard navigation

### Color Scheme
- **Primary**: Blue (#3B82F6)
- **Success**: Green (#10B981)
- **Warning**: Yellow (#F59E0B)
- **Error**: Red (#EF4444)
- **Gray Scale**: Various shades for text and backgrounds

### Components
- **Buttons**: Rounded corners with hover effects
- **Cards**: Subtle shadows with rounded corners
- **Forms**: Clean inputs with focus states
- **Tables**: Striped rows with hover effects

## 🔧 Customization

### Adding New Users
Edit the authentication logic in `app/contexts/AuthContext.tsx`:

```typescript
const login = (username: string, password: string): boolean => {
  if (username === 'admin' && password === '1234') {
    setUser({ username: 'admin', role: 'admin' });
    return true;
  } else if (username === 'newuser' && password === 'password') {
    setUser({ username: 'newuser', role: 'user' });
    return true;
  }
  return false;
};
```

### Updating Power BI Dashboard
Replace the iframe src in `app/dashboard/user/page.tsx`:

```typescript
<iframe
  src="YOUR_POWER_BI_EMBED_URL"
  className="w-full h-full border-0"
  allowFullScreen
  title="Power BI Dashboard"
/>
```

### Styling Modifications
- Global styles: `app/globals.css`
- Component-specific: Use TailwindCSS classes
- Custom components: Create in `app/components/`

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

All components are optimized for these breakpoints with appropriate spacing and layout adjustments.

## 🔒 Security Notes

⚠️ **Important**: This is a demo application with state-based authentication. For production use:

- Implement proper backend authentication
- Use secure password hashing
- Add JWT tokens or session management
- Implement proper authorization checks
- Add CSRF protection
- Use environment variables for sensitive data

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [TailwindCSS](https://tailwindcss.com/)
- Icons from [Heroicons](https://heroicons.com/)
- Fonts from [Google Fonts](https://fonts.google.com/)

---

**Ready to run with `npm run dev`** 🚀