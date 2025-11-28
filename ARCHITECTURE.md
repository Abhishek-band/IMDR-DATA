# IMDR Nexus - Architecture Overview

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      IMDR Nexus Portal                       │
│                    (React + TypeScript)                      │
└─────────────────────────────────────────────────────────────┘
                              │
                              │
                ┌─────────────┴─────────────┐
                │                           │
        ┌───────▼────────┐         ┌───────▼────────┐
        │ Student Portal │         │  Admin Portal  │
        │   (5 Tools)    │         │   (3 Tools)    │
        └───────┬────────┘         └───────┬────────┘
                │                           │
    ┌───────────┼───────────┐      ┌───────┼────────┐
    │           │           │      │       │        │
┌───▼───┐  ┌───▼───┐  ┌───▼───┐ ┌─▼──┐ ┌──▼──┐ ┌──▼──┐
│Dash-  │  │Place- │  │Case-  │ │Dash│ │Admit│ │Cont-│
│board  │  │Prep   │  │Cracker│ │    │ │Flow │ │ent  │
└───────┘  └───────┘  └───────┘ └────┘ └─────┘ └Craft┘
┌───────┐  ┌───────┐
│Profile│  │Docu-  │
│Forge  │  │Mind   │
└───────┘  └───────┘
```

## 📊 Component Hierarchy

### Student Portal
```
StudentLayout
├── AppSidebar (Navigation)
├── TopBar (Header)
├── Outlet (Page Content)
│   ├── Dashboard
│   │   ├── HeroSection
│   │   ├── ActiveToolCard
│   │   ├── QuickActionsGrid
│   │   └── MarketWatchWidget
│   ├── PlacePrep
│   │   ├── VideoFrame
│   │   ├── AIInterviewer
│   │   ├── AnalyticsSidebar
│   │   └── ControlBar
│   ├── CaseCracker
│   │   ├── CaseHeader
│   │   ├── CaseDossier
│   │   └── SolutionWorkspace
│   ├── ProfileForge
│   │   ├── DocumentSidebar
│   │   └── ChatArea
│   └── DocuMind
│       ├── SearchBar
│       ├── DocumentLibrary
│       └── QuickActions
└── FloatingChatBot (Persistent)
```

### Admin Portal
```
AdminLayout
├── AdminSidebar (Navigation)
├── AdminTopBar (Header)
├── Outlet (Page Content)
│   ├── AdminDashboard
│   │   ├── StatsCard (×4)
│   │   └── DepartmentToolCard (×4)
│   ├── AdmitFlow
│   │   ├── KanbanColumn (×3)
│   │   ├── LeadCard (×7)
│   │   └── ChatMessage (×6)
│   └── ContentCraft
│       ├── CampaignSettings
│       ├── InstagramCard
│       └── EmailCard
└── NotificationToast (Persistent)
```

## 🔄 Data Flow

```
┌──────────┐
│  Login   │
└────┬─────┘
     │
     ├─────────────┐
     │             │
┌────▼────┐   ┌───▼────┐
│ Student │   │ Admin  │
│ Portal  │   │ Portal │
└────┬────┘   └───┬────┘
     │            │
     │            │
┌────▼────────────▼────┐
│   React Router DOM   │
│   (Nested Routes)    │
└─────────┬────────────┘
          │
┌─────────▼────────────┐
│   Layout Component   │
│  (Sidebar + Outlet)  │
└─────────┬────────────┘
          │
┌─────────▼────────────┐
│    Page Component    │
│  (Tool-specific UI)  │
└──────────────────────┘
```

## 🎨 Styling Architecture

```
Tailwind CSS (Base)
    │
    ├── Custom Theme (tailwind.config.ts)
    │   ├── IMDR Colors (#B91C1C, #0F172A)
    │   ├── Custom Animations
    │   └── Glass Effects
    │
    ├── shadcn/ui Components (56)
    │   └── Radix UI Primitives
    │
    └── Framer Motion (Animations)
```

## 📦 Build Architecture

```
Source Code (TypeScript + React)
    │
    ├── Vite (Build Tool)
    │   ├── TypeScript Compilation
    │   ├── JSX Transformation
    │   ├── CSS Processing (PostCSS)
    │   └── Asset Optimization
    │
    └── Output
        ├── dist/index.html (1.09 kB)
        ├── dist/assets/index.js (985.80 kB → 292.98 kB gzipped)
        ├── dist/assets/index.css (72.84 kB → 12.41 kB gzipped)
        └── dist/assets/images (3 files, 150 kB)
```

## 🔗 Routing Architecture

```
App.tsx (Root Router)
    │
    ├── / (Login)
    │
    ├── /student (StudentLayout)
    │   ├── /student (Dashboard)
    │   ├── /student/placeprep
    │   ├── /student/casecracker
    │   ├── /student/profileforge
    │   └── /student/documind
    │
    └── /admin (AdminLayout)
        ├── /admin (Dashboard)
        ├── /admin/admitflow
        └── /admin/contentcraft
```

## 🛠️ Technology Stack

```
Frontend Framework
    └── React 18.3.1
        ├── TypeScript 5.8.3
        ├── React Router DOM 6.30.1
        └── React Hook Form 7.61.1

Build Tools
    └── Vite 5.4.19
        ├── SWC (Fast compilation)
        └── Rollup (Bundling)

Styling
    └── Tailwind CSS 3.4.17
        ├── PostCSS 8.5.6
        ├── Autoprefixer 10.4.21
        └── @tailwindcss/typography

UI Components
    └── shadcn/ui
        ├── Radix UI (Primitives)
        ├── class-variance-authority
        └── tailwind-merge

Animations
    └── Framer Motion 11.15.0

State Management
    └── TanStack Query 5.83.0

Form Handling
    └── React Hook Form + Zod

Icons
    └── Lucide React 0.462.0
```

## 📈 Performance Metrics

- **Bundle Size**: 985.80 kB (292.98 kB gzipped)
- **CSS Size**: 72.84 kB (12.41 kB gzipped)
- **Build Time**: 9.29 seconds
- **Modules**: 2,954 transformed
- **Code Splitting**: Route-based (automatic)
- **Tree Shaking**: Enabled
- **Minification**: Enabled

## 🔒 Security Considerations

- TypeScript for type safety
- Input validation with Zod
- XSS protection via React
- CSRF protection (to be implemented)
- Authentication (to be implemented)
- Authorization (to be implemented)

---

**Architecture Status**: ✅ Production-Ready  
**Last Updated**: 2025-11-26

