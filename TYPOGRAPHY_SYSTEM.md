# FrmX Typography System Reference

## 🎨 Font Stack

### Headings
- **Primary**: Inter Tight
- **Fallback**: Inter → System Sans

### Body Text  
- **Primary**: Inter
- **Secondary**: Manrope
- **Fallback**: System Sans

### Numeric/Charts
- **Primary**: JetBrains Mono
- **Secondary**: IBM Plex Mono
- **Fallback**: System Monospace

---

## 📏 Typography Hierarchy

### H1 - Hero Headlines
```tsx
<h1 className="h1">Your Headline</h1>
// or
<h1 className="font-heading font-extrabold text-[clamp(3.375rem,6vw,4.5rem)]" 
    style={{ lineHeight: 1.05, letterSpacing: '-0.01em' }}>
  Your Headline
</h1>
```
- **Size**: 54-72px (responsive)
- **Weight**: 800
- **Line Height**: 1.05
- **Letter Spacing**: -1%
- **Font**: Inter Tight

### H2 - Section Headlines
```tsx
<h2 className="h2">Section Title</h2>
```
- **Size**: 36-42px (responsive)
- **Weight**: 700
- **Line Height**: 1.1
- **Font**: Inter Tight

### H3 - Subsection Headlines
```tsx
<h3 className="h3">Subsection Title</h3>
```
- **Size**: 24-28px (responsive)
- **Weight**: 600
- **Line Height**: 1.15
- **Font**: Inter Tight

---

## 📝 Body Text

### Large Body
```tsx
<p className="body-lg">Large paragraph text for emphasis</p>
```
- **Size**: 16-18px (responsive)
- **Weight**: 400
- **Line Height**: 1.65
- **Max Width**: 740px

### Standard Body
```tsx
<p className="body">Standard paragraph text</p>
```
- **Size**: 16px
- **Weight**: 400
- **Line Height**: 1.6
- **Max Width**: 740px

### Small Body
```tsx
<p className="body-sm">Smaller supporting text</p>
```
- **Size**: 14px
- **Weight**: 500
- **Line Height**: 1.55

---

## 🏷️ Captions & Labels

### Caption
```tsx
<span className="caption">Image caption or metadata</span>
```
- **Size**: 14px
- **Weight**: 500
- **Letter Spacing**: +1%

### Label
```tsx
<span className="label">CATEGORY LABEL</span>
```
- **Size**: 12px
- **Weight**: 500
- **Letter Spacing**: +1%
- **Transform**: Uppercase

---

## 🔢 Numeric & Chart Text

### Metrics/Stats
```tsx
<div className="metric">10,000+</div>
<div className="stat">₹50Cr</div>
```
- **Font**: JetBrains Mono
- **Weight**: 600-700
- **Usage**: Numbers, prices, statistics, chart labels

---

## 🎯 Buttons

### Primary Button
```tsx
<button className="btn-primary">Get Started</button>
```
- **Size**: 15px
- **Weight**: 600
- **Padding**: 0.75rem 2rem
- **Border Radius**: 0.75rem (12px)

### Secondary Button
```tsx
<button className="btn-secondary">Learn More</button>
```
- **Size**: 15px
- **Weight**: 600
- **Border**: 2px

---

## 📐 Layout Rules

### Text Alignment
- **Hero sections**: Center-aligned
- **All other sections**: Left-aligned
- **Never**: Justified text

### Max Widths
```css
--max-text-width: 46.25rem;     /* 740px - Standard */
--max-text-width-sm: 38.75rem;  /* 620px - Narrow */
```

### Vertical Spacing
- **Between text blocks**: 1.5-2rem (24-32px)
- **Section padding**: 4-6rem (64-96px)
- **Paragraph spacing**: 1rem (16px)

---

## ✨ Best Practices

### Hierarchy
- ✅ One bold element per section for premium contrast
- ✅ Use weight to create visual hierarchy, not size alone
- ✅ Generous vertical spacing between text blocks

### Readability
- ✅ Left-align all major sections (except hero)
- ✅ Keep line length between 620-740px
- ✅ Use line-height 1.55-1.65 for body text

### Color
- ✅ Headings: Deep Navy (#0A1A2F)
- ✅ Body: Muted Slate (#59697B)
- ✅ Metrics: Emerald Green (#10b981)

---

## 💡 Usage Examples

### Hero Section
```tsx
<section className="text-center px-6 py-20">
  <h1 className="h1 mb-6">
    The Future of Agricultural Trading
  </h1>
  <p className="body-lg max-w-3xl mx-auto text-slate-600">
    Where transparency meets efficiency — reducing risk for every trade.
  </p>
</section>
```

### Feature Card
```tsx
<div className="p-6 text-left">
  <span className="label text-emerald-600 mb-3 block">FEATURE</span>
  <h3 className="h3 mb-4">Real-Time Markets</h3>
  <p className="body text-slate-600">
    Live prices, market depth, and trends updated every second.
  </p>
  <div className="metric text-3xl mt-6">10,000+</div>
  <span className="caption">Active traders</span>
</div>
```

### Stats Display
```tsx
<div className="flex items-baseline gap-2">
  <span className="stat text-5xl">₹50</span>
  <span className="caption">Cr+ Traded</span>
</div>
```

---

## 🎨 CSS Custom Properties

All typography values are available as CSS variables:

```css
/* Fonts */
--font-heading: 'Inter Tight', sans-serif;
--font-body: 'Inter', sans-serif;
--font-mono: 'JetBrains Mono', monospace;

/* Sizes */
--text-h1: clamp(3.375rem, 6vw, 4.5rem);
--text-h2: clamp(2.25rem, 4vw, 2.625rem);
--text-h3: clamp(1.5rem, 3vw, 1.75rem);
--text-body: clamp(1rem, 2vw, 1.125rem);
--text-caption: 0.875rem;
--text-button: 0.9375rem;

/* Line Heights */
--leading-h1: 1.05;
--leading-h2: 1.1;
--leading-h3: 1.15;
--leading-body: 1.6;
--leading-relaxed: 1.65;

/* Letter Spacing */
--tracking-h1: -0.01em;
--tracking-caption: 0.01em;

/* Max Widths */
--max-text-width: 46.25rem;
--max-text-width-sm: 38.75rem;
```

---

## 🚀 Tailwind Utilities

Use Tailwind font utilities:

```tsx
// Font families
className="font-heading"  // Inter Tight
className="font-body"     // Inter
className="font-mono"     // JetBrains Mono

// Quick combinations
className="font-heading font-extrabold text-5xl"
className="font-body font-normal text-base"
className="font-mono font-semibold text-lg"
```

---

## ⚠️ Don't Do This

❌ Mixing fonts within a component
❌ Using more than one bold element per section
❌ Center-aligning body text in sections
❌ Exceeding 740px line width
❌ Using colored text excessively
❌ Tight line-heights (<1.4) for body text
❌ Inconsistent letter-spacing

---

## ✅ System Summary

**Fonts**: Inter Tight (headings) + Inter (body) + JetBrains Mono (numbers)  
**Scale**: 54-72px → 36-42px → 24-28px → 16-18px → 12-14px  
**Alignment**: Center (hero only) + Left (all sections)  
**Max Width**: 620-740px  
**Aesthetic**: Minimal, modern, green-tech SaaS  
**Contrast**: One bold element per section
