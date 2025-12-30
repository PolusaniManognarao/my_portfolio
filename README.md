<div align="center">

# 🎨 Premium 3D Artist Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![SCSS](https://img.shields.io/badge/SCSS-Design_System-ff69b4?style=for-the-badge&logo=sass)](https://sass-lang.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

**A stunning, production-ready portfolio website built with Next.js 14, featuring premium UI/UX design, glassmorphism effects, and smooth animations perfect for showcasing 3D art, models, and creative work.**

[Live Demo](#) · [Documentation](#features) · [Report Bug](../../issues) · [Request Feature](../../issues)

</div>

---

## ✨ Features

### 🎯 Core Functionality
- **Dynamic Project Showcase** - Browse 3D models with category filtering
- **Interactive Image Galleries** - Full-screen galleries with thumbnail navigation
- **Contact Form** - Animated form with validation and success states
- **Responsive Design** - Flawless experience on mobile, tablet, and desktop
- **SEO Optimized** - Complete metadata and semantic HTML for better discoverability

### 🎨 Premium Design
- **Glassmorphism UI** - Modern frosted glass effects with backdrop blur
- **Gradient Animations** - Vibrant purple-to-pink gradients throughout
- **Smooth Transitions** - 60fps animations using CSS and Framer Motion
- **Dark Theme** - Professional dark mode with vibrant accents
- **Custom SCSS Design System** - Reusable variables, mixins, and utilities

### ⚡ Performance
- **Next.js 14 App Router** - Latest features for optimal performance
- **Static Generation** - Pre-rendered pages for instant loading
- **Image Optimization** - Automatic image optimization with next/image
- **Code Splitting** - Automatic route-based code splitting
- **TypeScript** - Full type safety and better developer experience

---

## 📸 Screenshots

<div align="center">
  <img src="assets/hero-preview.png" alt="Hero Section" width="800"/>
  <p><em>Hero section with animated gradients and glassmorphism</em></p>
</div>

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18.x or higher
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/premium-3d-portfolio.git
   cd premium-3d-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

---

## 📁 Project Structure

```
premium-3d-portfolio/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── layout.tsx            # Root layout with SEO metadata
│   │   ├── page.tsx              # Homepage
│   │   ├── globals.scss          # Global styles
│   │   └── projects/[id]/        # Dynamic project detail pages
│   ├── components/               # Reusable UI components
│   │   ├── Navbar/              # Sticky navigation with glassmorphism
│   │   ├── Hero/                # Hero section with animations
│   │   ├── ProjectGrid/         # Project showcase with filtering
│   │   ├── Contact/             # Contact form component
│   │   └── Footer/              # Footer with social links
│   ├── styles/                   # SCSS Design System
│   │   ├── _variables.scss      # Design tokens (colors, spacing, etc.)
│   │   ├── _mixins.scss         # Reusable SCSS mixins
│   │   └── globals.scss         # Base styles and utilities
│   ├── data/
│   │   └── projects.ts          # Project data and content
│   └── types/
│       └── index.ts             # TypeScript type definitions
├── .github/
│   └── workflows/
│       └── ci-cd.yml            # GitHub Actions CI/CD pipeline
├── next.config.js               # Next.js configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Project dependencies
```

---

## 🎨 Customization

### Update Your Projects

Edit `src/data/projects.ts` to add your own 3D models and artwork:

```typescript
export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Your Project Name',
    category: 'Characters',
    description: 'Project description...',
    thumbnail: '/path/to/thumbnail.jpg',
    heroImage: '/path/to/hero.jpg',
    tools: ['Blender', 'Unreal Engine 5'],
    specs: {
      polyCount: '50,000',
      materials: '4K PBR',
      rigging: 'Full Body',
      renderTime: 'Real-time'
    },
    images: [/* gallery images */]
  },
  // Add more projects...
];
```

### Customize Colors

Update the color palette in `src/styles/_variables.scss`:

```scss
// Primary Colors
$color-primary: #6366f1;      // Change to your brand color
$color-accent: #ec4899;        // Accent color
$color-bg-dark: #0f0f1e;      // Background color
```

### Modify Typography

Change fonts in `src/app/layout.tsx`:

```typescript
import { Your_Font, Another_Font } from 'next/font/google';
```

---

## 🛠️ Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on http://localhost:3000 |
| `npm run build` | Create optimized production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint to check code quality |
| `npm run type-check` | Run TypeScript compiler checks |

---

## 📦 Deployment

### Deploy to Vercel (Recommended)

1. **Push your code to GitHub**
2. **Import project in Vercel** - [vercel.com/import](https://vercel.com/import)
3. **Configure settings** - Vercel auto-detects Next.js
4. **Deploy** - Your site goes live instantly!

### Deploy to Netlify

1. **Build command**: `npm run build`
2. **Publish directory**: `.next`
3. **Deploy** - Follow Netlify's Next.js guide

### Deploy to Other Platforms

The project can be deployed to any platform that supports Node.js:
- AWS Amplify
- Cloudflare Pages
- Railway
- Render

---

## 🔧 CI/CD Pipeline

The project includes a GitHub Actions workflow (`.github/workflows/ci-cd.yml`) that:

✅ Runs on push to `main` and `develop` branches  
✅ Tests on Node.js 18.x and 20.x  
✅ Performs linting and type checking  
✅ Builds the project  
✅ Uploads build artifacts  
✅ Deploys to production (configurable)

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your changes** (`git commit -m 'Add amazing feature'`)
4. **Push to the branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Next.js** - React framework for production
- **TypeScript** - Type safety and better DX
- **SCSS** - Powerful CSS preprocessor
- **Google Fonts** - Beautiful typography
- **Reactsbits.dev** - Design inspiration

---

## 📞 Contact

**Project Maintainer** - Your Name

- Portfolio: [yourportfolio.com](#)
- LinkedIn: [linkedin.com/in/yourname](#)
- Email: hello@example.com

---

<div align="center">

**[⬆ Back to Top](#-premium-3d-artist-portfolio)**

Made with ❤️ by 3D Artists, for 3D Artists

⭐ Star this repo if you find it helpful!

</div>
