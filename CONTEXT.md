# IMDR NEXUS - Project Context & Integration Guide

## 1. Core Identity

- **App Name**: IMDR Nexus
- **Theme**: Dark Mode (#0F172A Background), IMDR Red (#B91C1C Accent)
- **Stack**: React, Vite, Tailwind CSS, React Router DOM
- **Mode**: UI Only (No Backend Integration)

---

## 2. Component Mapping Strategy

| Source Description        | Component File         | Route Path              | Layout Wrapper     | Source Repo         |
| ------------------------- | ---------------------- | ----------------------- | ------------------ | ------------------- |
| Twin-Gate Login           | `Login.jsx`            | `/`                     | None (Full Screen) | nexus-login-gateway |
| Student Dashboard         | `StudentDashboard.jsx` | `/student`              | StudentLayout      | nexus-login-gateway |
| PlacePrep AI (Video UI)   | `PlacePrep.jsx`        | `/student/placeprep`    | StudentLayout      | ai-interview-stage  |
| CaseCracker (Split UI)    | `CaseCracker.jsx`      | `/student/casecracker`  | StudentLayout      | ai-interview-stage  |
| ProfileForge (Resume UI)  | `ProfileForge.jsx`     | `/student/profileforge` | StudentLayout      | forge-editor        |
| DocuMind (Research UI)    | `DocuMind.jsx`         | `/student/documind`     | StudentLayout      | ⚠️ Need to create   |
| Faculty & Admin Hub       | `AdminDashboard.jsx`   | `/admin`                | AdminLayout        | nexus-hub           |
| AdmitFlow AI (CRM/Kanban) | `AdmitFlow.jsx`        | `/admin/admit-flow`     | AdminLayout        | nexus-hub           |
| ContentCraft (Marketing)  | `ContentCraft.jsx`     | `/admin/content-craft`  | AdminLayout        | nexus-hub           |

---

## 3. Layout Architecture

### A. StudentLayout.jsx

**Purpose**: Shared layout for all student-facing pages  
**Source**: Extract from Student Dashboard (nexus-hub)

**Structure**:

```jsx
<div className="flex min-h-screen bg-[#0F172A]">
  <StudentSidebar /> {/* Fixed Left */}
  <div className="flex-1 flex flex-col">
    <StudentTopBar />
    <main className="flex-1 overflow-y-auto p-6">
      <Outlet /> {/* Child pages render here */}
    </main>
  </div>
  <StudySyncFAB /> {/* Floating Agent (keep persistent) */}
</div>
```

### B. AdminLayout.jsx

**Purpose**: Shared layout for all admin/faculty pages  
**Source**: Extract from Faculty & Admin Hub (nexus-hub)

**Structure**:

```jsx
<div className="flex min-h-screen bg-[#0F172A]">
  <AdminSidebar /> {/* Fixed Left */}
  <main className="flex-1 overflow-y-auto p-6">
    <AdminHeader />
    <Outlet /> {/* Child pages render here */}
  </main>
  <NotificationToast /> {/* Mock System Notification */}
</div>
```

---

## 4. Design Tokens (Tailwind Config)

```javascript
export default {
  theme: {
    extend: {
      colors: {
        background: "#0F172A", // Deep Slate
        surface: "#1E293B", // Card Background
        primary: {
          DEFAULT: "#B91C1C", // IMDR Red
          hover: "#991B1B",
        },
        secondary: "#0EA5E9", // Student Blue
        success: "#10B981", // Green indicators
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
};
```

---

## 5. Demo Logic (Hardcoded - No Backend)

### Login Flow

- **Student Login** → Navigate to `/student`
- **Faculty Login** → Navigate to `/admin`

### Navigation

- All Sidebar items use `<Link to="/...">` from react-router-dom
- No API calls, all data is mocked/hardcoded

### Persistent Agents

- **Student Pages**: StudySync Copilot chat bubble appears on all student routes
- **Admin Pages**: Hot Lead toast notification triggers once on dashboard load

---

## 6. Cloned Repositories Analysis

### Repository Status

✅ **nexus-login-gateway** - COMPLETE (Login UI + Student Dashboard Template) ✅
**forge-editor** - COMPLETE (ProfileForge Resume Builder) ✅
**ai-interview-stage** - COMPLETE (PlacePrep AI + CaseCracker) ✅
**nexus-hub** - COMPLETE (Admin Dashboard + AdmitFlow + ContentCraft)

### Detailed Component Inventory

#### A. nexus-login-gateway (Login + Student Dashboard Template)

**Key Components:**

- `src/pages/Login.tsx` - Twin-gate login with portal toggle
- `src/pages/Dashboard.tsx` - Student dashboard layout with widgets
- `src/components/AppSidebar.tsx` - Navigation sidebar
- `src/components/dashboard/FloatingChatBot.tsx` - StudySync Copilot (persistent
  agent)
- `src/components/dashboard/HeroWidget.tsx` - Dashboard hero section
- `src/components/dashboard/ActiveToolWidget.tsx` - Active tool display
- `src/components/dashboard/QuickActionsWidget.tsx` - Quick actions
- `src/components/dashboard/MarketWatchWidget.tsx` - Market watch widget

**Theme:**

- Background: `#0F172A` (222 47% 11%)
- Primary: `#B91C1C` (0 75% 42%) - IMDR Red ✅
- Uses glass-effect, glow-effect utilities
- Custom animations: gradient-shift, fade-in, scale-in

**Routing:**

- Currently routes to `/dashboard` after login
- Sidebar has: Dashboard, PlacePrep AI, CaseCracker, ProfileForge, Schedule

#### B. forge-editor (ProfileForge)

**Key Components:**

- `src/pages/Index.tsx` - Main resume editor page
- `src/components/Sidebar.tsx` - Document library sidebar
- `src/components/ChatArea.tsx` - AI chat interface
- `src/components/ResumeEditor.tsx` - Resume editing interface
- `src/components/ResumePreview.tsx` - Live preview
- `src/components/ATSScoreometer.tsx` - ATS score gauge
- `src/components/TopBar.tsx` - Top navigation bar
- `src/components/WelcomeScreen.tsx` - Welcome/onboarding

**Theme:**

- Background: `#0F172A` (222 47% 11%) ✅
- Primary: `#B91C1C` (0 75% 42%) - IMDR Red ✅
- Additional: editor-bg, preview-bg, gauge colors

**Structure:**

- Split-screen layout: Sidebar + Chat/Editor area
- Document management with upload functionality
- AI-powered suggestions and chat

#### C. ai-interview-stage (PlacePrep AI + CaseCracker)

**Key Components:**

**PlacePrep AI (Interview Components):**

- `src/components/interview/VideoFrame.tsx` - Video display with face mesh
- `src/components/interview/AIInterviewer.tsx` - AI interviewer panel
- `src/components/interview/AnalyticsSidebar.tsx` - Real-time analytics
- `src/components/interview/ControlBar.tsx` - Recording controls
- `src/components/interview/LiveTranscript.tsx` - Live transcription
- `src/components/interview/VoiceWaveform.tsx` - Audio visualization
- `src/components/interview/MetricCard.tsx` - Performance metrics
- `src/components/interview/RecordingStatus.tsx` - Recording indicator
- `src/components/interview/FaceMeshOverlay.tsx` - Face tracking overlay

**CaseCracker (Case Study Components):**

- `src/pages/Index.tsx` - Main case study page (split-screen)
- `src/components/case-study/CaseHeader.tsx` - Case title and difficulty
- `src/components/case-study/CaseDossier.tsx` - Case information panel
- `src/components/case-study/SolutionWorkspace.tsx` - Solution editor
- `src/components/case-study/AICoPilot.tsx` - AI assistance panel
- `src/components/case-study/EditorArea.tsx` - Text editor
- `src/components/case-study/FrameworkSelector.tsx` - Framework selection
- `src/components/case-study/StepTracker.tsx` - Progress tracker

**Theme:**

- Background: `#0F172A` ✅
- Primary: `#B91C1C` (IMDR Red) ✅
- Uses framer-motion for animations

**Structure:**

- PlacePrep: Video interview simulation with real-time analytics
- CaseCracker: Split-screen case study solver with AI copilot

#### D. nexus-hub (Admin Dashboard + Tools)

**Key Components:**

**Admin Dashboard:**

- `src/pages/Index.tsx` - Main admin dashboard
- `src/components/DashboardSidebar.tsx` - Admin navigation
- `src/components/DashboardHeader.tsx` - Admin header
- `src/components/StatsCard.tsx` - Statistics display
- `src/components/DepartmentToolCard.tsx` - Tool cards
- `src/components/NotificationToast.tsx` - Hot lead notifications

**AdmitFlow (CRM/Kanban):**

- `src/pages/AdmitFlow.tsx` - CRM page with Kanban board
- `src/components/admitflow/KanbanColumn.tsx` - Kanban columns
- `src/components/admitflow/LeadCard.tsx` - Lead cards
- `src/components/admitflow/ChatMessage.tsx` - Chat interface

**ContentCraft (Marketing):**

- `src/pages/ContentCraft.tsx` - Marketing content generator
- `src/components/contentcraft/CampaignSettings.tsx` - Campaign settings
- `src/components/contentcraft/InstagramCard.tsx` - Instagram preview
- `src/components/contentcraft/EmailCard.tsx` - Email preview

**Theme:**

- Background: `#0F172A` ✅
- Primary: `#B91C1C` (IMDR Red) ✅
- Consistent with other repos

**Structure:**

- Admin dashboard with stats and tool cards
- AdmitFlow: Kanban-style CRM with chat
- ContentCraft: Split-screen content generator with live preview

---

## 7. Integration Strategy

### Phase 1: Setup Base Project

1. Initialize new Vite + React + TypeScript project
2. Install dependencies: react-router-dom, tailwind, shadcn/ui
3. Configure Tailwind with IMDR theme colors
4. Set up routing structure

### Phase 2: Extract & Integrate Login

**Source:** `nexus-login-gateway/src/pages/Login.tsx` **Target:**
`src/pages/Login.tsx` **Changes Needed:**

- Update navigation paths (Student → `/student`, Faculty → `/admin`)
- Keep all animations and styling intact

### Phase 3: Create Student Layout

**Source:** `nexus-login-gateway/src/pages/Dashboard.tsx` + `AppSidebar.tsx`
**Target:** `src/components/layouts/StudentLayout.tsx` **Extract:**

- AppSidebar → StudentSidebar (update routes)
- Top bar with search and notifications
- FloatingChatBot (StudySync Copilot) - keep persistent **Structure:**

```tsx
<SidebarProvider>
  <StudentSidebar />
  <main>
    <TopBar />
    <Outlet /> {/* Child routes render here */}
  </main>
  <FloatingChatBot />
</SidebarProvider>
```

### Phase 4: Create Student Dashboard

**Source:** `nexus-login-gateway/src/pages/Dashboard.tsx` **Target:**
`src/pages/student/Dashboard.tsx` **Extract:**

- HeroWidget, ActiveToolWidget, QuickActionsWidget, MarketWatchWidget
- Remove layout wrapper (will be in StudentLayout)

### Phase 5: Integrate ProfileForge

**Source:** `forge-editor/src/pages/Index.tsx` + components **Target:**
`src/pages/student/ProfileForge.tsx` **Copy:**

- All components from `forge-editor/src/components/`
- Maintain split-screen layout
- Remove TopBar (will use StudentLayout's TopBar)
- Keep Sidebar as part of ProfileForge page

### Phase 6: Integrate PlacePrep

**Source:** `ai-interview-stage/src/components/interview/` **Target:**
`src/pages/student/PlacePrep.tsx` **Copy:**

- All interview components from `ai-interview-stage/src/components/interview/`
- Create PlacePrep page combining VideoFrame, AIInterviewer, AnalyticsSidebar,
  ControlBar
- Keep framer-motion animations
- Integrate with StudentLayout

### Phase 7: Integrate CaseCracker

**Source:** `ai-interview-stage/src/components/case-study/` +
`src/pages/Index.tsx` **Target:** `src/pages/student/CaseCracker.tsx` **Copy:**

- All case-study components from `ai-interview-stage/src/components/case-study/`
- Adapt Index.tsx as CaseCracker.tsx
- Keep split-screen layout (CaseDossier + SolutionWorkspace)
- Integrate with StudentLayout

### Phase 8: Create DocuMind (New - Only Missing Component)

**Target:** `src/pages/student/DocuMind.tsx` **Requirements:**

- Document upload interface
- Research display area
- AI insights panel
- Search functionality

### Phase 9: Create Admin Layout

**Source:** `nexus-hub/src/components/DashboardSidebar.tsx` +
`DashboardHeader.tsx` **Target:** `src/components/layouts/AdminLayout.tsx`
**Extract:**

- DashboardSidebar → AdminSidebar (update routes)
- DashboardHeader → AdminHeader
- NotificationToast (keep persistent) **Structure:**

```tsx
<SidebarProvider>
  <AdminSidebar />
  <main>
    <AdminHeader />
    <Outlet />
  </main>
  <NotificationToast />
</SidebarProvider>
```

### Phase 10: Integrate Admin Dashboard

**Source:** `nexus-hub/src/pages/Index.tsx` **Target:**
`src/pages/admin/Dashboard.tsx` **Copy:**

- StatsCard components
- DepartmentToolCard components
- Update navigation links to use react-router

### Phase 11: Integrate AdmitFlow

**Source:** `nexus-hub/src/pages/AdmitFlow.tsx` + components **Target:**
`src/pages/admin/AdmitFlow.tsx` **Copy:**

- All admitflow components
- KanbanColumn, LeadCard, ChatMessage
- Keep Kanban board layout

### Phase 12: Integrate ContentCraft

**Source:** `nexus-hub/src/pages/ContentCraft.tsx` + components **Target:**
`src/pages/admin/ContentCraft.tsx` **Copy:**

- All contentcraft components
- CampaignSettings, InstagramCard, EmailCard
- Keep split-screen layout

---

## 8. File Mapping Reference

### From nexus-login-gateway → Integrated App

| Source File                                    | Target File                                  | Notes                           |
| ---------------------------------------------- | -------------------------------------------- | ------------------------------- |
| `src/pages/Login.tsx`                          | `src/pages/Login.tsx`                        | Update navigation paths         |
| `src/pages/Dashboard.tsx`                      | `src/pages/student/Dashboard.tsx`            | Extract layout to StudentLayout |
| `src/components/AppSidebar.tsx`                | `src/components/layouts/StudentSidebar.tsx`  | Update routes, rename           |
| `src/components/dashboard/FloatingChatBot.tsx` | `src/components/student/FloatingChatBot.tsx` | Keep in StudentLayout           |
| `src/components/dashboard/*.tsx`               | `src/components/student/widgets/*.tsx`       | Dashboard widgets               |
| `src/components/ui/*`                          | `src/components/ui/*`                        | Copy all UI components          |
| `src/index.css`                                | `src/index.css`                              | Merge theme variables           |
| `tailwind.config.ts`                           | `tailwind.config.ts`                         | Merge configurations            |

### From forge-editor → Integrated App

| Source File                         | Target File                                       | Notes                      |
| ----------------------------------- | ------------------------------------------------- | -------------------------- |
| `src/pages/Index.tsx`               | `src/pages/student/ProfileForge.tsx`              | Remove outer layout        |
| `src/components/Sidebar.tsx`        | `src/components/profileforge/DocumentSidebar.tsx` | Rename to avoid conflict   |
| `src/components/ChatArea.tsx`       | `src/components/profileforge/ChatArea.tsx`        | Keep as-is                 |
| `src/components/ResumeEditor.tsx`   | `src/components/profileforge/ResumeEditor.tsx`    | Keep as-is                 |
| `src/components/ResumePreview.tsx`  | `src/components/profileforge/ResumePreview.tsx`   | Keep as-is                 |
| `src/components/ATSScoreometer.tsx` | `src/components/profileforge/ATSScoreometer.tsx`  | Keep as-is                 |
| `src/components/TopBar.tsx`         | ❌ Skip                                           | Use StudentLayout's TopBar |
| `src/components/ui/*`               | `src/components/ui/*`                             | Merge with existing        |

### From ai-interview-stage → Integrated App

| Source File                   | Target File                         | Notes                     |
| ----------------------------- | ----------------------------------- | ------------------------- |
| `src/components/interview/*`  | `src/components/placeprep/*`        | All interview components  |
| `src/components/case-study/*` | `src/components/casecracker/*`      | All case study components |
| `src/pages/Index.tsx`         | `src/pages/student/CaseCracker.tsx` | Adapt for routing         |
| `src/components/ui/*`         | `src/components/ui/*`               | Merge with existing       |

### From nexus-hub → Integrated App

| Source File                             | Target File                                   | Notes                         |
| --------------------------------------- | --------------------------------------------- | ----------------------------- |
| `src/pages/Index.tsx`                   | `src/pages/admin/Dashboard.tsx`               | Extract layout to AdminLayout |
| `src/pages/AdmitFlow.tsx`               | `src/pages/admin/AdmitFlow.tsx`               | Remove layout wrapper         |
| `src/pages/ContentCraft.tsx`            | `src/pages/admin/ContentCraft.tsx`            | Remove layout wrapper         |
| `src/components/DashboardSidebar.tsx`   | `src/components/layouts/AdminSidebar.tsx`     | Update routes, rename         |
| `src/components/DashboardHeader.tsx`    | `src/components/layouts/AdminHeader.tsx`      | Keep in AdminLayout           |
| `src/components/NotificationToast.tsx`  | `src/components/admin/NotificationToast.tsx`  | Keep in AdminLayout           |
| `src/components/StatsCard.tsx`          | `src/components/admin/StatsCard.tsx`          | Dashboard widget              |
| `src/components/DepartmentToolCard.tsx` | `src/components/admin/DepartmentToolCard.tsx` | Dashboard widget              |
| `src/components/admitflow/*`            | `src/components/admitflow/*`                  | All AdmitFlow components      |
| `src/components/contentcraft/*`         | `src/components/contentcraft/*`               | All ContentCraft components   |
| `src/components/ui/*`                   | `src/components/ui/*`                         | Merge with existing           |

---

## 9. Routing Structure

```
/                           → Login.tsx (Full screen) ✅
/student                    → StudentLayout ✅
  ├── /student              → Dashboard.tsx ✅
  ├── /student/placeprep    → PlacePrep.tsx ✅ (From ai-interview-stage)
  ├── /student/casecracker  → CaseCracker.tsx ✅ (From ai-interview-stage)
  ├── /student/profileforge → ProfileForge.tsx ✅ (From forge-editor)
  └── /student/documind     → DocuMind.tsx ⚠️ (Need to create)
/admin                      → AdminLayout ✅
  ├── /admin                → AdminDashboard.tsx ✅ (From nexus-hub)
  ├── /admin/admit-flow     → AdmitFlow.tsx ✅ (From nexus-hub)
  └── /admin/content-craft  → ContentCraft.tsx ✅ (From nexus-hub)
```

---

## 10. Theme Consolidation

Both repositories use the same IMDR theme:

- ✅ Background: `#0F172A` (222 47% 11%)
- ✅ Primary: `#B91C1C` (0 75% 42%) - IMDR Red
- ✅ Card: `#1E293B` (217 33% 17%)
- ✅ Inter font family

**Additional utilities to preserve:**

- `.glass-effect` - Glassmorphism backdrop
- `.glow-effect` - Primary color glow
- `.input-glow` - Input focus glow
- Animations: gradient-shift, fade-in, scale-in

---

## 11. Integration Checklist

- [x] Clone all 4 repositories
- [x] Analyze component structure in each repo
- [ ] Initialize new Vite + React + TypeScript project
- [ ] Set up routing with react-router-dom
- [ ] Configure Tailwind with IMDR theme
- [ ] Install framer-motion for animations
- [ ] Copy and merge UI components from all repos
- [ ] Integrate Login page (nexus-login-gateway)
- [ ] Create StudentLayout with extracted components
- [ ] Create Student Dashboard (nexus-login-gateway)
- [ ] Integrate ProfileForge (forge-editor)
- [ ] Integrate PlacePrep (ai-interview-stage)
- [ ] Integrate CaseCracker (ai-interview-stage)
- [ ] Create DocuMind page ⚠️ (ONLY MISSING COMPONENT)
- [ ] Create AdminLayout (nexus-hub)
- [ ] Integrate Admin Dashboard (nexus-hub)
- [ ] Integrate AdmitFlow (nexus-hub)
- [ ] Integrate ContentCraft (nexus-hub)
- [ ] Test all navigation flows
- [ ] Verify persistent agents (FloatingChatBot, NotificationToast)

---

## 12. Next Immediate Steps

1. ✅ Clone repositories
2. ✅ Analyze component structure
3. **Initialize integrated project structure**
4. **Copy UI components and establish base theme**
5. **Set up routing**
6. **Integrate Login and Dashboard**
7. **Integrate ProfileForge**
8. **Create missing pages**
