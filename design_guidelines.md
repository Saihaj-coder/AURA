# AURA Website Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Stripe's credibility + Linear's clean typography + security-focused products (1Password, Cloudflare). This creates trust while maintaining modern sophistication appropriate for Y Combinator presentation.

## Core Design Principles
- **Trust First**: Every element reinforces credibility and technological capability
- **Clear Narrative**: Guide visitors from problem → solution → founders → action
- **Professional Polish**: YC-ready quality with attention to every detail
- **Balanced Sophistication**: Modern without being flashy, serious without being boring

## Typography System
**Primary Font**: Inter (Google Fonts) - modern, readable, tech-industry standard
**Secondary Font**: Space Grotesk (Google Fonts) - for headlines requiring impact

**Hierarchy**:
- Hero Headline: text-5xl md:text-6xl lg:text-7xl, font-bold
- Section Headlines: text-3xl md:text-4xl lg:text-5xl, font-bold
- Subsection Titles: text-xl md:text-2xl, font-semibold
- Body Text: text-base md:text-lg, leading-relaxed
- Small Text/Labels: text-sm, font-medium

## Layout & Spacing
**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 md:py-24 lg:py-32
- Component gaps: gap-6 md:gap-8 lg:gap-12
- Card padding: p-6 md:p-8
- Container: max-w-7xl mx-auto px-6 md:px-8

## Component Library

### Navigation
Sticky header with logo, minimal nav links (Problem, Solution, Founders), prominent "Early Access" CTA button with backdrop-blur-md

### Hero Section (Full viewport height: min-h-screen)
Large background image showing concerned person looking at phone/screen (conveys the threat of deepfakes)
Centered content with:
- AURA logo/wordmark
- Powerful headline: "Defend Truth in the Age of Deepfakes"
- Compelling subtitle explaining the mission
- Dual CTAs: Primary "Request Early Access" + Secondary "Watch Demo"
- Trust indicator: "Backed by Y Combinator" badge
- Buttons with backdrop-blur-lg background

### Problem Section (2-column layout on desktop)
Left: Bold statistics/facts about deepfake harm
Right: Real-world scenario illustrations or victim testimonials
Full-width quote highlighting the vulnerability gap

### Solution Overview
3-column grid showcasing core capabilities:
- Upload & Analyze
- AI-Powered Detection
- Instant Verification
Each with icon, title, description, and subtle card treatment

### How It Works
Step-by-step horizontal timeline (desktop) / vertical (mobile):
1. Upload suspicious video
2. AI analyzes thousands of markers
3. Receive detailed authenticity report
4. Share verified results
Include visual representation of the detection process

### Impact/Mission Section
Full-width statement about democratizing truth verification
Statistics grid (2x2): Videos analyzed, Accuracy rate, Users protected, Response time

### Founders Section
Side-by-side founder cards (2-column):
- Professional headshot images
- Name, title, brief background
- LinkedIn icons
Positioned as "The Team Behind AURA"

### Early Access/CTA Section
Centered, high-contrast section:
- Compelling headline: "Be Part of the Solution"
- Email capture form with inline button
- Supporting text about early access benefits
- Privacy assurance

### Footer
4-column grid: About AURA, Product, Company, Contact
Newsletter signup, social links, copyright, YC batch info

## Images

**Hero Image**: Large, impactful photo showing someone concerned while looking at their phone/laptop screen with soft vignette overlay. Should convey the serious nature of deepfake threats while remaining professional. Position: Full background with gradient overlay for text readability.

**Founder Headshots**: Professional photos of Saihajpreet Singh and Suzane Fernandes against neutral backgrounds. High-quality, approachable yet credible.

**Optional Supporting Images**: 
- Problem section: Abstract visualization of deepfake technology or concerned users
- Solution section: Clean UI mockup of AURA's interface showing analysis results

## Interaction & Motion
Minimal, purposeful animations:
- Subtle fade-up on scroll for section entries (once per session)
- Smooth hover states on cards (slight scale: scale-[1.02])
- No parallax, no continuous animations
- Form validation feedback

## Accessibility
- Semantic HTML throughout
- ARIA labels for all interactive elements
- Keyboard navigation support
- High contrast ratios (WCAG AA minimum)
- Focus indicators on all interactive elements

## Special Considerations
**Trust Signals Throughout**: YC badge, security indicators, privacy statements
**Social Proof Placeholders**: Ready for testimonials, press mentions, partnerships
**Mobile-First**: Ensure all content, especially the mission statement, reads powerfully on mobile