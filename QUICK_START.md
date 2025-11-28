# IMDR NEXUS - Quick Start Guide

## 🎯 Goal

Integrate UI components from 4 repositories into a unified IMDR Nexus
application with proper routing and layouts.

---

## 📋 What's Available

### ✅ Ready to Use (Just Copy & Integrate)

1. **Login Page** - `nexus-login-gateway/src/pages/Login.tsx`
2. **Student Dashboard** - `nexus-login-gateway/src/pages/Dashboard.tsx`
3. **ProfileForge** - `forge-editor/src/pages/Index.tsx` + components
4. **FloatingChatBot** -
   `nexus-login-gateway/src/components/dashboard/FloatingChatBot.tsx`
5. **UI Components** - Full shadcn/ui library in both repos
6. **Theme** - IMDR colors already configured

### ⚠️ Need to Create

1. PlacePrep (video interview UI)
2. CaseCracker (case analysis UI)
3. DocuMind (research tool UI)
4. Admin Dashboard
5. AdmitFlow (CRM)
6. ContentCraft (marketing)

---

## 🚀 Sprint-Based Integration Plan

### **Sprint 1: Foundation** (Estimated: 2-3 hours)

**Objective**: Get login → student dashboard working

#### Step 1.1: Initialize Project

```bash
# Create new Vite project
npm create vite@latest imdr-nexus -- --template react-ts
cd imdr-nexus

# Install dependencies
npm install
npm install react-router-dom
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Install shadcn/ui CLI
npm install -D @types/node
```

#### Step 1.2: Configure Tailwind

Copy `tailwind.config.ts` from `nexus-login-gateway` Copy `src/index.css` from
`nexus-login-gateway`

#### Step 1.3: Copy UI Components

```bash
# Copy entire UI component library
cp -r ../cloned-repos/nexus-login-gateway/src/components/ui ./src/components/
cp -r ../cloned-repos/nexus-login-gateway/src/lib ./src/
cp -r ../cloned-repos/nexus-login-gateway/src/hooks ./src/
```

#### Step 1.4: Set Up Routing

Create `src/App.tsx`:

```tsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import StudentLayout from "./components/layouts/StudentLayout";
import StudentDashboard from "./pages/student/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/student" element={<StudentLayout />}>
          <Route index element={<StudentDashboard />} />
        </Route>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```

#### Step 1.5: Integrate Login

1. Copy `nexus-login-gateway/src/pages/Login.tsx` → `src/pages/Login.tsx`
2. Update navigation in `handleLogin`:
   ```tsx
   // Change from:
   navigate("/dashboard");
   // To:
   navigate(activePortal === "student" ? "/student" : "/admin");
   ```

#### Step 1.6: Create StudentLayout

1. Create `src/components/layouts/StudentLayout.tsx`
2. Extract layout structure from `nexus-login-gateway/src/pages/Dashboard.tsx`
3. Copy `AppSidebar.tsx` → `StudentSidebar.tsx` and update routes
4. Copy `FloatingChatBot.tsx` to persist across pages

#### Step 1.7: Create Student Dashboard

1. Copy `nexus-login-gateway/src/pages/Dashboard.tsx` →
   `src/pages/student/Dashboard.tsx`
2. Remove layout wrapper (TopBar, Sidebar) - now in StudentLayout
3. Keep only widget content
4. Copy all widget components to `src/components/student/widgets/`

**✅ Sprint 1 Complete**: Login → Student Dashboard working

---

### **Sprint 2: ProfileForge** (Estimated: 1-2 hours)

**Objective**: Add resume builder functionality

#### Step 2.1: Copy ProfileForge Components

```bash
# Copy all ProfileForge components
cp -r ../cloned-repos/forge-editor/src/components/*.tsx ./src/components/profileforge/

# Rename Sidebar to avoid conflict
mv ./src/components/profileforge/Sidebar.tsx ./src/components/profileforge/DocumentSidebar.tsx
```

#### Step 2.2: Create ProfileForge Page

1. Copy `forge-editor/src/pages/Index.tsx` →
   `src/pages/student/ProfileForge.tsx`
2. Update imports to use `DocumentSidebar` instead of `Sidebar`
3. Remove `TopBar` component (use StudentLayout's TopBar)

#### Step 2.3: Add Route

Update `App.tsx`:

```tsx
<Route path="/student" element={<StudentLayout />}>
  <Route index element={<StudentDashboard />} />
  <Route path="profileforge" element={<ProfileForge />} />
</Route>
```

#### Step 2.4: Update Sidebar Navigation

In `StudentSidebar.tsx`, ensure ProfileForge link points to
`/student/profileforge`

**✅ Sprint 2 Complete**: ProfileForge integrated and accessible

---

### **Sprint 3: Missing Student Tools** (Estimated: 3-4 hours)

**Objective**: Create PlacePrep, CaseCracker, DocuMind

#### Step 3.1: Create PlacePrep

Create `src/pages/student/PlacePrep.tsx` with:

- Mock video interface
- Question display
- Recording controls
- AI feedback panel

#### Step 3.2: Create CaseCracker

Create `src/pages/student/CaseCracker.tsx` with:

- Split-screen layout
- Case study display
- Analysis input area
- AI suggestions

#### Step 3.3: Create DocuMind

Create `src/pages/student/DocuMind.tsx` with:

- Document upload
- Research interface
- AI-powered insights

#### Step 3.4: Add Routes

```tsx
<Route path="/student" element={<StudentLayout />}>
  <Route index element={<StudentDashboard />} />
  <Route path="profileforge" element={<ProfileForge />} />
  <Route path="placeprep" element={<PlacePrep />} />
  <Route path="casecracker" element={<CaseCracker />} />
  <Route path="documind" element={<DocuMind />} />
</Route>
```

**✅ Sprint 3 Complete**: All student tools available

---

### **Sprint 4: Admin Portal** (Estimated: 3-4 hours)

**Objective**: Build admin/faculty section

#### Step 4.1: Create AdminLayout

Similar to StudentLayout but with:

- Different sidebar navigation
- Admin header
- NotificationToast component

#### Step 4.2: Create Admin Pages

- `src/pages/admin/Dashboard.tsx`
- `src/pages/admin/AdmitFlow.tsx` (CRM/Kanban)
- `src/pages/admin/ContentCraft.tsx` (Marketing)

#### Step 4.3: Add Admin Routes

```tsx
<Route path="/admin" element={<AdminLayout />}>
  <Route index element={<AdminDashboard />} />
  <Route path="admit-flow" element={<AdmitFlow />} />
  <Route path="content-craft" element={<ContentCraft />} />
</Route>
```

**✅ Sprint 4 Complete**: Full application ready

---

## 🎨 Design Consistency Checklist

- [ ] All pages use `#0F172A` background
- [ ] All primary actions use `#B91C1C` (IMDR Red)
- [ ] All text uses Inter font
- [ ] Glass effect applied to cards/modals
- [ ] Glow effect on primary buttons
- [ ] Consistent spacing (p-6 for main content)
- [ ] FloatingChatBot visible on all student pages
- [ ] NotificationToast visible on admin pages

---

## 🧪 Testing Checklist

- [ ] Login redirects to correct portal (student/admin)
- [ ] All sidebar links navigate correctly
- [ ] FloatingChatBot persists across student pages
- [ ] ProfileForge loads without layout conflicts
- [ ] All new pages render without errors
- [ ] Theme is consistent across all pages
- [ ] Responsive design works on mobile

---

## 📝 Notes

- **No Backend**: All data is hardcoded/mocked
- **UI Only**: Focus on visual integration and navigation
- **Reusable Components**: Maximize component reuse from cloned repos
- **Consistent Theme**: IMDR branding throughout

---

## 🆘 Troubleshooting

**Issue**: Component import errors **Fix**: Check that UI components are copied
to `src/components/ui/`

**Issue**: Routing not working **Fix**: Ensure `BrowserRouter` wraps entire app
in `main.tsx`

**Issue**: Theme not applying **Fix**: Verify `index.css` is imported in
`main.tsx`

**Issue**: Sidebar conflicts **Fix**: Rename forge-editor's Sidebar to
DocumentSidebar
