# Growwstacks Landing Page - Design Guidelines

## Color Scheme (MUST USE EXACTLY)
- **Primary Brand**: #00C853 (Vibrant Green - CTAs, accents, highlights)
- **Secondary**: #E8F5E9 (Pale Mint - backgrounds, sections)
- **Dark Text**: #2D3748 (Charcoal - headings)
- **Body Text**: #4A5568 (Gray - paragraphs)
- **White**: #FFFFFF (backgrounds)
- **Light Gray**: #F7FAFC (alternate sections)

## Typography
- **Headings**: 'Inter' or 'Poppins' (bold, modern)
- **Body**: 'Inter' or 'Open Sans' (readable)
- **Sizes**: H1: 3rem (mobile: 2rem) | H2: 2.5rem (mobile: 1.75rem) | H3: 1.5rem | Body: 1rem
- **Line height**: 1.6 for body text

## Layout System
- **Max width**: 1400px centered
- **Section padding**: 80px vertical, 20px horizontal (mobile: 60px vertical)
- **Spacing**: Use Tailwind units: 2, 4, 8, 12, 16, 20, 24 (p-4, m-8, gap-12, etc.)
- **Alternating backgrounds**: White (#FFFFFF) and Light Gray (#F7FAFC) sections
- **Mobile-first**: Breakpoints at 768px (md), 1024px (lg), 1440px (xl)

## Component Styling
- **Buttons**: 8px border-radius, bold text, padding 12px 32px, hover lift effect
- **Cards**: White background, subtle shadow (shadow-md), 12px border-radius, hover lift with shadow-lg
- **Icons**: Use Lucide React or Font Awesome, consistent sizing within sections
- **Borders**: Service cards use color-coded left borders (4px): Red, Blue, Orange, Green, Purple, Gray

## Page Structure (14 Sections)

### 1. Navigation (Fixed/Sticky)
- Logo: "Growwstacks" with >> green arrows
- Menu: Home | Services | Industries | Tools | Why Us | AI Store | Contact
- CTA: "Book Consultation" (green bg, white text)
- Mobile: Hamburger menu

### 2. Hero Section
- Gradient background with network diagram animation
- Main headline, subheadline, description paragraph
- Two CTAs: Primary green button + Secondary outline button
- Stats bar: 4 metrics (2000+ Clients, 6 Years, 50 Developers, ROI)

### 3. Partner Badges
- Light gray background
- 4 logo badges in row: Make.com Platinum, Monday.com Master, Zapier Certified, n8n

### 4. AI-First Delivery
- Two-column layout: Green-themed left (AI Solutions) + Brown/Gold-themed right (AI-Powered Delivery)
- Each column: 5 bullet points with checkmarks
- Bottom banner with two results statements

### 5. Services Section
- 6 cards in grid (2x3 desktop, stack mobile)
- Color-coded borders: Sales (Red), Support (Blue), HR (Orange), Finance (Green), Operations (Purple), Security (Gray)

### 6. Industries Section
- 6 cards in grid (2x3)
- Each with 4 specific workflow bullet points

### 7. Tools & Platforms
- Light mint background (#E8F5E9)
- Category pills at top (8 categories)
- 35+ tool logos in organized 7-row grid

### 8. Why Choose Us
- 5 horizontal cards with icons and descriptions

### 9. Delivery Excellence
- 6 expandable accordion items with detailed descriptions

### 10. Client Testimonials
- 3 video testimonial cards
- Each: video thumbnail, name, company, quote, 5-star rating

### 11. AI Store CTA
- Light mint background
- Feature bullets, screenshot, large green CTA button

### 12. Why Us (Alternative)
- Visual: Large Make.com + Zapier logos with shapes
- 5 key points with icons

### 13. Final CTA
- Contact info (website, email, phone, social)
- Large green "Book a Consultation Call" button
- White background with subtle geometric patterns

### 14. Footer
- 4 columns: Company, Services, Resources, Contact
- Bottom bar with copyright and links

## Animations & Interactions
- **Scroll animations**: Fade-in, slide-up using Intersection Observer or AOS library
- **Hover effects**: Cards lift with enhanced shadow, buttons brighten
- **Smooth scroll**: Anchor links with smooth behavior
- **Accordion**: Expand/collapse with smooth transitions
- **Mobile menu**: Slide-in animation for hamburger menu

## Images
- **Hero**: Network diagram of connected app logos (abstract illustration/animation)
- **AI Store**: Screenshot of AI store interface
- **Testimonials**: Video thumbnails with play buttons
- **Logo grid**: 35+ tool/platform logos as specified
- All images lazy-loaded for performance

## Accessibility
- ARIA labels for interactive elements
- Keyboard navigation for all interactive components
- Sufficient color contrast (all text meets WCAG AA)
- Focus states visible on all interactive elements