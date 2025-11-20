# FrmX Design System

Complete design system documentation for the FrmX platform.

## Overview

The FrmX design system provides a comprehensive set of design tokens, components, and guidelines to ensure consistency across the entire platform.

## Design Tokens

### Colors

```typescript
// Brand Colors
primary: '#10B981'        // FrmX Green
primaryDark: '#064E3B'    // Deep Green
primaryLight: '#34D399'   // Light Green

// Backgrounds
bgMain: '#FFFFFF'         // Pure White
bgPanel: '#F7F8F9'        // Light Gray Panel
bgHover: '#F5F5F5'        // Hover State

// Borders
borderDefault: '#E4E4E7'  // Default Border
borderLight: '#F4F4F5'    // Light Border
borderDark: '#D4D4D8'     // Dark Border

// Text
textPrimary: '#0F172A'    // Slate 900
textSecondary: '#475569'  // Slate 600
textMuted: '#64748B'      // Slate 500
textDisabled: '#CBD5E1'   // Slate 300

// Status Colors
success: '#10B981'        // Green
warning: '#F59E0B'        // Amber
error: '#EF4444'          // Red
info: '#3B82F6'           // Blue
```

### Typography

```typescript
// Font Families
fontHeading: 'Inter Tight, sans-serif'
fontBody: 'Inter, sans-serif'
fontMono: 'JetBrains Mono, monospace'

// Font Sizes
h1: '44px'     // Dashboard/Page Titles
h2: '32px'     // Section Headings
h3: '24px'     // Subsection Headings
h4: '20px'
h5: '18px'
h6: '16px'
bodyLg: '18px'
body: '16px'
bodySm: '14px'
bodyXs: '12px'

// Font Weights
weightExtrabold: 800
weightBold: 700
weightSemibold: 600
weightMedium: 500
weightRegular: 400
```

### Spacing

```typescript
xs: '4px'
sm: '8px'
md: '12px'
lg: '16px'
xl: '24px'
2xl: '32px'
3xl: '48px'
4xl: '64px'
5xl: '96px'
```

### Border Radius

```typescript
sm: '6px'
md: '8px'
lg: '12px'     // Standard for cards
xl: '16px'
2xl: '20px'
full: '9999px' // Pills/Badges
```

### Shadows

```typescript
sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
default: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)'
md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)'
lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)'
xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)'
2xl: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
```

## Components

### Card

Standard card component with consistent styling.

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/design-system';

<Card variant="default" padding="md" hoverable>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card description text</CardDescription>
  </CardHeader>
  <CardContent>
    Content goes here
  </CardContent>
</Card>
```

**Props:**
- `variant`: "default" | "outlined" | "elevated"
- `padding`: "none" | "sm" | "md" | "lg"
- `hoverable`: boolean - Adds hover shadow effect

### Button

Primary action button with variants.

```tsx
import { Button } from '@/components/design-system';

<Button variant="primary" size="md">Click Me</Button>
```

**Variants:**
- `primary`: Solid green background (#10B981)
- `secondary`: Light gray background
- `outline`: White with border
- `ghost`: Transparent with hover state
- `destructive`: Red for delete actions

**Sizes:**
- `sm`: 32px height
- `md`: 40px height (default)
- `lg`: 48px height
- `icon`: 40x40px square

### Input / Textarea

Form inputs with error states and helper text.

```tsx
import { Input, Textarea } from '@/components/design-system';

<Input
  placeholder="Enter value"
  error={hasError}
  helperText="This field is required"
/>

<Textarea
  placeholder="Enter description"
  rows={4}
/>
```

**Features:**
- Green focus ring (#10B981)
- Error states with red border
- Helper text support
- Disabled states

### Badge

Status indicators and labels.

```tsx
import { Badge } from '@/components/design-system';

<Badge variant="success">Active</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="error">Cancelled</Badge>
```

**Variants:**
- `default`: Gray
- `primary`: Green
- `success`: Green
- `warning`: Amber
- `error`: Red
- `info`: Blue
- `outline`: White with border

### StatCard

Dashboard metric cards with trend indicators.

```tsx
import { StatCard } from '@/components/design-system';

<StatCard
  label="Total Revenue"
  value="₹45,231"
  change={{ value: 12.5, label: "vs last month" }}
  trend="up"
  icon={<DollarSign className="w-5 h-5" />}
/>
```

**Features:**
- Large monospace numbers
- Trend indicators (up/down/neutral)
- Percentage change display
- Icon support

### EmptyState

Used when there's no data to display.

```tsx
import { EmptyState, EmptyOrders, EmptyCart } from '@/components/design-system';

// Generic empty state
<EmptyState
  icon={<Icon />}
  title="No data"
  description="Description text"
  action={{ label: "Take Action", onClick: handleClick }}
/>

// Pre-built variants
<EmptyOrders onBrowse={() => navigate('/marketplace')} />
<EmptyCart onBrowse={() => navigate('/marketplace')} />
<EmptyProducts />
<EmptySearchResults query="tomatoes" />
<EmptyListings onCreate={() => navigate('/create')} />
```

### Skeleton Loaders

Loading placeholders with shimmer animation.

```tsx
import {
  Skeleton,
  CardSkeleton,
  TableSkeleton,
  GridSkeleton,
  DashboardSkeleton,
} from '@/components/design-system';

// Generic skeleton
<Skeleton className="h-40 w-full" />

// Pre-built loaders
<CardSkeleton />
<TableSkeleton rows={5} />
<GridSkeleton count={6} />
<DashboardSkeleton />
```

### PageHeader

Consistent page headers with breadcrumbs and actions.

```tsx
import { PageHeader, SectionHeader } from '@/components/design-system';

<PageHeader
  title="Dashboard"
  description="Welcome to your dashboard"
  breadcrumbs={[
    { label: "Home", href: "/" },
    { label: "Dashboard" }
  ]}
  action={<Button>Create New</Button>}
/>

<SectionHeader
  title="Recent Orders"
  description="Your latest transactions"
  action={<Button variant="outline">View All</Button>}
/>
```

## Usage Guidelines

### Do's

✅ Use design system components for consistency
✅ Use monospace fonts (JetBrains Mono) for all numbers/data
✅ Use #10B981 green for primary actions
✅ Use 12px border radius for cards
✅ Use proper semantic colors for status badges
✅ Include loading states and empty states
✅ Ensure keyboard accessibility

### Don'ts

❌ Never use beige backgrounds (#FAF4E8, #FFF8E7, cream, wheat)
❌ Don't use soft, low-contrast colors
❌ Don't skip empty states or loading states
❌ Don't use inconsistent border radius
❌ Don't use non-standard font weights for headings

## Accessibility

- All interactive elements must have keyboard focus states
- Color contrast ratios must meet WCAG AA standards
- Include aria-labels for icon-only buttons
- Ensure mobile/tablet responsive layouts
- Support screen readers with semantic HTML

## Responsive Design

```typescript
// Breakpoints
sm: '640px'   // Mobile
md: '768px'   // Tablet
lg: '1024px'  // Desktop
xl: '1280px'  // Large Desktop
2xl: '1536px' // Extra Large
```

## Integration

Import design system components:

```tsx
import {
  Card,
  Button,
  Input,
  Badge,
  StatCard,
  EmptyState,
  Skeleton,
  PageHeader,
} from '@/components/design-system';
```

Import design tokens:

```tsx
import { colors, typography, spacing, radius, shadows } from '@/components/design-system';
```

## Updates

Last updated: November 21, 2025

For questions or updates, contact the FrmX engineering team.
