# Design Guidelines: LoRa Animal Tracking Visualization App

## Design Approach

**Selected Framework:** Material Design with utility-focused adaptations
**Rationale:** This is a field-use, data-heavy application requiring clear information hierarchy, excellent readability in outdoor conditions, and real-time data visualization. Material Design's structured approach to density and feedback patterns serves agricultural utility applications exceptionally well.

## Core Design Principles

1. **Field-Ready Usability**: Large touch targets, high contrast text, and clear visual hierarchy for outdoor use
2. **Information at a Glance**: Critical data (distance, direction, signal) must be instantly readable
3. **Map-Centric Design**: The map is the primary interface element, with data panels supporting it
4. **Real-time Feedback**: Clear visual indicators when data updates occur

---

## Typography System

### Font Selection
- **Primary Font**: Inter or Roboto via Google Fonts CDN
- **Monospace**: JetBrains Mono for coordinate and numerical data display

### Hierarchy
- **App Title/Header**: 1.5rem (24px), medium weight
- **Section Labels**: 0.875rem (14px), semibold, uppercase with letter-spacing
- **Primary Data (Distances/Coordinates)**: 1.125rem (18px), medium weight, monospace for numbers
- **Secondary Info (Labels)**: 0.75rem (12px), regular weight
- **Map Labels**: 0.875rem (14px), medium weight

---

## Layout System

### Spacing Units (Tailwind)
Use consistent spacing primitives: **2, 3, 4, 6, 8, 12, 16**
- Component padding: p-4, p-6
- Section gaps: gap-4, gap-6
- Card spacing: p-6
- Icon-text gaps: gap-2, gap-3

### Grid Structure
**Mobile-First Approach** (this is a handheld device app)

**Primary Layout:**
```
├── Header (fixed, h-16)
│   ├── App title
│   └── Refresh button
├── Map Container (flex-1, minimum 60vh)
│   └── Interactive Leaflet map
└── Data Panel (fixed bottom or slide-up)
    ├── Farmer Info Card
    └── Cow Tracking Cards (3)
```

**Alternative Tablet/Landscape Layout:**
```
├── Header (h-14)
├── Main Container (2-column)
│   ├── Map (2/3 width)
│   └── Data Sidebar (1/3 width)
```

### Container Specifications
- **Maximum width**: Full viewport width (w-full) - no max-width constraints
- **Map container**: Use full available height with flex-1
- **Data cards**: max-w-sm when in sidebar layout

---

## Component Library

### 1. Map Component
**Structure:**
- Full-width container with rounded corners on desktop (rounded-lg)
- Leaflet map with custom markers
- Z-index layering: map base (z-0), markers (z-10), controls (z-20)
- Minimum height: 60vh on mobile, flex-1 on larger screens

**Farmer Marker:**
- Custom icon using Heroicons location marker
- Larger size (w-10 h-10) for clear visibility
- Pulsing animation ring to indicate active position

**Cow Markers:**
- Distinct icons using Heroicons badges or custom cow emoji
- Labels with cow ID (Cow 1, 2, 3)
- Size: w-8 h-8
- Signal strength indicator as small badge

### 2. Data Cards

**Farmer Position Card:**
- Elevation: shadow-md
- Padding: p-4
- Border radius: rounded-lg
- Content layout:
  ```
  ├── Icon + "Your Position" label
  ├── Coordinates (monospace font)
  └── Last update timestamp
  ```

**Cow Tracking Cards (×3):**
- Compact card design
- Padding: p-4
- Border radius: rounded-lg
- Elevation: shadow-sm with shadow-md on active/selected
- Layout per card:
  ```
  ├── Header Row
  │   ├── Cow icon + ID
  │   └── Signal strength badge
  ├── Distance (large, monospace)
  ├── Direction (with compass icon)
  └── RSSI value (small text)
  ```

### 3. Header Bar
- Fixed position at top
- Height: h-16
- Padding: px-4 py-3
- Flex layout with space-between
- Content:
  - App title on left
  - Refresh button on right

### 4. Control Elements

**Refresh Button:**
- Rounded button (rounded-lg)
- Icon: Heroicons arrow-path or refresh
- Padding: p-3
- Size: Large touch target (min 44×44px)
- Rotation animation on click

**Signal Strength Indicators:**
- Badge components with icon
- Size: text-xs, px-2 py-1
- Signal bars icon from Heroicons
- Positioned top-right on cow cards

### 5. Compass Direction Display
- Circular indicator showing bearing
- Size: 48×48px
- Directional arrow pointing toward cow
- Degree value displayed (e.g., "NE 45°")

---

## Interactive States & Animations

**Map Interactions:**
- Pan and zoom enabled
- Smooth transitions when cows update positions (transition-all duration-500)
- Farmer marker: Subtle pulse animation (animate-pulse, slow)

**Data Updates:**
- Flash/highlight animation when new data arrives
- Transition duration: 300ms for card updates
- Scale effect on data change (scale-102)

**Button States:**
- Clear pressed state with slight scale down (active:scale-95)
- Rotation animation on refresh button (animate-spin, once per click)

**Cow Selection:**
- Tapping a cow card highlights corresponding map marker
- Map marker scale increases when selected (scale-125)
- Card receives elevated shadow (shadow-lg)

---

## Data Visualization

### Distance Display
- Primary metric in meters/kilometers
- Large font size (text-2xl)
- Monospace for numerical stability
- Unit label smaller (text-sm)

### Direction Compass
- Visual compass rose showing cardinal directions
- Arrow indicating cow bearing
- Numerical degree display alongside

### Signal Strength (RSSI)
- Visual bar indicator (3-5 bars)
- Numerical dBm value
- Thresholds for weak/medium/strong signals

---

## Layout Specifications

### Mobile Portrait (Default)
```
├── Header: 64px fixed height
├── Map: flex-1 (minimum 60vh)
└── Bottom Sheet: Slide-up panel
    └── Cards: Stack vertically, gap-4
```

### Mobile Landscape
```
├── Header: 56px
└── Split View
    ├── Map: 60% width
    └── Data Panel: 40% width, scrollable
```

### Tablet/Desktop
```
├── Header: 64px
└── Two Column
    ├── Map: 2/3 width (66%)
    └── Sidebar: 1/3 width (34%)
        └── Cards: Stack with gap-6
```

---

## Accessibility & Usability

- Touch targets: Minimum 44×44px (use p-3 for buttons)
- Text contrast: Ensure high contrast for outdoor readability
- Labels: All data fields clearly labeled
- Focus indicators: Visible focus states for keyboard navigation
- Screen reader: Proper ARIA labels on map markers and data updates

---

## Icon Library

**Use Heroicons (CDN) for all icons:**
- Location markers
- Refresh/update
- Signal strength bars
- Compass/navigation
- Settings/menu icons

---

## Responsive Breakpoints

- **sm**: 640px (Large phones landscape)
- **md**: 768px (Tablets)
- **lg**: 1024px (Small laptops)

---

## Critical Implementation Notes

1. **Map takes visual priority** - it should occupy majority of screen real estate
2. **Real-time updates** must be smooth and non-jarring
3. **Data cards** should feel compact but not cramped (adequate touch targets)
4. **Outdoor readability** is paramount - generous spacing, large text for critical data
5. **Single-hand operation** should be possible - controls within thumb reach on mobile