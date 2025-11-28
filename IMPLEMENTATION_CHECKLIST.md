# IMDR NEXUS - Implementation Checklist

Use this checklist to track your integration progress.

---

## 📋 Sprint 1: Foundation

### Project Setup

- [ ] Create Vite project:
      `npm create vite@latest imdr-nexus -- --template react-ts`
- [ ] Install dependencies: `npm install`
- [ ] Install React Router: `npm install react-router-dom`
- [ ] Install Tailwind: `npm install -D tailwindcss postcss autoprefixer`
- [ ] Initialize Tailwind: `npx tailwindcss init -p`
- [ ] Install Node types: `npm install -D @types/node`

### Theme Configuration

- [ ] Copy `tailwind.config.ts` from `nexus-login-gateway`
- [ ] Copy `src/index.css` from `nexus-login-gateway`
- [ ] Update `main.tsx` to import `index.css`
- [ ] Test theme by running dev server

### UI Components

- [ ] Copy `src/components/ui/` from `nexus-login-gateway`
- [ ] Copy `src/lib/` from `nexus-login-gateway`
- [ ] Copy `src/hooks/` from `nexus-login-gateway`
- [ ] Update `tsconfig.json` for path aliases (`@/`)
- [ ] Test UI components import

### Routing Setup

- [ ] Create `src/App.tsx` with BrowserRouter
- [ ] Set up basic routes (/, /student, /admin)
- [ ] Create 404 redirect
- [ ] Test routing in browser

### Login Page

- [ ] Create `src/pages/` directory
- [ ] Copy `Login.tsx` from `nexus-login-gateway/src/pages/`
- [ ] Update `handleLogin` navigation logic
  - Student → `/student`
  - Faculty → `/admin`
- [ ] Test login page renders
- [ ] Test portal toggle works
- [ ] Test navigation to student/admin

### StudentLayout

- [ ] Create `src/components/layouts/` directory
- [ ] Create `StudentLayout.tsx`
- [ ] Copy sidebar structure from `Dashboard.tsx`
- [ ] Create `StudentSidebar.tsx` (from `AppSidebar.tsx`)
- [ ] Update sidebar routes:
  - Dashboard → `/student`
  - PlacePrep → `/student/placeprep`
  - CaseCracker → `/student/casecracker`
  - ProfileForge → `/student/profileforge`
  - DocuMind → `/student/documind`
- [ ] Copy `FloatingChatBot.tsx` to `src/components/student/`
- [ ] Add FloatingChatBot to StudentLayout
- [ ] Add TopBar to StudentLayout
- [ ] Add `<Outlet />` for child routes
- [ ] Test StudentLayout renders

### Student Dashboard

- [ ] Create `src/pages/student/` directory
- [ ] Copy `Dashboard.tsx` from `nexus-login-gateway`
- [ ] Remove layout wrapper (keep only content)
- [ ] Create `src/components/student/widgets/` directory
- [ ] Copy all widget components:
  - [ ] HeroWidget.tsx
  - [ ] ActiveToolWidget.tsx
  - [ ] QuickActionsWidget.tsx
  - [ ] MarketWatchWidget.tsx
- [ ] Test dashboard renders in StudentLayout
- [ ] Test FloatingChatBot appears
- [ ] Test sidebar navigation

### Sprint 1 Verification

- [ ] Login page loads at `/`
- [ ] Can toggle between Student/Faculty portals
- [ ] Student login navigates to `/student`
- [ ] Student dashboard displays with widgets
- [ ] Sidebar navigation is visible
- [ ] FloatingChatBot is visible and functional
- [ ] TopBar with search is visible
- [ ] Theme colors are correct (IMDR Red + Dark Slate)

---

## 📋 Sprint 2: ProfileForge

### Component Copy

- [ ] Create `src/components/profileforge/` directory
- [ ] Copy all components from `forge-editor/src/components/`:
  - [ ] ChatArea.tsx
  - [ ] ChatInput.tsx
  - [ ] ChatMessages.tsx
  - [ ] ResumeEditor.tsx
  - [ ] ResumePreview.tsx
  - [ ] ATSScoreometer.tsx
  - [ ] SourceCard.tsx
  - [ ] SuggestionCard.tsx
  - [ ] WelcomeScreen.tsx
- [ ] Copy `Sidebar.tsx` as `DocumentSidebar.tsx`
- [ ] Update imports in all copied components

### ProfileForge Page

- [ ] Copy `Index.tsx` from `forge-editor/src/pages/`
- [ ] Save as `src/pages/student/ProfileForge.tsx`
- [ ] Update import: `Sidebar` → `DocumentSidebar`
- [ ] Remove TopBar component (use StudentLayout's)
- [ ] Update component imports to use `@/components/profileforge/`

### Routing

- [ ] Add ProfileForge route to App.tsx
- [ ] Test route: `/student/profileforge`
- [ ] Update StudentSidebar link

### Sprint 2 Verification

- [ ] ProfileForge loads at `/student/profileforge`
- [ ] Document sidebar is visible
- [ ] Chat area is functional
- [ ] Resume editor/preview works
- [ ] ATS Scoreometer displays
- [ ] FloatingChatBot still visible
- [ ] Can navigate back to dashboard

---

## 📋 Sprint 3: Missing Student Tools

### PlacePrep Page

- [ ] Create `src/components/placeprep/` directory
- [ ] Copy all interview components from
      `ai-interview-stage/src/components/interview/`:
  - [ ] VideoFrame.tsx
  - [ ] AIInterviewer.tsx
  - [ ] AnalyticsSidebar.tsx
  - [ ] ControlBar.tsx
  - [ ] LiveTranscript.tsx
  - [ ] VoiceWaveform.tsx
  - [ ] MetricCard.tsx
  - [ ] RecordingStatus.tsx
  - [ ] FaceMeshOverlay.tsx
- [ ] Copy student-interview.jpg asset
- [ ] Create `src/pages/student/PlacePrep.tsx` combining components
- [ ] Add route to App.tsx
- [ ] Update StudentSidebar link
- [ ] Test page renders and navigation works

### CaseCracker Page

- [ ] Create `src/components/casecracker/` directory
- [ ] Copy all case-study components from
      `ai-interview-stage/src/components/case-study/`:
  - [ ] CaseHeader.tsx
  - [ ] CaseDossier.tsx
  - [ ] SolutionWorkspace.tsx
  - [ ] AICoPilot.tsx
  - [ ] EditorArea.tsx
  - [ ] FrameworkSelector.tsx
  - [ ] StepTracker.tsx
- [ ] Copy `ai-interview-stage/src/pages/Index.tsx` as `CaseCracker.tsx`
- [ ] Update imports to use new component paths
- [ ] Add route to App.tsx
- [ ] Update StudentSidebar link
- [ ] Test page renders and navigation works

### DocuMind Page ⚠️ (ONLY COMPONENT TO CREATE FROM SCRATCH)

- [ ] Create `src/pages/student/DocuMind.tsx`
- [ ] Add document upload interface (similar to ProfileForge's DocumentSidebar)
- [ ] Add research display area (split-screen layout)
- [ ] Add AI insights panel (similar to AICoPilot from CaseCracker)
- [ ] Add search functionality
- [ ] Use IMDR theme colors and glass-effect
- [ ] Add route to App.tsx
- [ ] Update StudentSidebar link
- [ ] Test page renders and navigation works

### Sprint 3 Verification

- [ ] All 5 student tools accessible from sidebar
- [ ] Each page has consistent IMDR theme
- [ ] FloatingChatBot visible on all pages
- [ ] Navigation between pages works smoothly
- [ ] No console errors

---

## 📋 Sprint 4: Admin Portal

### AdminLayout

- [ ] Create `src/components/layouts/AdminLayout.tsx`
- [ ] Copy `DashboardSidebar.tsx` from `nexus-hub` as `AdminSidebar.tsx`
- [ ] Copy `DashboardHeader.tsx` from `nexus-hub` as `AdminHeader.tsx`
- [ ] Copy `NotificationToast.tsx` from `nexus-hub`
- [ ] Update sidebar routes to `/admin/*` pattern
- [ ] Add NotificationToast to AdminLayout
- [ ] Add `<Outlet />` for child routes
- [ ] Test AdminLayout renders

### Admin Dashboard

- [ ] Create `src/pages/admin/` directory
- [ ] Copy `nexus-hub/src/pages/Index.tsx` as `Dashboard.tsx`
- [ ] Copy `StatsCard.tsx` component
- [ ] Copy `DepartmentToolCard.tsx` component
- [ ] Remove layout wrapper (use AdminLayout)
- [ ] Update navigation to use react-router `<Link>`
- [ ] Add route to App.tsx
- [ ] Test dashboard renders

### AdmitFlow Page

- [ ] Create `src/components/admitflow/` directory
- [ ] Copy all admitflow components from `nexus-hub/src/components/admitflow/`:
  - [ ] KanbanColumn.tsx
  - [ ] LeadCard.tsx
  - [ ] ChatMessage.tsx
- [ ] Copy `nexus-hub/src/pages/AdmitFlow.tsx`
- [ ] Remove layout wrapper (use AdminLayout)
- [ ] Add route to App.tsx
- [ ] Update AdminSidebar link
- [ ] Test page renders

### ContentCraft Page

- [ ] Create `src/components/contentcraft/` directory
- [ ] Copy all contentcraft components from
      `nexus-hub/src/components/contentcraft/`:
  - [ ] CampaignSettings.tsx
  - [ ] InstagramCard.tsx
  - [ ] EmailCard.tsx
- [ ] Copy `nexus-hub/src/pages/ContentCraft.tsx`
- [ ] Remove layout wrapper (use AdminLayout)
- [ ] Add route to App.tsx
- [ ] Update AdminSidebar link
- [ ] Test page renders

### Login Integration

- [ ] Update Login.tsx to route faculty to `/admin`
- [ ] Test faculty login navigation

### Sprint 4 Verification

- [ ] Faculty login navigates to `/admin`
- [ ] Admin dashboard displays
- [ ] AdminSidebar navigation works
- [ ] NotificationToast appears
- [ ] All 3 admin tools accessible
- [ ] Theme consistent with student portal
- [ ] Can log out and switch portals

---

## 🎨 Final Polish

### Theme Consistency

- [ ] All pages use `#0F172A` background
- [ ] All primary buttons use `#B91C1C`
- [ ] All text uses Inter font
- [ ] Glass effect applied consistently
- [ ] Glow effect on primary actions
- [ ] Animations work smoothly

### Responsive Design

- [ ] Test on desktop (1920x1080)
- [ ] Test on laptop (1366x768)
- [ ] Test on tablet (768px)
- [ ] Test on mobile (375px)
- [ ] Sidebar collapses on mobile
- [ ] Content is readable on all sizes

### Navigation

- [ ] All sidebar links work
- [ ] Browser back/forward works
- [ ] Direct URL access works
- [ ] 404 redirects to login
- [ ] No broken links

### Performance

- [ ] No console errors
- [ ] No console warnings
- [ ] Fast page transitions
- [ ] Smooth animations
- [ ] No layout shifts

---

## ✅ Final Acceptance Criteria

- [ ] Login page works for both portals
- [ ] Student portal has 5 working tools
- [ ] Admin portal has 3 working tools
- [ ] FloatingChatBot persists on student pages
- [ ] NotificationToast appears on admin pages
- [ ] Theme is consistent throughout
- [ ] Navigation is smooth and intuitive
- [ ] No errors in console
- [ ] Responsive on all screen sizes
- [ ] Ready for demo/presentation

---

**Congratulations!** 🎉 Your IMDR Nexus integration is complete!
