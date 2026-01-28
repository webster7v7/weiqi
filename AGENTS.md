# AGENTS.md

This file provides essential guidelines for AI agents working in this repository.

---

## Project Overview

**Type:** React + TypeScript + Vite single-page application (围棋/Go board game informational site)

**Tech Stack:**
- React 19.2.0, TypeScript 5.9.3, Vite 7.2.4
- Radix UI components (shadcn/ui pattern)
- Tailwind CSS with custom Chinese-inspired design tokens
- GSAP for scroll animations and effects
- Lucide-react for icons

---

## Commands

```bash
# Development
npm run dev              # Start Vite dev server

# Build & Quality
npm run build           # TypeScript check + production build (tsc -b && vite build)
npm run lint            # Run ESLint
npm run preview         # Preview production build

# Testing
# Note: No test framework is currently configured in this project
```

**Running a single test:** Not applicable - tests not set up yet.

---

## Code Style Guidelines

### Imports

- Use explicit named imports, avoid `import * as X` when possible
- Separate external library imports from local imports
- Use path alias `@/*` for src directory imports (configured in tsconfig and vite.config)

```typescript
// ✅ Correct
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ChevronDown } from 'lucide-react';
import Navigation from './components/custom/Navigation';
import { cn } from '@/lib/utils';

// ❌ Avoid
import * as React from "react";  // (except in UI components using Radix primitives)
```

### Formatting

- ESLint flat config with recommended rules
- No Prettier config - follow ESLint and existing patterns
- Target: ES2020, ECMAScript modules
- Lint all files before committing: `npm run lint`

### TypeScript

- Strict mode enabled
- Type all props explicitly
- Use proper React.FC types or direct function declarations
- No `any` types - use `unknown` or proper interfaces

```typescript
// ✅ Correct
const Hero = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);
  // ...
};

function Button({ className, variant, size }: ButtonProps) {
  // ...
}

// ❌ Avoid
const Hero = () => {
  const [mousePos, setMousePos]: any = useState({ x: 0, y: 0 });
  // ...
};
```

### Naming Conventions

| Entity | Convention | Example |
|---------|------------|---------|
| Components | PascalCase | `Hero`, `Navigation`, `Button` |
| Hooks | camelCase with `use` prefix | `useIsMobile`, `useEffect` |
| Utilities | camelCase | `cn()`, `formatDate()` |
| Constants | UPPER_SNAKE_CASE | `MOBILE_BREAKPOINT` |
| CSS classes | kebab-case | `.font-calligraphy`, `.paper-texture` |
| CSS variables | kebab-case with prefix | `--color-wood`, `--color-ink` |

### Styling

- Primary utility: `cn()` from `@/lib/utils` for className merging (clsx + tailwind-merge)
- Use Tailwind utility classes as primary styling method
- Custom CSS classes defined in `src/index.css` for project-specific effects
- Design tokens defined as CSS variables in `:root` (color-wood, color-ink, color-paper, color-jade)

```typescript
// ✅ Correct - Use cn() for conditional classes
<div className={cn(
  "base-class",
  isActive && "active-class",
  className
)} />

// ❌ Avoid - Don't manually merge classes
<div className={`base-class ${isActive ? "active-class" : ""} ${className}`} />
```

### Error Handling

- No specific error handling patterns observed yet
- When implementing: prefer explicit error boundaries and user-friendly error messages

### Component Patterns

- Functional components with hooks (no class components)
- Use `useRef` for DOM element references (especially for GSAP animations)
- Cleanup GSAP contexts in useEffect returns

```typescript
// ✅ Correct pattern for GSAP animations
const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(heroRef.current, { opacity: 1, duration: 1 });
    }, heroRef);

    return () => ctx.revert(); // Important cleanup
  }, []);
};
```

### File Structure

```
src/
├── components/
│   ├── ui/           # Radix UI primitives (shadcn/ui pattern)
│   └── custom/       # Custom application components
├── sections/         # Page sections (Hero, Origin, Rules, etc.)
├── hooks/            # Custom React hooks (use-mobile.ts)
├── lib/              # Utilities (utils.ts - cn() helper)
├── App.tsx           # Root component
└── main.tsx          # Entry point
```

### UI Components (shadcn/ui pattern)

- Use class-variance-authority (cva) for component variants
- Export both component and variant props
- Use Radix UI primitives with data attributes for styling

```typescript
// Pattern from src/components/ui/button.tsx
const buttonVariants = cva("base-classes", {
  variants: {
    variant: { default: "...", destructive: "..." },
    size: { default: "...", sm: "...", lg: "..." }
  },
  defaultVariants: { variant: "default", size: "default" }
});
```

---

## Key Constraints

1. **No type suppression**: Never use `as any`, `@ts-ignore`, `@ts-expect-error`
2. **Path alias**: Always use `@/*` instead of relative imports where possible
3. **Animation cleanup**: Always revert GSAP contexts in useEffect cleanup
4. **Responsive**: Mobile-first with breakpoint at 768px (use `use-mobile` hook)
5. **Accessibility**: Use semantic HTML, proper ARIA labels, keyboard navigation support

---

## Additional Notes

- Project uses GSAP ScrollTrigger for scroll-based animations
- Custom Chinese aesthetic with ink wash, paper textures, and traditional colors
- Google Fonts: Noto Serif SC (body), ZCOOL XiaoWei (calligraphy headings)
- No test framework configured - tests should be added before critical features
