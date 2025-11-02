# Design Guidelines: macOS System Stats Dashboard

## Design Approach

**Selected Approach:** Design System (Fluent Design + Custom Dashboard Pattern)

**Justification:** This is a utility-focused, information-dense monitoring application requiring real-time data visualization on a compact 5-inch display. The design prioritizes efficiency, glanceable metrics, and data hierarchy over aesthetic experimentation.

**Key Design Principles:**
- Data-First Design: Information legibility takes precedence over decorative elements
- Scan Optimization: Users should grasp all metrics in 2-3 seconds
- Density Balance: Maximum information without cognitive overload on small display
- Predictable Updates: Consistent positioning prevents disorientation during auto-refresh

---

## Core Design Elements

### A. Typography

**Font Family:** 
- Primary: Inter or IBM Plex Sans (excellent readability at small sizes)
- Monospace: JetBrains Mono or Roboto Mono (for numerical values and percentages)

**Typography Scale:**
- Metric Values: text-3xl to text-4xl, font-bold, tabular-nums (CPU: 47%, Memory: 8.2GB)
- Section Headers: text-sm, font-semibold, uppercase, tracking-wide
- Labels/Descriptions: text-xs, font-medium
- Graph Axis Labels: text-xs, font-normal

**Hierarchy Strategy:** Numerical values dominate visual hierarchy; labels are deliberately understated to reduce noise.

---

### B. Layout System

**Spacing Primitives:** Use Tailwind units of **2, 3, 4, 6, and 8** exclusively
- Component padding: p-4 or p-6
- Inter-component gaps: gap-4
- Section margins: mb-6 or mb-8
- Icon-to-text spacing: gap-2 or gap-3

**Grid Structure for 1280x720:**
```
Container: max-w-full, px-6, py-4
Main Grid: 2×3 or 3×2 card layout (grid-cols-2 lg:grid-cols-3)
Card Dimensions: Approximately 400×320px each
Gutters: gap-4 between cards
```

**Responsive Breakpoints:** Design primarily for 1280×720; add mobile fallback (single column) for testing purposes.

---

### C. Component Library

#### 1. Stat Cards (Primary Components)
**Structure:**
- Container: Rounded corners (rounded-lg), subtle border, padding p-6
- Header row: Icon (h-5 w-5) + Label (text-xs uppercase)
- Value display: Large numerical display (text-4xl) with unit suffix
- Visual indicator: Progress bar, donut chart, or line graph depending on metric type
- Footer: Secondary info (e.g., "of 16GB total" or "↑ 2.3 MB/s")

**Card Types:**
- CPU Card: Real-time line chart showing usage over last 60 seconds + current percentage
- Memory Card: Horizontal progress bar + numerical breakdown (used/total)
- Disk Card: Donut/ring chart showing storage distribution + available space
- Network Card: Dual line chart (upload/download) with live transfer rates
- Battery Card: Battery icon representation + percentage + time estimate

#### 2. Graph Components
**Line Charts:**
- Height: h-32 to h-40 for adequate detail
- Grid lines: Subtle, horizontal only
- Line stroke: 2-3px width, smooth curves
- No data points on line (continuous visualization)
- Y-axis: Minimal labels (0%, 50%, 100%)
- X-axis: Time markers (subtle, every 15-20 seconds)

**Progress Bars:**
- Height: h-2 to h-3
- Rounded ends: rounded-full
- Animated fill for real-time updates (transition-all duration-300)

**Donut Charts:**
- Stroke width: 8-10px
- Center: Numerical percentage display
- Arc animation on updates

#### 3. Navigation (Minimal)
**Header Bar:**
- Height: h-12
- Fixed position: sticky top-0
- Content: App title (text-sm font-semibold) + refresh indicator + timestamp
- Layout: Flexbox with justify-between

#### 4. Icons
**Library:** Heroicons (CDN)
**Usage:**
- CPU: ChipIcon or CpuChipIcon
- Memory: CircleStackIcon
- Disk: ServerIcon or ArchiveBoxIcon
- Network: SignalIcon or ArrowsRightLeftIcon  
- Battery: BatteryFullIcon (with variants)
**Size:** w-5 h-5 for card headers

---

### D. Animations

**Critical Principle:** Minimize animations to prevent distraction during monitoring.

**Permitted Animations:**
- Data transitions: smooth value changes (duration-300)
- Graph updates: Subtle line shifts, no dramatic effects
- Progress bar fills: Linear transitions matching refresh rate

**Forbidden:**
- Card hover effects
- Loading spinners (use static refresh indicator)
- Entrance animations
- Parallax or scroll effects

---

## Dashboard-Specific Guidelines

**Information Density Strategy:**
- 6 primary metrics maximum on single screen
- No scrolling required at 1280×720 resolution
- Each card is self-contained and independently scannable

**Real-Time Update Behavior:**
- Values update in-place without layout shift
- Graphs scroll/shift to show latest data
- Visual consistency during 2-3 second refresh cycles

**Visual Hierarchy:**
1. Large numerical values (what users glance at first)
2. Trend visualization (graphs showing change over time)
3. Labels and context (minimal but present)
4. Timestamp/metadata (footer area)

**Accessibility:**
- High contrast ratios for text (WCAG AAA on small display)
- Tabular numbers for alignment consistency
- Clear visual separation between cards
- No color-only indicators (pair with icons or patterns)

---

## Critical Constraints for 5-Inch Display

- **No wasted space:** Every pixel serves data delivery
- **Touch targets:** Minimum 44×44px if interactive elements exist
- **Font floor:** Never below text-xs (12px) for readability
- **Padding economy:** Generous enough for clarity, tight enough for density
- **Single-screen completeness:** All stats visible without scrolling

**Viewport Management:** Use h-screen for container; cards fill available space using CSS Grid auto-fit/auto-fill patterns.