# PFA Studio - Digital Design, Delivered Fast

A premium digital design studio webapp with a "Delivery Sur Place" concept. Built with modern web technologies featuring a luxury dark mode aesthetic, smooth animations, and cinematic user experience.

## 🎨 Project Overview

PFA Studio is a high-end yet accessible digital design studio webapp that combines:
- The polish of a luxury agency
- The speed of a tech startup
- The warmth of a creative atelier

## 📁 Project Structure

```
pfa-studio/
├── index.html          # Main HTML file with all pages/sections
├── css/
│   └── styles.css      # Complete design system and styles
├── js/
│   └── app.js          # Interactive functionality and animations
├── images/
│   └── pfa-logo.jpg    # Your PFA Studio logo
└── README.md           # This file
```

## ✨ Features

### Pages & Sections
1. **Home** - Hero with logo, headline, and CTAs
2. **Motion Reel** - Animated preview grid
3. **Four Pillars** - Design, Speed, Identity, Strategy
4. **Work/Portfolio** - Filterable project gallery
5. **Testimonials** - Auto-rotating client testimonials
6. **Services** - 4 service tiers with detailed offerings
7. **The PFA Method** - Animated timeline (5 steps)
8. **About/Studio** - Brand story and values
9. **Delivery Sur Place** - Instant delivery model explanation
10. **Start a Project** - Multi-step conversational intake form
11. **Contact/Footer** - Contact info and links

### Design System
- **Colors**: Pure black (#000000) background with near-black surfaces (#0E0E0E)
- **Typography**: Cormorant Garamond (headings) + Inter (body)
- **Animations**: Smooth 400-600ms transitions with Framer Motion-style easing
- **Layout**: Max-width 1280px, 8px grid system
- **Responsive**: Mobile-first design with breakpoints at 768px and 1024px

### Interactive Features
- ✅ Smooth scroll navigation
- ✅ Portfolio filtering (All, Brand, Web, Motion)
- ✅ Auto-rotating testimonials slider
- ✅ Scroll-triggered timeline animations
- ✅ Multi-step project intake form with validation
- ✅ Budget range slider
- ✅ Mobile-responsive navigation
- ✅ Parallax effects
- ✅ Hover animations and micro-interactions

## 🚀 Getting Started

### Option 1: Open Directly
Simply open `index.html` in your web browser. All assets are properly linked and the webapp will work locally.

### Option 2: Local Server (Recommended)
For the best experience, serve the files through a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server -p 8000

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 🔄 Converting to Next.js (Production)

This prototype is ready to be converted to the full Next.js stack. Here's the recommended approach:

### 1. Initialize Next.js Project
```bash
npx create-next-app@latest pfa-studio-nextjs
cd pfa-studio-nextjs
```

### 2. Install Dependencies
```bash
npm install framer-motion
npm install @supabase/supabase-js
npm install @radix-ui/react-* # for shadcn/ui components
npm install resend # for email
```

### 3. Set Up Tailwind CSS
The current CSS uses a custom design system. You'll want to:
- Convert CSS variables to Tailwind config
- Use Tailwind utility classes instead of custom CSS
- Keep the Cormorant Garamond and Inter fonts

### 4. Component Structure
Break down the sections into Next.js components:
```
components/
├── layout/
│   ├── Navigation.tsx
│   └── Footer.tsx
├── sections/
│   ├── Hero.tsx
│   ├── MotionReel.tsx
│   ├── Pillars.tsx
│   ├── Work.tsx
│   ├── Testimonials.tsx
│   ├── Services.tsx
│   ├── Method.tsx
│   ├── About.tsx
│   ├── Delivery.tsx
│   └── StartProject.tsx
└── ui/
    ├── Button.tsx
    ├── Card.tsx
    └── Form.tsx
```

### 5. Set Up Supabase
Create tables for:
- `project_requests` - Store form submissions
- `projects` - Portfolio items
- `testimonials` - Client testimonials

### 6. API Routes
Create API endpoints:
- `/api/submit-project` - Handle form submissions
- `/api/projects` - Fetch portfolio items
- `/api/generate-template` - AI template generation

## 📊 Performance Optimization

### Current Setup
- Pure vanilla JavaScript (no framework overhead)
- Optimized CSS with minimal selectors
- Debounced scroll handlers
- Intersection Observer for lazy loading

### For Production
- Use Next.js Image component for optimized images
- Implement code splitting
- Add service worker for offline support
- Enable static generation where possible
- Target Lighthouse score: 95+ on mobile

## 🎯 SEO Configuration

The HTML includes:
- Proper meta tags
- Structured data (JSON-LD)
- Semantic HTML5 elements
- Accessible navigation
- Alt text placeholders for images

For production, add:
- Open Graph tags
- Twitter Card meta
- Dynamic sitemap
- robots.txt

## 📝 Content Management

### Current: Static Content
All content is currently hardcoded in HTML.

### For Production: Supabase CMS
1. Create Supabase tables for dynamic content
2. Build admin interface for editing
3. Fetch data server-side with Next.js
4. Cache responses for performance

## 🔐 Form Handling

### Current Behavior
Form data is logged to console (development only).

### For Production
1. Set up Supabase database
2. Create API route to handle submissions
3. Send confirmation email via Resend
4. Store in CMS for review
5. Set up Slack/Discord notification

## 🎨 Design Tokens

```css
/* Colors */
--color-bg-page: #000000
--color-bg-surface: #0E0E0E
--color-text-primary: #FDFDFD
--color-text-secondary: #A3A3A3

/* Typography */
--font-heading: 'Cormorant Garamond', serif
--font-body: 'Inter', sans-serif

/* Spacing (8px grid) */
8px, 16px, 24px, 32px, 48px, 64px, 128px

/* Animations */
400-600ms cubic-bezier(0.4, 0, 0.2, 1)
```

## 🌐 Deployment

### Quick Deploy (Static)
- **Netlify**: Drag and drop the `pfa-studio` folder
- **Vercel**: Connect to Git repository
- **GitHub Pages**: Push to repository and enable Pages

### Full Deploy (Next.js)
1. Complete Next.js conversion
2. Set up environment variables
3. Configure Supabase
4. Deploy to Vercel (recommended)

## 📱 Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile Safari: iOS 12+
- Chrome Mobile: Latest

## 🎭 Features to Add

### Phase 2 Enhancements
- [ ] AI template generator module
- [ ] Real-time design customization
- [ ] Project preview generator
- [ ] Client dashboard
- [ ] Payment integration
- [ ] Blog/insights section
- [ ] Case study detail pages

### Phase 3 Advanced Features
- [ ] 3D animations with Three.js
- [ ] Video backgrounds
- [ ] Advanced portfolio filtering
- [ ] Search functionality
- [ ] Multi-language support
- [ ] Dark/Light mode toggle

## 💡 Customization Guide

### Changing Colors
Edit CSS variables in `css/styles.css`:
```css
:root {
    --color-bg-page: #000000; /* Change to your color */
    /* ... */
}
```

### Adding Projects
Add new work items in `index.html`:
```html
<div class="work-item" data-category="web">
    <div class="work-image">
        <div class="placeholder-img web-placeholder"></div>
    </div>
    <h3>Project Name</h3>
    <p class="work-category">Category</p>
</div>
```

### Modifying Form Steps
Edit form steps in `index.html` and update JavaScript in `js/app.js`.

## 🤝 Support

For questions or support:
- Email: hello@pfa.studio
- Documentation: This README
- Code comments: Check inline comments in source files

## 📄 License

This is a custom project for PFA Studio. All rights reserved.

---

**Built with ❤️ for PFA Studio**  
*Digital design, served fresh.*
