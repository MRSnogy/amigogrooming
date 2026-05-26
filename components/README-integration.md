# Testimonials Component — Integration Guide

## Files created
```
components/
  ui/
    testimonials-columns-1.tsx   ← reusable column component
  testimonials-demo.tsx          ← ready-to-use section with Amigo data
```

## Usage in a Next.js page (e.g. src/app/page.tsx)

```tsx
import TestimonialsSection from "@/components/testimonials-demo";

export default function Home() {
  return (
    <main>
      {/* ...other sections... */}
      <TestimonialsSection />
    </main>
  );
}
```

## Required globals (src/app/globals.css)

Make sure your Tailwind CSS includes the shadcn CSS variables:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 40 30% 95%;   /* matches --bg: #F7F3EB */
    --foreground: 20 80% 8%;    /* matches --dark: #1C0E06 */
    --primary:    20 70% 25%;   /* matches --mid: #6B2E14  */
    --primary-foreground: 40 30% 98%;
  }
}
```

## Full project setup from scratch

```bash
# 1. Create Next.js project
npx create-next-app@latest amigo-grooming-app \
  --typescript --tailwind --eslint --app \
  --src-dir --import-alias "@/*"

cd amigo-grooming-app

# 2. Init shadcn
npx shadcn@latest init

# 3. Install motion
npm install motion

# 4. Copy files
# → components/ui/testimonials-columns-1.tsx
# → components/testimonials-demo.tsx

# 5. Run dev server
npm run dev
```
