# Growwstacks Landing Page - Updated Design Guidelines

## Color Scheme (USE EXACTLY)
- **Primary**: #6366F1 (Indigo) - Primary CTAs, key highlights
- **Secondary**: #8B5CF6 (Purple) - Accents, secondary CTAs
- **Accent Cyan**: #06B6D4 - Interactive elements, icons
- **Dark**: #0F172A (Slate 900) - Headers, primary text
- **Body Text**: #475569 (Slate 600) - Paragraphs
- **Background**: #FFFFFF (White) - Main backgrounds
- **Alternate BG**: #F8FAFC (Slate 50) - Section alternates
- **Gradient**: Linear from #6366F1 to #8B5CF6 to #06B6D4 - Hero, accents

## Typography
- **Headings**: 'Inter' (700 weight) - Modern, clean
- **Body**: 'Inter' (400 weight) - Consistent readability
- **Sizes**: H1: 3.5rem (mobile: 2.25rem) | H2: 2.75rem (mobile: 1.875rem) | H3: 1.75rem | Body: 1.125rem
- **Line height**: 1.6 for body, 1.2 for headings

## Layout System
- **Max width**: 1400px centered containers
- **Section padding**: py-20 to py-32 desktop, py-12 to py-16 mobile
- **Spacing primitives**: Tailwind units 2, 4, 6, 8, 12, 16, 20, 24
- **Section backgrounds**: Alternate between white (#FFFFFF) and slate (#F8FAFC)
- **Breakpoints**: Mobile-first at md:768px, lg:1024px, xl:1440px

## Component Styling
- **Buttons**: 8px radius, py-3 px-8, font-semibold, gradient backgrounds with blur backdrop for hero overlay buttons
- **Cards**: White bg, shadow-lg on hover, 16px radius, border border-slate-200, transform hover:scale-105 transition
- **Icons**: Lucide React, consistent 24px sizing, cyan accent color (#06B6D4)
- **Service Cards**: Gradient left borders (4px) matching service themes
- **Glassmorphism**: For hero buttons - bg-white/10 backdrop-blur-md

## Page Structure (14 Sections)

### 1. Navigation (Sticky)
White background, shadow-sm on scroll, max-w-7xl container
- Logo: "Growwstacks" with gradient >> arrows (indigo-to-cyan)
- Menu: Home | Services | Industries | Tools | Why Us | AI Store | Contact
- CTA: Gradient button (indigo-to-purple), white text

### 2. Hero Section (100vh)
**Large Hero Image**: Futuristic AI network visualization - interconnected nodes, data streams, neural network patterns in deep blue/purple tones with glowing cyan connections. Abstract, high-tech aesthetic.
- Overlay: Gradient from transparent to dark-blue/20
- Content centered over image: H1, subtitle, description
- Two CTAs: Primary (gradient, blurred background) + Secondary (white/10 blurred outline)
- Stats bar at bottom: 4 metrics with gradient icons, glass morphism bg

### 3. Partner Badges
Slate background (#F8FAFC)
- 4 certification badges in row with subtle gray borders, centered

### 4. AI-First Delivery
White background, two-column grid (lg:grid-cols-2)
- Left: Purple gradient accent, "AI Solutions" with 5 checkmarks (cyan icons)
- Right: Cyan gradient accent, "AI-Powered Delivery" with 5 checkmarks
- Bottom banner: Full-width gradient bg with 2 key results

### 5. Services Section
Slate background, 6 cards grid (md:grid-cols-2 lg:grid-cols-3)
- Color-coded gradient borders: Sales (Red-Orange), Support (Blue), HR (Amber), Finance (Emerald), Operations (Purple), Security (Slate)
- Each card: Icon (24px, colored), title, description, hover lift effect

### 6. Industries Section
White background, 6 cards (md:grid-cols-2 lg:grid-cols-3)
- Industry icon, title, 4 bullet points with workflow examples
- Subtle cyan accent on icons

### 7. Tools & Platforms
Light slate background (#F8FAFC)
- Top: 8 category pills with gradient borders (scrollable mobile)
- Grid: 35+ tool logos in 7 rows, organized by category, grayscale with color on hover

### 8. Why Choose Us
White background, 5 cards in single column or 2-column layout
- Large gradient icons (indigo-purple), title, detailed description
- Alternating card alignments for visual interest

### 9. Delivery Excellence
Slate background, accordion with 6 expandable items
- Gradient indicators for active state, smooth expand/collapse transitions
- Icons for each delivery stage

### 10. Client Testimonials
White background, 3 video cards (lg:grid-cols-3)
- Video thumbnail with gradient play button overlay
- Name, company (cyan accent), quote, 5-star rating (indigo stars)

### 11. AI Store CTA
Gradient background (indigo-to-purple)
- White text, feature bullets with checkmarks
- Screenshot: AI store interface with modern dashboard
- Large white CTA button with shadow-xl

### 12. Why Us Visual
White background, centered layout
- Large tool logos (Make.com + Zapier) with geometric gradient shapes
- 5 key points grid below with gradient icons

### 13. Final CTA
Slate background with subtle circuit-board pattern
- Contact methods: Website, email, phone, social icons (cyan)
- Large centered gradient CTA button
- Supporting text with trust indicators

### 14. Footer
Dark background (#0F172A), white text
- 4 columns: Company, Services, Resources, Contact
- Bottom bar: Copyright, privacy links (slate-400 text)

## Images & Assets
- **Hero Image**: Large full-width AI network visualization (abstract futuristic tech)
- **AI Store Screenshot**: Modern dashboard interface showing automation workflows
- **Testimonial Thumbnails**: Professional video stills with gradient play overlays
- **Tool Logos**: 35+ platforms as PNG/SVG, grayscale default
- All images: Lazy-loaded, optimized WebP format

## Interactions
- **Scroll animations**: Fade-up on scroll using Intersection Observer
- **Card hovers**: Lift (translateY -4px) + enhanced shadow
- **Button states**: Built-in hover/active states (no custom overlay interactions)
- **Accordion**: Smooth height transitions (300ms ease)
- **Smooth scroll**: For anchor navigation
- **Mobile menu**: Slide-in from right with backdrop

## Accessibility
- ARIA labels on all interactive elements
- Keyboard navigation support throughout
- WCAG AA contrast compliance (white text on gradient backgrounds tested)
- Focus rings visible (cyan accent ring-2 ring-cyan-400)