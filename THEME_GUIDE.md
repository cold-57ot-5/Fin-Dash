# Theme Consistency Guide

## Sparkle-Fin-Dash Color Palette

### Primary Colors
```css
--primary: 268 84% 60%        /* Vibrant Purple - Main actions */
--secondary: 173 58% 45%       /* Teal - Positive changes */
--accent: 330 85% 62%          /* Pink - Negative changes, favorites */
```

### Applied in New Features

#### Dashboard Page
- ✅ **Glass-panel** widgets with purple glow on hover
- ✅ **Story-link** animation on titles
- ✅ **Elevated** shadow effects with primary color
- ✅ **Particle Background** maintained

#### Watchlist Page  
- ✅ **Table** with glass-panel styling
- ✅ **Teal** for positive price changes
- ✅ **Pink** for negative price changes
- ✅ **Purple** primary buttons
- ✅ **Star icon** in pink/accent color for favorites

#### Stock Detail Page
- ✅ **Glass-panel** cards throughout
- ✅ **Purple** highlighted metrics
- ✅ **Teal/Pink** price change indicators
- ✅ **Elevated** widget containers

#### Search Command
- ✅ **Purple** highlights on selected items
- ✅ **Glass-panel** dialog background
- ✅ **Story-link** hover effects
- ✅ **Muted** colors for secondary text

#### Navigation
- ✅ **Purple** hover states on links
- ✅ **Story-link** underline animation
- ✅ **Backdrop-blur** sticky header
- ✅ Consistent spacing and typography

## Design Patterns Used

### 1. Glass Morphism
```tsx
className="glass-panel elevated rounded-lg"
```
- Translucent background
- Backdrop blur effect
- Subtle borders
- Shadow with primary glow

### 2. Story Links
```tsx
className="story-link"
```
- Animated underline on hover
- Purple color accent
- Smooth transitions

### 3. Hover Effects
```tsx
className="glow-on-hover"
```
- Box shadow with primary color
- Scale transforms
- Color transitions

### 4. Color Coding
- **Green/Teal** (`text-secondary`) = Positive, Growth, Gains
- **Pink/Magenta** (`text-accent`) = Negative, Loss, Alerts
- **Purple** (`text-primary`) = Actions, Links, Focus states
- **Muted** (`text-muted-foreground`) = Secondary info

## Component Styling Examples

### Button - Primary Action
```tsx
<Button className="bg-primary hover:bg-primary/90 text-primary-foreground glow-on-hover">
  Add to Watchlist
</Button>
```

### Table Row - Interactive
```tsx
<TableRow className="border-border/60 hover:bg-muted/30 transition-colors">
  {/* content */}
</TableRow>
```

### Card - Glass Effect
```tsx
<div className="glass-panel elevated rounded-lg p-6">
  {/* content */}
</div>
```

### Link - Animated
```tsx
<Link className="story-link text-foreground hover:text-primary">
  Stock Name
</Link>
```

## Responsive Breakpoints

- **Mobile**: Single column layouts
- **Tablet (md)**: 2-column grids
- **Desktop (xl)**: 3-column grids
- **Container**: Max-width with responsive padding

## Typography Scale

- **Display**: `text-4xl font-bold` (Page titles)
- **Heading**: `text-2xl font-semibold` (Section titles)
- **Body**: `text-base` (Regular content)
- **Small**: `text-sm` (Meta information)
- **Tiny**: `text-xs` (Footnotes)

## Spacing System

- **Section gaps**: `space-y-8`
- **Grid gaps**: `gap-6` or `gap-8`
- **Card padding**: `p-6`
- **Inline gaps**: `gap-2` to `gap-4`

---

**Result**: All new features seamlessly integrate with the sparkle-fin-dash design system, maintaining visual consistency throughout the application! 🎨✨
