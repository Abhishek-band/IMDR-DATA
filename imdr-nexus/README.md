# IMDR Nexus - Unified Portal System

A comprehensive React-based portal system integrating student and admin tools for IMDR (Institute of Management Development and Research).

## 🎯 Project Overview

IMDR Nexus is a unified portal system that combines 8 different tools across two portals:
- **Student Portal**: 5 AI-powered tools for students
- **Admin Portal**: 3 management tools for faculty and administrators

## 🚀 Features

### Student Portal
1. **Dashboard** - Overview of all student tools and quick actions
2. **PlacePrep AI** - Video interview simulator with real-time analytics
3. **CaseCracker** - Case study analysis tool with AI assistance
4. **ProfileForge** - AI-powered resume builder with ATS scoring
5. **DocuMind** - Document research assistant with AI-powered search

### Admin Portal
1. **Admin Dashboard** - Overview of enquiries, interviews, and department tools
2. **AdmitFlow AI** - CRM and auto-response system for lead management
3. **ContentCraft** - AI-powered marketing asset generator

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite 5
- **Routing**: React Router DOM v6
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Animations**: Framer Motion
- **State Management**: TanStack Query
- **Form Handling**: React Hook Form + Zod

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm preview
```

## 🎨 Theme

IMDR Nexus uses a custom dark theme with IMDR brand colors:
- **Primary**: `#B91C1C` (IMDR Red)
- **Background**: `#0F172A` (Dark Slate)
- **Accent**: Custom animations and glass effects

## 📂 Project Structure

```
imdr-nexus/
├── src/
│   ├── components/
│   │   ├── layouts/
│   │   │   ├── StudentLayout.tsx
│   │   │   └── AdminLayout.tsx
│   │   ├── ui/                    # shadcn/ui components (56 components)
│   │   ├── placeprep/             # PlacePrep components (9)
│   │   ├── casecracker/           # CaseCracker components (7)
│   │   ├── profileforge/          # ProfileForge components (10)
│   │   ├── admin/                 # Admin Dashboard components (3)
│   │   ├── admitflow/             # AdmitFlow components (3)
│   │   ├── contentcraft/          # ContentCraft components (3)
│   │   ├── AppSidebar.tsx
│   │   ├── AdminSidebar.tsx
│   │   ├── TopBar.tsx
│   │   ├── AdminTopBar.tsx
│   │   └── FloatingChatBot.tsx
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── student/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── PlacePrep.tsx
│   │   │   ├── CaseCracker.tsx
│   │   │   ├── ProfileForge.tsx
│   │   │   └── DocuMind.tsx
│   │   └── admin/
│   │       ├── Dashboard.tsx
│   │       ├── AdmitFlow.tsx
│   │       └── ContentCraft.tsx
│   ├── assets/                    # Images and static files
│   ├── hooks/                     # Custom React hooks
│   ├── lib/                       # Utility functions
│   ├── App.tsx                    # Main routing configuration
│   └── main.tsx                   # Application entry point
├── public/
├── index.html
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts
```

## 🔗 Routes

### Student Portal
- `/` - Login Page
- `/student` - Student Dashboard
- `/student/placeprep` - PlacePrep AI
- `/student/casecracker` - CaseCracker
- `/student/profileforge` - ProfileForge
- `/student/documind` - DocuMind

### Admin Portal
- `/admin` - Admin Dashboard
- `/admin/admitflow` - AdmitFlow AI
- `/admin/contentcraft` - ContentCraft

## 📊 Component Count

- **Total Components**: 91+
  - UI Components: 56
  - PlacePrep: 9
  - CaseCracker: 7
  - ProfileForge: 10
  - Admin Dashboard: 3
  - AdmitFlow: 3
  - ContentCraft: 3
  - Layouts & Navigation: 6+

## 🎓 Development

This project was built using a sprint-based approach:
- **Sprint 1**: Foundation Setup (Vite, React, Tailwind, shadcn/ui)
- **Sprint 2**: ProfileForge Integration
- **Sprint 3**: Student Tools Integration (PlacePrep, CaseCracker, DocuMind)
- **Sprint 4**: Admin Portal Integration
- **Sprint 5**: Final Polish & Testing

## 📝 License

Proprietary - IMDR (Institute of Management Development and Research)

## 👥 Credits

Built for IMDR by integrating components from multiple source repositories into a unified portal system.

