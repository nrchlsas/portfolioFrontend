# 🚀 Nurcholis Portfolio

A modern, fully-responsive portfolio website built with **Next.js**, **React**, **Tailwind CSS**, and **Framer Motion**. The backend is powered by **Go** with a RESTful API architecture.

## 📋 Overview

This portfolio showcases:
- **Hero Section** - Eye-catching introduction with animated profile picture
- **Projects Section** - Featured projects with detailed modal views
- **Skills Section** - Technical skills with visual representations
- **Experience Section** - Professional work experience
- **About Section** - Personal bio and background
- **Contact Section** - Contact information and messaging form with social media links
- **Dark Mode** - Full dark mode support
- **Responsive Design** - Mobile, tablet, and desktop optimized

## 🛠️ Tech Stack

### Frontend
- **Framework**: [Next.js 16](https://nextjs.org) - React meta-framework
- **Language**: [TypeScript](https://www.typescriptlang.org) - Type-safe JavaScript
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com) - Utility-first CSS
- **Animations**: [Framer Motion](https://www.framer.com/motion) - Smooth React animations
- **Build Tools**: ESLint for code quality

### Backend
- **Language**: [Go](https://golang.org) - Fast and efficient server language
- **API**: RESTful architecture with CRUD operations
- **Database**: SQL-based database
- **Documentation**: Swagger/OpenAPI specs

## 📦 Project Structure

```
portfolio/
├── public/                 # Static assets
├── src/
│   ├── app/               # Next.js app directory
│   │   ├── globals.css    # Global styles
│   │   ├── layout.tsx     # Root layout
│   │   └── page.tsx       # Home page
│   ├── components/        # React components
│   │   ├── layout/        # Layout components (Header, Footer)
│   │   ├── sections/      # Page sections
│   │   │   ├── HeroSection.tsx
│   │   │   ├── ProjectsSection.tsx
│   │   │   ├── SkillsSection.tsx
│   │   │   ├── ExperienceSection.tsx
│   │   │   ├── AboutSection.tsx
│   │   │   └── ContactSection.tsx
│   │   └── ui/            # Reusable UI components
│   ├── data/              # Static data & constants
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # Utility functions
│   └── service/           # API service layer
└── ...config files
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Create `.env.local` file (if needed for API configuration):
```bash
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

### Running Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the portfolio.

The page will auto-reload when you make changes to the files.

### Building for Production

```bash
npm run build
npm start
```

## 📚 Key Features

### Dynamic Data
- All portfolio data (projects, skills, experience) is fetched from the Go backend API
- Real-time updates through CRUD operations
- Integrated API service layer for easy data management

### Interactive Modals
- Project details modal with dummy content display
- Smooth animations and transitions
- Click-outside to close functionality

### Responsive Sections
- **Hero**: Animated intro with profile picture and CTA buttons
- **Projects**: Grid layout with hover effects and detail modals
- **Skills**: Visual skill representation with categories
- **Experience**: Timeline view of professional background
- **Contact**: Form with social media integration and contact details

### Dark Mode
- System preference detection
- Toggle functionality
- Smooth transitions between themes

## 🔗 API Integration

The frontend connects to the Go backend API at `/api` endpoints:

### Available Endpoints
- `GET /api/projects` - Fetch all projects
- `GET /api/skills` - Fetch all skills
- `GET /api/experience` - Fetch experience data
- `GET /api/contact` - Fetch contact information
- `POST /api/contact/message` - Submit contact form

## 🎨 Customization

### Styling
- Modify Tailwind CSS classes in components
- Global styles in `src/app/globals.css`
- Color scheme: Indigo, Purple, and Pink gradients

### Content
- Update static content in `src/data/portfolioData.ts`
- Modify API service in `src/service/SkillService.tsx`
- Customize sections in `src/components/sections/`

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## 📖 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion)
- [TypeScript Docs](https://www.typescriptlang.org/docs)

## 🔗 Related Resources

- [Backend Documentation](../golang-backend/README.md)
- [API Documentation](../golang-backend/API_DOCUMENTATION.md)
- [Database Setup](../golang-backend/DB_SETUP.md)

## 👨‍💻 Author

**Nurcholis Ahmad Syarif**
- Frontend Developer & System Engineer
- Specializing in React, Next.js, and modern web technologies

## 📄 License

This project is open source and available under the MIT License.
# portfolioFrontend
