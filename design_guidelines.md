# Matrix Calculator - Design Guidelines

## Design Approach
**Selected Approach:** Design System - Material Design with Calculator Aesthetics
**Rationale:** As a utility-focused mathematical tool, the interface prioritizes clarity, precision, and efficiency. Drawing inspiration from modern scientific calculators (Desmos, Symbolab) and Material Design principles for structured data visualization.

## Layout Architecture

**Single-Page Application Structure:**
- Full viewport layout (100vh) with no scrolling required
- Two-column desktop layout (60/40 split):
  - Left: Matrix input and operations panel
  - Right: Results and history panel
- Mobile: Stacked single column with collapsible sections

**Spacing System:**
Tailwind units: 2, 4, 6, 8, 12, 16
- Component padding: p-4, p-6
- Section gaps: gap-4, gap-6
- Container margins: m-4, m-6

## Typography Hierarchy

**Font Stack:** 
- Primary: 'Inter' (Google Fonts) - clean, mathematical readability
- Monospace: 'JetBrains Mono' (Google Fonts) - matrix display

**Scale:**
- Page title: text-2xl font-bold
- Section headers: text-lg font-semibold
- Matrix values: text-base font-mono
- Button labels: text-sm font-medium
- Help text: text-xs

## Component Library

**Matrix Input Grid:**
- Dynamic grid system (CSS Grid) for 2x2, 3x3, 4x4 matrices
- Input cells: square aspect ratio, centered text, monospace font
- Cell borders with rounded corners (rounded-md)
- Clear visual separation between matrices when multiple inputs required

**Operation Controls:**
- Dimension selector: Segmented button group (2x2, 3x3, 4x4)
- Operation tabs: Horizontal tab bar (Add, Subtract, Multiply, Scalar, Determinant, Transpose)
- Primary action button: Full-width, prominent "Calculate" button
- Secondary actions: "Clear" and "Swap Matrices" buttons in button group

**Results Display:**
- Matrix output in bordered container with rounded-lg
- Highlighted result section with subtle border treatment
- Step-by-step breakdown (for determinant calculations) in accordion pattern
- History panel: Card-based layout showing recent calculations

**Navigation:**
- Top header bar with app title and dimension/operation controls
- No traditional navigation needed (single-purpose app)

**Form Elements:**
- Number inputs with increment/decrement buttons
- Clear focus states on all interactive elements
- Consistent border radius (rounded-md for inputs, rounded-lg for containers)

**Icons:**
Use Heroicons (CDN):
- Plus/minus icons for operations
- Calculator icon for header
- Arrow icons for swap function
- X icon for clear actions

## Animations
**Minimal, purposeful motion:**
- Matrix swap: 200ms ease-in-out transform
- Result reveal: 150ms fade-in
- Tab switching: 100ms transition

## Layout Specifications

**Desktop (lg:):**
```
Grid layout: grid-cols-5 gap-6
- Matrix inputs: col-span-3
- Results panel: col-span-2
- Operation controls: Full-width row above grid
```

**Container Constraints:**
- Max width: max-w-7xl
- Centered: mx-auto
- Padding: px-4 lg:px-8

**Matrix Grid Cells:**
- Min-width: w-16
- Square cells: aspect-square
- Gap between cells: gap-2

## Accessibility
- All inputs have labels (visually hidden if needed)
- Keyboard navigation for matrix cells (arrow keys)
- Clear focus indicators on all interactive elements
- ARIA labels for operation buttons
- Error messages for invalid operations (e.g., incompatible dimensions)

## Images
**No hero images required.** This is a utility application focused on functionality.

## Key Design Principles
1. **Mathematical Precision:** Monospace fonts, aligned grids, clear numerical hierarchy
2. **Immediate Feedback:** Results update dynamically, clear error states
3. **Progressive Disclosure:** Hide complexity (determinant steps) in expandable sections
4. **Calculator Familiarity:** Button layouts and interactions mirror physical calculators