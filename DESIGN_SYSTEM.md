# FrmX Design System
**Version 2.0 - Green-Tech SaaS Edition**

Complete design system for FrmX - A modern, high-contrast, data-focused agricultural trading platform.

---

## 🎨 Design Philosophy

FrmX follows a **Green-Tech SaaS aesthetic**:
- **Clean & Minimal**: White backgrounds, subtle borders, generous spacing
- **High Contrast**: Strong typography hierarchy, bold data displays
- **Data Confidence**: Monospace numbers, clear status indicators
- **Professional**: No beige, no soft tones—only crisp, modern UI
- **Accessible**: WCAG AA compliant contrast ratios

---

## 🌈 Color System

### Primary Colors

```css
/* FrmX Green - Primary Brand Color */
--frmx-green: #10B981        /* Emerald 500 */
--frmx-green-dark: #064E3B   /* Emerald 900 - Deep Green */
--frmx-green-light: #34D399  /* Emerald 400 */
```

**Usage:**
- Primary actions (buttons, links, active states)
- Success indicators
- Data highlights

**Tailwind Classes:**
```tsx
className="bg-frmx-green text-white"
className="text-frmx-green border-frmx-green"
className="hover:bg-frmx-green-dark"
```

### Background System

```css
/* Clean, modern backgrounds - NO BEIGE */
--bg-main: #FFFFFF           /* Pure white for main content */
--bg-panel: #F7F8F9          /* Light gray for sidebars/panels */
--bg-hover: #F5F5F5          /* Hover states */
```

**Usage Rules:**
- ✅ **Main content areas**: Always use `bg-bg-main` (white)
- ✅ **Sidebars/navigation**: Use `bg-bg-panel` (light gray #F7F8F9)
- ✅ **Hover states**: Use `bg-hover` or specific hover colors
- ❌ **NEVER use beige** (#FAF4E8, #FFF8E7, cream, wheat tones)

**Example:**
```tsx
{/* Dashboard Layout */}
<div className="min-h-screen bg-bg-main">
  {/* Sidebar */}
  <aside className="bg-bg-panel border-r border-border-default">
    {/* Navigation */}
  </aside>
</div>
```

### Border System

```css
--border-default: #E4E4E7    /* Zinc 200 - Primary borders */
--border-light: #F4F4F5      /* Zinc 100 - Lighter borders */
```

**Usage:**
- Card borders: `border border-border-default`
- Dividers: `border-b border-border-light`
- Input outlines: `border-border-default focus:border-frmx-green`

### Text Colors

```css
--text-dark: #0F172A         /* Slate 900 - Primary text */
--text-muted: #475569        /* Slate 600 - Secondary text */
--text-caption: #334155      /* Slate 700 - Labels/captions */
```

**Tailwind Classes:**
```tsx
className="text-slate-900"    // Headings, strong emphasis
className="text-slate-700"    // Body text, buttons
className="text-slate-600"    // Muted text, descriptions
className="text-slate-500"    // Disabled, placeholder
```

### Status Colors

```css
--success: #10B981           /* Green - Success states */
--warning: #F59E0B           /* Amber - Warnings */
--error: #EF4444             /* Red - Errors */
--info: #3B82F6              /* Blue - Info states */
```

**Component Usage:**
```tsx
<StatusChip status="success" label="Delivered" />
<StatusChip status="warning" label="Pending" />
<StatusChip status="error" label="Failed" />
<StatusChip status="info" label="Shipped" />
```

---

## 📐 Typography System

### Font Stack

```css
--font-heading: 'Inter Tight'        /* Headings */
--font-body: 'Inter'                 /* Body text */
--font-mono: 'JetBrains Mono'        /* Numbers, data, code */
```

**Google Fonts Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
```

### Typography Hierarchy

#### Dashboard Headings (Larger than marketing)

**H1 - Page Title**
- **Size**: 36-44px (`text-4xl md:text-[44px]`)
- **Weight**: 800 (Extrabold)
- **Line Height**: 1.05
- **Letter Spacing**: -1% (tight)
- **Font**: Inter Tight

```tsx
<h1 className="text-4xl md:text-[44px] font-extrabold text-slate-900 tracking-tight">
  Dashboard
</h1>
```

**H2 - Section Title**
- **Size**: 28-32px (`text-2xl md:text-[32px]`)
- **Weight**: 700 (Bold)
- **Line Height**: 1.1
- **Font**: Inter Tight

```tsx
<h2 className="text-2xl md:text-[32px] font-bold text-slate-900">
  Today's Orders
</h2>
```

**H3 - Subsection Title**
- **Size**: 20-24px (`text-xl md:text-2xl`)
- **Weight**: 600 (Semibold)
- **Line Height**: 1.15
- **Font**: Inter Tight

```tsx
<h3 className="text-xl font-semibold text-slate-900">
  Active Batches
</h3>
```

#### Marketing Pages (Cinematic Typography)

**H1 - Hero Title**
- **Size**: 54-72px (`.h1` class)
- **Weight**: 800
- **Line Height**: 1.05
- **Letter Spacing**: -1%

```tsx
<h1 className="h1">The Future of Agricultural Trading</h1>
```

**H2 - Feature Section**
- **Size**: 36-42px (`.h2` class)
- **Weight**: 700
- **Line Height**: 1.1

```tsx
<h2 className="h2">Why Choose FrmX?</h2>
```

### Body Text

**Large Body** (16-18px)
```tsx
<p className="body-lg text-slate-700">
  Premium description text for marketing pages
</p>
```

**Regular Body** (16px)
```tsx
<p className="text-base font-medium text-slate-600">
  Standard dashboard description text
</p>
```

**Small Body** (14px)
```tsx
<p className="text-sm text-slate-600">
  Secondary information, helper text
</p>
```

### Labels & Captions

**Caption** (14px, uppercase, tracked)
```tsx
<p className="text-sm font-semibold text-slate-600 uppercase tracking-wide">
  Metric Label
</p>
```

**Label** (12px, uppercase)
```tsx
<span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
  Badge Label
</span>
```

### Numeric/Data Text

**CRITICAL**: Always use monospace font for numbers, prices, stats, quantities.

```tsx
{/* ✅ CORRECT - Monospace for numbers */}
<span className="font-mono font-bold text-2xl">₹50,000</span>
<span className="font-mono font-semibold">250 kg</span>

{/* ❌ INCORRECT - Default font for numbers */}
<span className="font-bold text-2xl">₹50,000</span>
```

**Metric Card Values:**
```tsx
<p className="text-3xl font-extrabold text-slate-900 font-mono">
  ₹1,25,000
</p>
```

**Table Numbers:**
```tsx
<span className="font-mono font-semibold">250 kg</span>
<span className="font-mono font-bold text-slate-900">₹5,000</span>
```

---

## 🎴 Card System

### Standard Card

**Specifications:**
- **Border Radius**: 12px (`rounded-xl`)
- **Border**: 1px solid `#E4E4E7`
- **Background**: Pure white (`bg-white`)
- **Shadow**: Subtle on hover (`hover:shadow-md`)
- **Padding**: 24px (`p-6`)

```tsx
<div className="bg-white rounded-xl border border-border-default shadow-sm p-6">
  {/* Card Content */}
</div>
```

### Metric Card

```tsx
<div className="bg-white rounded-xl border border-border-default p-6 hover:shadow-md transition-all">
  <p className="text-sm font-semibold text-slate-600 uppercase tracking-wide">
    Total Revenue
  </p>
  <p className="text-3xl font-extrabold text-slate-900 font-mono">
    ₹1,25,000
  </p>
</div>
```

### Table Card

```tsx
<div className="bg-white rounded-xl border border-border-default shadow-sm p-6">
  <table className="w-full">
    <thead className="border-b border-border-light">
      <tr className="text-left">
        <th className="pb-3 text-sm font-bold text-slate-700 uppercase tracking-wide">
          Order ID
        </th>
      </tr>
    </thead>
    <tbody>
      <tr className="border-b border-border-light hover:bg-bg-hover transition-colors">
        <td className="py-3 text-sm text-slate-900">ORD-001</td>
      </tr>
    </tbody>
  </table>
</div>
```

---

## 🎛️ Component Styling

### Buttons

**Primary Button** (Green, solid)
```tsx
<button className="px-4 py-2.5 bg-frmx-green text-white font-bold text-[15px] rounded-lg hover:bg-frmx-green-dark transition-colors border border-frmx-green">
  Create Listing
</button>
```

**Secondary Button** (Outline)
```tsx
<button className="px-4 py-2.5 bg-white text-slate-700 font-bold text-[15px] rounded-lg hover:bg-slate-100 transition-colors border border-border-default">
  Cancel
</button>
```

**Ghost Button**
```tsx
<button className="px-4 py-2.5 text-slate-700 font-semibold text-sm rounded-lg hover:bg-bg-hover transition-colors">
  View Details
</button>
```

### Input Fields

```tsx
<input 
  type="text"
  className="w-full px-4 py-2.5 border border-border-default rounded-lg text-slate-900 placeholder:text-slate-500 focus:ring-2 focus:ring-frmx-green focus:border-transparent transition-all"
  placeholder="Enter value..."
/>
```

### Status Chips

```tsx
{/* Success */}
<span className="inline-flex px-2.5 py-1 rounded-md bg-emerald-50 text-frmx-green font-bold text-xs uppercase tracking-wide">
  Active
</span>

{/* Warning */}
<span className="inline-flex px-2.5 py-1 rounded-md bg-amber-50 text-amber-600 font-bold text-xs uppercase tracking-wide">
  Pending
</span>

{/* Error */}
<span className="inline-flex px-2.5 py-1 rounded-md bg-red-50 text-red-600 font-bold text-xs uppercase tracking-wide">
  Failed
</span>
```

---

## 📊 Dashboard Layout Rules

### Page Structure

```tsx
<div className="min-h-screen bg-bg-main p-6 md:p-8 lg:p-10 space-y-8">
  {/* Page Header */}
  <div className="mb-2">
    <h1 className="text-4xl md:text-[44px] font-extrabold text-slate-900 tracking-tight">
      Dashboard
    </h1>
    <p className="text-slate-600 mt-2 text-base font-medium">
      Welcome back, Admin.
    </p>
  </div>

  {/* Content Sections */}
  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
    {/* Cards */}
  </div>
</div>
```

### Sidebar Navigation

**Background**: Light gray (`bg-bg-panel`)
**Active State**: Solid green (`bg-frmx-green text-white`)
**Hover State**: Light gray (`hover:bg-bg-hover`)

```tsx
<aside className="w-64 bg-bg-panel border-r border-border-default">
  <nav className="p-3 space-y-1">
    {/* Active Link */}
    <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-frmx-green text-white font-semibold text-sm">
      <DashboardIcon />
      Dashboard
    </a>
    
    {/* Inactive Link */}
    <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-700 font-semibold text-sm hover:bg-bg-hover">
      <OrdersIcon />
      Orders
    </a>
  </nav>
</aside>
```

### Data Tables

**Header Row**: Light gray background, bold text
**Body Rows**: White background, hover effect
**Borders**: Subtle light borders

```tsx
<table className="w-full">
  <thead className="bg-slate-50 border-b border-border-default">
    <tr>
      <th className="px-4 py-3 text-left text-sm font-bold text-slate-700 uppercase tracking-wide">
        Order ID
      </th>
    </tr>
  </thead>
  <tbody>
    <tr className="border-b border-border-light hover:bg-bg-hover transition-colors">
      <td className="px-4 py-3 text-sm text-slate-900">ORD-001</td>
      <td className="px-4 py-3 text-sm font-mono font-bold">₹5,000</td>
    </tr>
  </tbody>
</table>
```

---

## 🎭 Spacing & Layout

### Vertical Rhythm

```css
/* Section Spacing */
--space-section: 48-64px      /* Between major sections */
--space-group: 24-32px        /* Between related groups */
--space-item: 12-16px         /* Between list items */

/* Card Padding */
--card-padding: 24px          /* Standard card (p-6) */
--card-padding-sm: 16px       /* Compact card (p-4) */
--card-padding-lg: 32px       /* Large card (p-8) */
```

**Usage:**
```tsx
<div className="space-y-8">          {/* 32px between sections */}
  <section className="space-y-4">    {/* 16px between items */}
    <h2>Title</h2>
    <p>Content</p>
  </section>
</div>
```

### Grid Systems

**Dashboard Metrics** (4 columns)
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {/* Metric Cards */}
</div>
```

**Content + Sidebar** (2:1 ratio)
```tsx
<div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
  <div className="xl:col-span-2">
    {/* Main Content */}
  </div>
  <div className="xl:col-span-1">
    {/* Sidebar */}
  </div>
</div>
```

---

## ✅ Best Practices

### DO ✅

1. **Use white backgrounds** for main content areas
2. **Use light gray (#F7F8F9)** for sidebars and panels
3. **Use monospace font** for all numbers, prices, quantities
4. **Use strong typography hierarchy** (extrabold H1, bold H2)
5. **Use clear borders** (#E4E4E7) for card separation
6. **Use solid green buttons** for primary actions
7. **Use uppercase tracking** for labels and captions
8. **Use generous spacing** (48-64px between sections)
9. **Use high contrast text** (slate-900 for headings)
10. **Use status colors consistently** (green=success, amber=warning)

### DON'T ❌

1. ❌ **Never use beige backgrounds** (#FAF4E8, #FFF8E7, cream, wheat)
2. ❌ **Never use soft, low-opacity colors** in data UI
3. ❌ **Never use default font for numbers** (always use monospace)
4. ❌ **Never use weak typography** (avoid font-light in dashboards)
5. ❌ **Never use unclear borders** (avoid border-opacity)
6. ❌ **Never blend navigation** into background (clear active states)
7. ❌ **Never use inconsistent spacing** (stick to 4px grid)
8. ❌ **Never use low-contrast text** on data tables
9. ❌ **Never use overly rounded corners** (max 12px)
10. ❌ **Never mix design systems** (pick one, enforce it)

---

## 🔧 Implementation Checklist

### For Every New Component

- [ ] Background: White (`bg-bg-main`) or light gray (`bg-bg-panel`)?
- [ ] Border: Using `border-border-default` (#E4E4E7)?
- [ ] Typography: Correct hierarchy? (H1=extrabold, H2=bold)
- [ ] Numbers: Using `font-mono`?
- [ ] Colors: Using design tokens (frmx-green, slate-900)?
- [ ] Spacing: Following 48-64px section spacing?
- [ ] Buttons: Primary=green solid, Secondary=outline?
- [ ] Hover states: Clear and visible?
- [ ] Status indicators: Using correct colors?
- [ ] Responsive: Mobile-first with proper breakpoints?

### For Dashboard Pages

- [ ] Page header with 36-44px title
- [ ] Clean white background (`bg-bg-main`)
- [ ] Sidebar with light gray (`bg-bg-panel`)
- [ ] Clear active navigation state (green background)
- [ ] Metric cards with monospace values
- [ ] Data tables with strong header contrast
- [ ] Proper section spacing (48-64px)
- [ ] High-contrast text colors
- [ ] Consistent border usage
- [ ] No beige anywhere

---

## 📦 Quick Reference

### Color Variables
```tsx
bg-bg-main            // #FFFFFF (white)
bg-bg-panel           // #F7F8F9 (light gray)
bg-frmx-green         // #10B981 (primary)
border-border-default // #E4E4E7 (borders)
text-slate-900        // #0F172A (headings)
text-slate-600        // #475569 (body)
```

### Typography Classes
```tsx
className="text-4xl md:text-[44px] font-extrabold"  // H1 Dashboard
className="text-2xl md:text-[32px] font-bold"       // H2 Section
className="font-mono font-bold"                      // Numbers
className="text-sm uppercase tracking-wide"          // Labels
```

### Component Patterns
```tsx
{/* Card */}
<div className="bg-white rounded-xl border border-border-default shadow-sm p-6">

{/* Button Primary */}
<button className="bg-frmx-green text-white font-bold rounded-lg px-4 py-2.5">

{/* Status Chip */}
<span className="bg-emerald-50 text-frmx-green font-bold text-xs uppercase px-2.5 py-1 rounded-md">
```

---

## 🎯 Summary

FrmX Design System enforces:
- **Clean SaaS aesthetic** (white backgrounds, no beige)
- **High-contrast data UI** (bold typography, clear colors)
- **Professional styling** (proper spacing, subtle shadows)
- **Data confidence** (monospace numbers, strong indicators)
- **Consistent patterns** (reusable components, clear hierarchy)

**Core Rule**: If it looks soft, low-contrast, or beige—it's wrong. FrmX is bold, clean, and data-focused.
