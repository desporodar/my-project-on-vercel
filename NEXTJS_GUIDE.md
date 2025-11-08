# Next.js Conversion Guide

This guide will help you convert the PFA Studio prototype to a production-ready Next.js application.

## 📋 Prerequisites

- Node.js 18.17 or later
- npm or yarn package manager
- Git (for version control)
- Supabase account (for database/CMS)
- Vercel account (for deployment)

## 🚀 Step-by-Step Conversion

### Step 1: Create Next.js Project

```bash
# Create new Next.js app with TypeScript and Tailwind
npx create-next-app@latest pfa-studio --typescript --tailwind --app --src-dir

cd pfa-studio
```

Configuration options:
- ✅ TypeScript
- ✅ ESLint
- ✅ Tailwind CSS
- ✅ `src/` directory
- ✅ App Router
- ❌ Import alias (use default @/*)

### Step 2: Install Dependencies

```bash
# Core dependencies
npm install framer-motion
npm install @supabase/supabase-js
npm install @supabase/ssr

# UI components (shadcn/ui)
npx shadcn-ui@latest init

# Email service
npm install resend

# Form handling
npm install react-hook-form
npm install @hookform/resolvers
npm install zod

# Analytics (optional)
npm install @vercel/analytics

# Development
npm install -D @types/node
```

### Step 3: Configure Tailwind CSS

Update `tailwind.config.ts` with PFA design system:

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'pfa-black': '#000000',
        'pfa-surface': '#0E0E0E',
        'pfa-surface-raised': '#141414',
        'pfa-white': '#FDFDFD',
        'pfa-gray': '#A3A3A3',
        'pfa-border': '#262626',
        'pfa-border-hover': '#404040',
      },
      fontFamily: {
        heading: ['var(--font-cormorant)', 'serif'],
        body: ['var(--font-inter)', 'sans-serif'],
      },
      spacing: {
        '128': '32rem',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
```

### Step 4: Set Up Fonts

Create `src/app/fonts.ts`:

```typescript
import { Inter } from 'next/font/google'
import { Cormorant_Garamond } from 'next/font/google'

export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})
```

Update `src/app/layout.tsx`:

```typescript
import { inter, cormorant } from './fonts'
import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="font-body bg-pfa-black text-pfa-white">
        {children}
      </body>
    </html>
  )
}
```

### Step 5: Create Component Structure

```bash
mkdir -p src/components/{layout,sections,ui}
mkdir -p src/lib
```

#### Navigation Component (`src/components/layout/Navigation.tsx`)

```typescript
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all ${
      isScrolled ? 'bg-pfa-surface/95' : 'bg-pfa-surface/80'
    } backdrop-blur-xl border-b border-pfa-border`}>
      <div className="max-w-7xl mx-auto px-16 py-6 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-4">
          <Image
            src="/images/pfa-logo.jpg"
            alt="PFA Studio"
            width={40}
            height={40}
          />
          <span className="font-heading text-2xl font-bold tracking-wider">PFA</span>
        </Link>
        
        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-12 items-center">
          <li><Link href="#work" className="nav-link">Work</Link></li>
          <li><Link href="#services" className="nav-link">Services</Link></li>
          <li><Link href="#method" className="nav-link">Method</Link></li>
          <li><Link href="#about" className="nav-link">About</Link></li>
          <li><Link href="#delivery" className="nav-link">Delivery Sur Place</Link></li>
          <li>
            <Link href="#start" className="btn-cta">
              Start Now
            </Link>
          </li>
        </ul>
        
        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {/* Hamburger icon */}
        </button>
      </div>
    </nav>
  )
}
```

### Step 6: Set Up Supabase

Create `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
RESEND_API_KEY=your-resend-api-key
```

Create `src/lib/supabase.ts`:

```typescript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

### Step 7: Database Schema

Create these tables in Supabase:

```sql
-- Project Requests
CREATE TABLE project_requests (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  idea TEXT NOT NULL,
  branding VARCHAR(50),
  style VARCHAR(50),
  timeline VARCHAR(50),
  budget VARCHAR(50),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  company VARCHAR(255),
  status VARCHAR(50) DEFAULT 'pending'
);

-- Portfolio Projects
CREATE TABLE projects (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  title VARCHAR(255) NOT NULL,
  category VARCHAR(50) NOT NULL,
  description TEXT,
  image_url TEXT,
  featured BOOLEAN DEFAULT false,
  order_index INTEGER
);

-- Testimonials
CREATE TABLE testimonials (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  text TEXT NOT NULL,
  author_name VARCHAR(255) NOT NULL,
  author_title VARCHAR(255),
  author_company VARCHAR(255),
  active BOOLEAN DEFAULT true,
  order_index INTEGER
);
```

### Step 8: API Routes

Create `src/app/api/submit-project/route.ts`:

```typescript
import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const data = await request.json()
    
    // Save to Supabase
    const { error } = await supabase
      .from('project_requests')
      .insert([data])
    
    if (error) throw error
    
    // Send confirmation email
    await resend.emails.send({
      from: 'PFA Studio <hello@pfa.studio>',
      to: data.email,
      subject: 'We received your project request',
      html: `<p>Thank you for reaching out! We'll be in touch within 24 hours.</p>`
    })
    
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to submit' }, { status: 500 })
  }
}
```

### Step 9: Main Page Structure

Update `src/app/page.tsx`:

```typescript
import Navigation from '@/components/layout/Navigation'
import Hero from '@/components/sections/Hero'
import MotionReel from '@/components/sections/MotionReel'
import Pillars from '@/components/sections/Pillars'
import Work from '@/components/sections/Work'
import Testimonials from '@/components/sections/Testimonials'
import Services from '@/components/sections/Services'
import Method from '@/components/sections/Method'
import About from '@/components/sections/About'
import Delivery from '@/components/sections/Delivery'
import StartProject from '@/components/sections/StartProject'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <MotionReel />
        <Pillars />
        <Work />
        <Testimonials />
        <Services />
        <Method />
        <About />
        <Delivery />
        <StartProject />
      </main>
      <Footer />
    </>
  )
}
```

### Step 10: Convert Sections to Components

For each section, create a client component with Framer Motion animations.

Example: `src/components/sections/Hero.tsx`:

```typescript
'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Logo */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
        <Image
          src="/images/pfa-logo.jpg"
          alt=""
          width={600}
          height={600}
          priority
        />
      </div>
      
      {/* Content */}
      <div className="container mx-auto px-16 text-center relative z-10">
        <motion.h1
          className="font-heading text-8xl font-bold mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Modern web design,<br />delivered on the spot.
        </motion.h1>
        
        <motion.p
          className="text-xl text-pfa-gray mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          PFA creates fast, crafted websites for brands and creatives.
        </motion.p>
        
        <motion.div
          className="flex gap-6 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Link href="#work" className="btn-primary">
            See Work
          </Link>
          <Link href="#start" className="btn-secondary">
            Start Now
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
```

### Step 11: Deployment

```bash
# Build locally
npm run build

# Test production build
npm run start

# Deploy to Vercel
vercel

# Or push to GitHub and connect to Vercel
git add .
git commit -m "Initial Next.js conversion"
git push origin main
```

## 📊 Performance Checklist

- [ ] Use Next.js Image component everywhere
- [ ] Enable static generation where possible
- [ ] Implement proper code splitting
- [ ] Add loading states
- [ ] Optimize font loading
- [ ] Minimize client-side JavaScript
- [ ] Add proper caching headers
- [ ] Implement service worker
- [ ] Add error boundaries
- [ ] Set up monitoring (Sentry, LogRocket)

## 🎯 Post-Deployment

1. Set up custom domain
2. Configure SSL
3. Set up analytics
4. Test all forms
5. Monitor performance
6. Set up automated backups
7. Create content management workflow

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Supabase Docs](https://supabase.com/docs)
- [Vercel Deployment](https://vercel.com/docs)

---

**Need help?** Contact the development team or consult the official documentation.
