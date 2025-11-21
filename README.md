# Delta Production - Audio Games for Blind Gamers

A fully accessible website with admin system for managing files, news, and user roles.

## Features

### Public Website
- ✅ Fully accessible homepage with semantic HTML
- ✅ Screen reader compatible (NVDA, JAWS, VoiceOver, TalkBack, Narrator)
- ✅ Text size toggle for low-vision users (3 sizes: normal, large, extra-large)
- ✅ Responsive design for mobile, tablet, and desktop
- ✅ Game showcase, news section, donation information, contact details

### Admin System
- ✅ User authentication with Manus OAuth
- ✅ Role-based access control (Admin/User)
- ✅ Admin dashboard with file management
- ✅ News management (create, edit, delete articles)
- ✅ User management (promote users to admin)
- ✅ File upload/download with S3 integration
- ✅ Database for persistent data storage

## Quick Start

### 1. Extract and Setup
```bash
unzip delta-production-accessible.zip
cd delta-production-accessible
pnpm install
```

### 2. Development
```bash
pnpm dev
```
Visit http://localhost:3000

### 3. Build for Production
```bash
pnpm build
```

### 4. Deploy to Netlify
See `NETLIFY_DEPLOYMENT_GUIDE.md` for detailed instructions.

## Project Structure

```
delta-production-accessible/
├── client/                 # Frontend (React + Vite)
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable UI components
│   │   ├── contexts/      # React contexts (Theme, TextSize)
│   │   └── App.tsx        # Main app component
│   └── public/            # Static assets
├── server/                # Backend (Express + tRPC)
│   ├── routers/           # tRPC routers (files, news, admin)
│   ├── db.ts              # Database queries
│   └── storage.ts         # S3 file storage
├── drizzle/               # Database schema and migrations
├── shared/                # Shared types and constants
└── package.json           # Dependencies and scripts
```

## Admin Features

### Access Admin Dashboard
1. Sign in with your email
2. Ask administrator to promote you to admin
3. Click "Admin Dashboard" button in Downloads section

### File Management
- Upload files (game guides, manuals, resources)
- Edit file descriptions
- Delete files
- Files are stored securely in cloud storage

### News Management
- Create news articles
- Edit existing articles
- Delete articles
- Articles appear on homepage

### User Management
- View all users
- Promote users to admin by email
- Manage admin privileges

## Primary Admin
- **Email**: tharunila20@gmail.com
- This account has full admin privileges

## Database

The website uses MySQL/TiDB with Drizzle ORM for:
- User management (authentication, roles)
- File metadata and storage references
- News articles and content

### Database Tables
- `users` - User accounts and roles
- `files` - Downloadable files metadata
- `news` - News articles

## Accessibility Features

- **Semantic HTML**: Proper heading hierarchy, ARIA labels
- **Screen Reader Support**: Tested with NVDA, JAWS, VoiceOver, TalkBack, Narrator
- **Keyboard Navigation**: Full keyboard support throughout
- **Text Size Toggle**: 3 sizes for low-vision users
- **High Contrast**: Colors meet WCAG AA standards
- **Skip Links**: Skip to main content functionality

## Technologies Used

- **Frontend**: React 19, Vite, Tailwind CSS, shadcn/ui
- **Backend**: Express, tRPC, Node.js
- **Database**: MySQL/TiDB with Drizzle ORM
- **Storage**: S3 for file uploads
- **Authentication**: Manus OAuth
- **Styling**: Tailwind CSS 4, CSS variables

## Environment Variables

Required for deployment:
```
DATABASE_URL=your_database_connection_string
JWT_SECRET=your_jwt_secret_key
VITE_APP_TITLE=Delta Production
VITE_APP_LOGO=/logo.svg
```

## Available Scripts

```bash
# Development
pnpm dev              # Start dev server

# Production
pnpm build            # Build for production
pnpm preview          # Preview production build

# Database
pnpm db:push          # Push schema changes to database

# Testing & Quality
pnpm test             # Run tests
pnpm format           # Format code with Prettier
```

## Deployment

### Netlify (Recommended)
See `NETLIFY_DEPLOYMENT_GUIDE.md` for step-by-step instructions.

### Other Platforms
The website can be deployed to any Node.js hosting platform:
- Vercel
- Railway
- Heroku
- AWS
- Google Cloud
- Azure

## Support & Documentation

- **Netlify Docs**: https://docs.netlify.com
- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **tRPC**: https://trpc.io

## License

This project is created for Delta Production - Audio Games for Blind Gamers.

## Contact

- **Email**: nslakshan3@gmail.com
- **WhatsApp**: +94 743799814
- **Telegram**: @tharu14_20

---

**Built with ❤️ for accessibility and inclusivity**
