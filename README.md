# IMDR NEXUS - Integration Project

> **UI-Only Integration**: Combining multiple UI components from separate
> repositories into a unified IMDR Nexus application with proper routing and
> layouts.

---

## 📁 Project Structure

```
IMDR/
├── cloned-repos/                    # Source repositories (reference only)
│   ├── nexus-login-gateway/         ✅ Login + Student Dashboard
│   ├── forge-editor/                ✅ ProfileForge Resume Builder
│   ├── ai-interview-stage/          ⚠️ Empty (PlacePrep to be created)
│   └── nexus-hub/                   ⚠️ Empty (Admin dashboards to be created)
│
├── CONTEXT.md                       # Detailed architecture & mapping
├── INTEGRATION_SUMMARY.md           # Repository analysis & strategy
├── COMPONENT_REFERENCE.md           # Visual component mapping
├── QUICK_START.md                   # Step-by-step integration guide
└── README.md                        # This file
```

---

## 🎯 Project Overview

**Goal**: Create a unified IMDR Nexus application with:

- Twin-gate login (Student/Faculty portals)
- Student portal with 5 tools (Dashboard, PlacePrep, CaseCracker, ProfileForge,
  DocuMind)
- Admin portal with 3 tools (Dashboard, AdmitFlow, ContentCraft)
- Consistent IMDR branding (#0F172A + #B91C1C)
- Persistent AI agents (StudySync Copilot for students, notifications for admin)

---

## ✅ What's Available

### From nexus-login-gateway

- ✅ **Login Page** - Twin-gate authentication UI
- ✅ **Student Dashboard** - Complete with widgets
- ✅ **FloatingChatBot** - StudySync Copilot (persistent AI agent)
- ✅ **AppSidebar** - Navigation component
- ✅ **UI Components** - Full shadcn/ui library
- ✅ **Theme** - IMDR colors configured

### From forge-editor

- ✅ **ProfileForge** - Complete resume builder
- ✅ **Resume Editor** - AI-powered editing
- ✅ **ATS Scoreometer** - Score gauge component
- ✅ **Document Library** - File management
- ✅ **UI Components** - Full shadcn/ui library
- ✅ **Theme** - IMDR colors configured

---

## ⚠️ What Needs to Be Created

### Student Tools

- PlacePrep AI (video interview simulation)
- CaseCracker (case study analysis)
- DocuMind (research document tool)

### Admin Tools

- Admin Dashboard
- AdmitFlow (CRM/Kanban for admissions)
- ContentCraft (marketing content tool)
- AdminLayout (layout wrapper)

---

## 🚀 Integration Approach

### Sprint 1: Foundation (2-3 hours)

- Initialize Vite + React + TypeScript project
- Copy UI components and theme
- Set up routing
- Integrate Login page
- Create StudentLayout
- Integrate Student Dashboard

**Deliverable**: Login → Student Dashboard working

### Sprint 2: ProfileForge (1-2 hours)

- Copy ProfileForge components
- Create ProfileForge page
- Add routing
- Test navigation

**Deliverable**: Functional resume builder

### Sprint 3: Student Tools (3-4 hours)

- Create PlacePrep page
- Create CaseCracker page
- Create DocuMind page
- Add routes and navigation

**Deliverable**: Complete student portal

### Sprint 4: Admin Portal (3-4 hours)

- Create AdminLayout
- Create Admin Dashboard
- Create AdmitFlow page
- Create ContentCraft page
- Add routes and navigation

**Deliverable**: Complete application

---

## 🎨 Design System

### Colors (IMDR Theme)

- **Background**: `#0F172A` (Deep Slate)
- **Surface**: `#1E293B` (Card Background)
- **Primary**: `#B91C1C` (IMDR Red)
- **Secondary**: `#0EA5E9` (Student Blue)
- **Success**: `#10B981` (Green)

### Typography

- **Font**: Inter (sans-serif)

### Effects

- **Glass Effect**: Glassmorphism backdrop with blur
- **Glow Effect**: Primary color glow on buttons
- **Animations**: fade-in, scale-in, gradient-shift

---

## 📚 Documentation Guide

1. **Start Here**: `README.md` (this file) - Overview
2. **Architecture**: `CONTEXT.md` - Detailed mapping and structure
3. **Analysis**: `INTEGRATION_SUMMARY.md` - Repository analysis
4. **Visual Guide**: `COMPONENT_REFERENCE.md` - Component diagrams
5. **Implementation**: `QUICK_START.md` - Step-by-step guide

---

## 🔗 Navigation Flow

```
Login (/)
  │
  ├─ Student Portal (/student)
  │   ├─ Dashboard
  │   ├─ PlacePrep AI
  │   ├─ CaseCracker
  │   ├─ ProfileForge
  │   └─ DocuMind
  │
  └─ Admin Portal (/admin)
      ├─ Dashboard
      ├─ AdmitFlow
      └─ ContentCraft
```

---

## 🛠️ Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Routing**: React Router DOM v6
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React

---

## 📝 Key Integration Points

### Login → Portals

- Student login → `/student`
- Faculty login → `/admin`

### Layouts

- **StudentLayout**: Sidebar + TopBar + FloatingChatBot + Outlet
- **AdminLayout**: Sidebar + Header + NotificationToast + Outlet

### Persistent Components

- **FloatingChatBot**: Visible on all student pages
- **NotificationToast**: Visible on all admin pages

---

## ✨ Next Steps

1. Read `QUICK_START.md` for detailed implementation steps
2. Follow Sprint 1 to get the foundation working
3. Progressively add features following Sprint 2-4
4. Test navigation and theme consistency
5. Create missing pages as needed

---

## 📞 Notes

- **UI Only**: No backend integration, all data is mocked
- **Component Reuse**: Maximize reuse from cloned repos
- **Theme Consistency**: IMDR branding throughout
- **No Conflicts**: Both repos use identical theme, easy merge

---

**Ready to start?** Open `QUICK_START.md` and begin with Sprint 1! 🚀
