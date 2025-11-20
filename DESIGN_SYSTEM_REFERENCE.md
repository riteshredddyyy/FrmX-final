# FrmX Design System Quick Reference

## 🎨 Color Palette

```typescript
// Primary Colors
FrmX Green:     #10B981    // Main brand color
Green Dark:     #064E3B    // Hover states, dark mode
Blue Accent:    #3B82F6    // Secondary actions, charts

// Neutral Colors
White:          #FFFFFF    // Main background
Panel Gray:     #F7F8F9    // Card/panel backgrounds
Border:         #E4E4E7    // All borders (slate-200)

// Text Colors
Primary:        #0F172A    // Headings (slate-900)
Secondary:      #64748B    // Body text (slate-500)
Muted:          #94A3B8    // Helper text (slate-400)

// Semantic Colors
Success:        #10B981    // Green
Warning:        #F59E0B    // Amber
Error:          #EF4444    // Red
Info:           #3B82F6    // Blue
```

## 📐 Typography

### Font Families
```css
--font-heading: 'Inter Tight', sans-serif;
--font-body: 'Inter', sans-serif;
--font-mono: 'JetBrains Mono', monospace;
```

### Type Scale
```typescript
H1 (Dashboard):     44px / -0.02em / 1.1
H1 (Marketing):     54-72px / -0.03em / 1.1
H2 (Dashboard):     32px / -0.01em / 1.2
H2 (Marketing):     36-42px / -0.02em / 1.2
H3:                 24px / -0.01em / 1.3
Body Large:         18px / 0 / 1.6
Body:               16px / 0 / 1.6
Body Small:         14px / 0 / 1.5
Caption:            12px / 0 / 1.4
```

### Usage Rules
- **Headings**: Use Inter Tight (bold, tight tracking)
- **Body**: Use Inter (normal weight)
- **Numbers**: Use JetBrains Mono (monospace for alignment)
- **Code**: Use JetBrains Mono

## 📏 Spacing Scale

```typescript
XS:     4px      // Icon gaps, small padding
SM:     8px      // Compact spacing
MD:     12px     // Default spacing
LG:     16px     // Card padding
XL:     24px     // Section gaps
2XL:    32px     // Large sections
3XL:    48px     // Page sections
4XL:    64px     // Hero sections
```

### Application
```typescript
Card padding:       24px (xl)
Section spacing:    64px (4xl)
Component gaps:     16px (lg)
Form field gaps:    12px (md)
Button padding:     12px 24px (md, xl)
```

## 🔲 Border Radius

```typescript
SM:     6px      // Buttons, badges
MD:     8px      // Cards, inputs
LG:     12px     // Large cards, modals
XL:     16px     // Hero sections
FULL:   9999px   // Pills, avatars
```

## 🌑 Shadows

```typescript
SM:     0 1px 2px 0 rgb(0 0 0 / 0.05)
MD:     0 4px 6px -1px rgb(0 0 0 / 0.1)
LG:     0 10px 15px -3px rgb(0 0 0 / 0.1)
XL:     0 20px 25px -5px rgb(0 0 0 / 0.1)
2XL:    0 25px 50px -12px rgb(0 0 0 / 0.25)
```

### Usage
- **Cards**: shadow-sm (subtle elevation)
- **Dropdowns**: shadow-lg (floating)
- **Modals**: shadow-2xl (prominent)
- **Hover**: Increase from sm → md

## ⏱️ Transitions

```typescript
FAST:       150ms ease
DEFAULT:    200ms ease
SLOW:       300ms ease
SPRING:     cubic-bezier(0.34, 1.56, 0.64, 1)
```

### Application
```css
/* Hover states */
transition: all 200ms ease;

/* Micro-interactions */
transition: transform 150ms ease;

/* Modal entrance */
transition: opacity 300ms ease;
```

## 📱 Breakpoints

```typescript
SM:     640px
MD:     768px
LG:     1024px
XL:     1280px
2XL:    1536px
```

### Usage
```css
/* Mobile-first */
.container {
  padding: 16px;
}

/* Tablet and up */
@media (min-width: 768px) {
  .container {
    padding: 32px;
  }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .container {
    padding: 64px;
  }
}
```

## 🎯 Component Variants

### Button
```typescript
PRIMARY:        bg-emerald-600 text-white
SECONDARY:      bg-slate-100 text-slate-900
OUTLINE:        border-2 border-emerald-600 text-emerald-600
GHOST:          transparent text-slate-700 hover:bg-slate-100
DESTRUCTIVE:    bg-red-600 text-white
```

### Badge
```typescript
DEFAULT:        bg-slate-100 text-slate-700
PRIMARY:        bg-emerald-100 text-emerald-700
SUCCESS:        bg-emerald-100 text-emerald-700
WARNING:        bg-amber-100 text-amber-700
ERROR:          bg-red-100 text-red-700
INFO:           bg-blue-100 text-blue-700
OUTLINE:        border border-slate-300 text-slate-700
```

### Card
```typescript
DEFAULT:        bg-white border border-slate-200
OUTLINED:       bg-white border-2 border-slate-200
ELEVATED:       bg-white shadow-md border-0
```

## 🔧 Common Patterns

### Dashboard Metric Card
```tsx
<Card variant="outlined" padding="lg">
  <div className="flex items-start justify-between">
    <div>
      <p className="text-sm text-slate-600">Total Revenue</p>
      <p className="text-3xl font-mono font-bold text-slate-900 mt-1">
        ₹{revenue.toLocaleString()}
      </p>
    </div>
    <Badge variant="success">↑ 12%</Badge>
  </div>
</Card>
```

### Search + Filter Bar
```tsx
<div className="flex gap-3">
  <Input
    placeholder="Search..."
    className="flex-1"
  />
  <Button variant="outline">
    <Filter className="w-5 h-5" />
    Filters
  </Button>
</div>
```

### Empty State
```tsx
{items.length === 0 ? (
  <EmptyState
    icon={Package}
    title="No items found"
    description="Try adjusting your filters"
    action={<Button>Clear filters</Button>}
  />
) : (
  <ItemGrid items={items} />
)}
```

### Loading Skeleton
```tsx
{isLoading ? (
  <GridSkeleton count={9} />
) : (
  <ProductGrid products={products} />
)}
```

## ♿ Accessibility

### Focus Rings
```css
focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2
```

### ARIA Labels
```tsx
<button aria-label="Close modal">
  <X className="w-5 h-5" />
</button>
```

### Color Contrast
- Text on white: ≥4.5:1 (use slate-900, slate-700)
- Interactive elements: ≥3:1 (emerald-600 on white = 3.97:1 ✅)
- Large text: ≥3:1 (24px+)

### Keyboard Navigation
- Tab: Navigate through interactive elements
- Enter/Space: Activate buttons
- Escape: Close modals/dropdowns
- Arrow keys: Navigate lists

## 📊 Chart Colors

```typescript
// Primary data series
PRIMARY:        #10B981 (Green)
SECONDARY:      #3B82F6 (Blue)

// Multi-series charts
SERIES_1:       #10B981 (Green)
SERIES_2:       #3B82F6 (Blue)
SERIES_3:       #8B5CF6 (Purple)
SERIES_4:       #F59E0B (Amber)

// Trend indicators
POSITIVE:       #10B981 (Green)
NEGATIVE:       #EF4444 (Red)
NEUTRAL:        #64748B (Gray)
```

## 🎭 Animation Guidelines

### Hover States
```css
/* Buttons */
hover:bg-emerald-700
hover:scale-105

/* Cards */
hover:border-emerald-300
hover:shadow-md

/* Links */
hover:underline
hover:text-emerald-600
```

### Loading States
```tsx
<motion.div
  animate={{ opacity: [0.5, 1, 0.5] }}
  transition={{ duration: 1.5, repeat: Infinity }}
>
  Loading...
</motion.div>
```

### Page Transitions
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
>
  {content}
</motion.div>
```

## 🚫 Don'ts

❌ Don't use beige colors  
❌ Don't mix font families in one component  
❌ Don't use custom shadows (use design system)  
❌ Don't hardcode spacing values  
❌ Don't use px units in components (use Tailwind)  
❌ Don't skip focus states  
❌ Don't use icon-only buttons without aria-label  

## ✅ Do's

✅ Use design system components  
✅ Use monospace (JetBrains Mono) for numbers  
✅ Use consistent spacing (24/32/48/64)  
✅ Add loading and empty states  
✅ Test keyboard navigation  
✅ Use semantic HTML  
✅ Add ARIA labels for accessibility  

---

**Quick Import**:
```typescript
import {
  Card,
  Button,
  Input,
  Badge,
  EmptyState,
  GridSkeleton,
  StatCard,
  PageHeader
} from '@/components/design-system';
```

**Design Tokens**:
```typescript
import { COLOR_PALETTE, TYPOGRAPHY, SPACING } from '@/lib/designSystem';
```

---

**Last Updated**: January 2024  
**Version**: 1.0.0
