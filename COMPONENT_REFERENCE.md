# IMDR NEXUS - Component Reference Guide

## 🗺️ Visual Component Mapping

### Login Flow

```
┌─────────────────────────────────────────┐
│         Login.tsx (Full Screen)         │
│  Source: nexus-login-gateway/Login.tsx  │
│                                         │
│  ┌─────────────┐  ┌─────────────┐     │
│  │   Student   │  │   Faculty   │     │
│  │   Portal    │  │  & Admin    │     │
│  └──────┬──────┘  └──────┬──────┘     │
│         │                 │             │
└─────────┼─────────────────┼─────────────┘
          │                 │
          ▼                 ▼
    /student            /admin
```

---

## 📱 Student Portal Structure

### StudentLayout (Wrapper for all student pages)

```
┌────────────────────────────────────────────────────────────┐
│                     StudentLayout.tsx                       │
│  Source: Extract from nexus-login-gateway/Dashboard.tsx    │
├──────────┬─────────────────────────────────────────────────┤
│          │  ┌──────────────────────────────────────────┐   │
│          │  │         TopBar (Search + Avatar)         │   │
│          │  ├──────────────────────────────────────────┤   │
│ Student  │  │                                          │   │
│ Sidebar  │  │          <Outlet />                      │   │
│          │  │     (Child pages render here)            │   │
│ - Dash   │  │                                          │   │
│ - Place  │  │                                          │   │
│ - Case   │  │                                          │   │
│ - Profile│  │                                          │   │
│ - DocuM  │  │                                          │   │
│          │  └──────────────────────────────────────────┘   │
└──────────┴─────────────────────────────────────────────────┘
                                    ┌──────────────────┐
                                    │ FloatingChatBot  │
                                    │ (StudySync)      │
                                    │ Persistent!      │
                                    └──────────────────┘
```

### Student Dashboard Page

```
┌─────────────────────────────────────────────────────────┐
│              Student Dashboard.tsx                       │
│  Source: nexus-login-gateway/Dashboard.tsx (content)    │
│                                                          │
│  ┌──────────────────┐  ┌──────────────────┐            │
│  │   HeroWidget     │  │ ActiveToolWidget │            │
│  │                  │  │                  │            │
│  └──────────────────┘  └──────────────────┘            │
│                                                          │
│  ┌──────────────────────────────────────────┐           │
│  │       QuickActionsWidget                 │           │
│  └──────────────────────────────────────────┘           │
│                                                          │
│  ┌──────────────────────────────────────────┐           │
│  │       MarketWatchWidget                  │           │
│  └──────────────────────────────────────────┘           │
└─────────────────────────────────────────────────────────┘
```

### ProfileForge Page

```
┌─────────────────────────────────────────────────────────┐
│              ProfileForge.tsx                            │
│  Source: forge-editor/Index.tsx                          │
│                                                          │
│  ┌──────────┬──────────────────────────────────────┐   │
│  │ Document │                                       │   │
│  │ Sidebar  │         ChatArea                     │   │
│  │          │    (or ResumeEditor + Preview)       │   │
│  │ - Upload │                                       │   │
│  │ - Docs   │                                       │   │
│  │   List   │                                       │   │
│  │          │                                       │   │
│  │          │  ┌─────────────────────────────┐     │   │
│  │          │  │   ATSScoreometer (Gauge)    │     │   │
│  │          │  └─────────────────────────────┘     │   │
│  └──────────┴──────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

### PlacePrep Page (To Be Created)

```
┌─────────────────────────────────────────────────────────┐
│              PlacePrep.tsx (NEW)                         │
│  Video Interview Simulation                              │
│                                                          │
│  ┌──────────────────────────────────────────┐           │
│  │      Video Preview / Recording           │           │
│  │      (Mock Camera Interface)             │           │
│  └──────────────────────────────────────────┘           │
│                                                          │
│  ┌──────────────────────────────────────────┐           │
│  │  Current Question Display                │           │
│  └──────────────────────────────────────────┘           │
│                                                          │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐                   │
│  │  Start  │ │  Pause  │ │  Next   │                   │
│  └─────────┘ └─────────┘ └─────────┘                   │
│                                                          │
│  ┌──────────────────────────────────────────┐           │
│  │  AI Feedback Panel                       │           │
│  └──────────────────────────────────────────┘           │
└─────────────────────────────────────────────────────────┘
```

---

## 🏢 Admin Portal Structure

### AdminLayout (To Be Created)

```
┌────────────────────────────────────────────────────────────┐
│                     AdminLayout.tsx                         │
├──────────┬─────────────────────────────────────────────────┤
│          │  ┌──────────────────────────────────────────┐   │
│          │  │         AdminHeader                      │   │
│          │  ├──────────────────────────────────────────┤   │
│  Admin   │  │                                          │   │
│ Sidebar  │  │          <Outlet />                      │   │
│          │  │     (Child pages render here)            │   │
│ - Dash   │  │                                          │   │
│ - Admit  │  │                                          │   │
│ - Content│  │                                          │   │
│          │  │                                          │   │
│          │  └──────────────────────────────────────────┘   │
└──────────┴─────────────────────────────────────────────────┘
                                    ┌──────────────────┐
                                    │ NotificationToast│
                                    │ (Hot Leads)      │
                                    └──────────────────┘
```

---

## 🎨 Shared Components

### UI Components (shadcn/ui)

Both repos have identical UI component libraries. Merge from either:

- Button, Input, Card, Avatar, Badge
- Dialog, Sheet, Popover, Tooltip
- Sidebar, Tabs, Accordion
- And 40+ more components

### Theme Utilities

```css
.glass-effect {
  /* Glassmorphism backdrop */
  background: rgba(card, 0.4);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.glow-effect {
  /* Primary color glow */
  box-shadow: 0 0 40px hsla(var(--primary), 0.3);
}

.input-glow:focus-within {
  /* Input focus glow */
  box-shadow: 0 0 0 2px hsla(var(--primary), 0.2);
}
```

---

## 📦 Component Dependencies

### From nexus-login-gateway

```
Login.tsx
  └─ ui/button, ui/input, ui/label

Dashboard.tsx
  ├─ AppSidebar
  │   └─ NavLink, ui/sidebar
  ├─ FloatingChatBot
  │   └─ ui/button, ui/input
  └─ Widgets
      ├─ HeroWidget
      ├─ ActiveToolWidget
      ├─ QuickActionsWidget
      └─ MarketWatchWidget
```

### From forge-editor

```
Index.tsx (ProfileForge)
  ├─ DocumentSidebar
  │   └─ ui/card, ui/button, ui/scroll-area
  ├─ ChatArea
  │   ├─ ChatMessages
  │   ├─ ChatInput
  │   └─ WelcomeScreen
  ├─ ResumeEditor
  ├─ ResumePreview
  └─ ATSScoreometer
```

---

## 🔄 Navigation Flow

```
Login (/)
  │
  ├─ Student Portal (/student)
  │   ├─ Dashboard (/student)
  │   ├─ PlacePrep (/student/placeprep)
  │   ├─ CaseCracker (/student/casecracker)
  │   ├─ ProfileForge (/student/profileforge)
  │   └─ DocuMind (/student/documind)
  │
  └─ Admin Portal (/admin)
      ├─ Dashboard (/admin)
      ├─ AdmitFlow (/admin/admit-flow)
      └─ ContentCraft (/admin/content-craft)
```

---

## ✅ Integration Priority

1. **High Priority** (Sprint 1-2)
   - ✅ Login
   - ✅ StudentLayout
   - ✅ Student Dashboard
   - ✅ ProfileForge

2. **Medium Priority** (Sprint 3)
   - ⚠️ PlacePrep (new)
   - ⚠️ CaseCracker (new)
   - ⚠️ DocuMind (new)

3. **Lower Priority** (Sprint 4)
   - ⚠️ AdminLayout (new)
   - ⚠️ Admin Dashboard (new)
   - ⚠️ AdmitFlow (new)
   - ⚠️ ContentCraft (new)
