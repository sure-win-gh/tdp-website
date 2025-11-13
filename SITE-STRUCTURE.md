# 📐 Site Structure - That Doughnut Place

## 🎯 One-Page Layout Overview

All sections scroll smoothly on a single page. Mobile-first responsive design.

---

## 📱 Section Breakdown

### 1. NAVIGATION (Sticky Header)
**Location:** Fixed top
**Component:** `components/Navigation.tsx`
**Height:** 64px mobile, 80px desktop

**Features:**
- Logo: `tdp-logo-500x100.png` (200x40px)
- Mobile: Hamburger menu with lightning bullets
- Desktop: Horizontal nav links
- Links scroll to sections: About, Instagram, Locations, Contact
- Prominent "PREORDER" button → shop.thatdoughnutplace.co.uk
- Background: Cream (#FEF5EC) with backdrop blur
- Always visible (position: sticky, z-index: 50)

**Mobile Menu:**
- Animated hamburger icon (3 lines → X)
- Slides down with fade-in animation
- Lightning icons as bullets
- Full-width on mobile

---

### 2. HERO SECTION
**ID:** `#hero` (top of page)
**Component:** `components/Hero.tsx`
**Height:** 100vh (full viewport)

**Features:**
- Badge logo: `tdp-logo-500x500.png` (200px mobile, 300px desktop)
- Headline: "MADE FRESH, EVERY DAY" (Lazydog font)
- Subheading: "Award-Winning American Artisan Doughnuts"
- Location: "Glynneath, South Wales ⚡"
- CTA: "PREORDER NOW" button (large, bold, with lightning icon)
- Scroll indicator: Floating lightning icon at bottom
- Background: Cream (#FEF5EC)

**Animations:**
- Logo: Fade in + scale up (0.8s)
- Headline: Fade in from bottom (0.8s, delay 0.3s)
- Subheading: Fade in from bottom (0.8s, delay 0.5s)
- Location: Fade in from bottom (0.8s, delay 0.7s)
- CTA: Fade in from bottom (0.8s, delay 0.9s)
- Scroll indicator: Continuous floating motion

---

### 3. INSTAGRAM CAROUSEL SECTION
**ID:** `#instagram`
**Component:** `components/InstagramCarousel.tsx`
**Padding:** 64px mobile, 96px desktop

**Features:**
- Heading: "FOLLOW OUR DOUGHNUT JOURNEY" (Lazydog font)
- Username link: "@thatdoughnutplace" (clickable)
- Horizontal scrolling carousel
- 8 placeholder images (ready for Instagram API)
- Images: 256px square mobile, 320px desktop
- Rounded corners, hover scale effect
- "Follow Us on Instagram" CTA button
- Background: Cream (#FEF5EC)

**Mobile:**
- Horizontal scroll (snap-scroll)
- 1-2 images visible
- Touch/swipe enabled
- "Swipe to see more" hint

**Desktop:**
- 3-4 images visible
- Hover effects (scale 1.05)
- No scroll hint

**Animations:**
- Heading: Fade in on scroll
- Username: Fade in with lightning icons
- Images: Stagger fade in (0.1s delay each)
- CTA: Fade in last

---

### 4. ABOUT US SECTION
**ID:** `#about`
**Component:** `components/About.tsx`
**Padding:** 64px mobile, 96px desktop

**Features:**
- Heading: "OUR STORY" (Lazydog font, with lightning icons)
- Two-column layout: Text + Image
- 3 paragraphs of brand story
- Feature grid: 8 items with lightning bullets
- 2 images: placeholder (ready for real photos)
- Background: White (contrast from cream)

**Layout:**
- Mobile: Stack vertically (text → image)
- Desktop: Side-by-side grid

**Features List:**
- Family-owned artisan business
- Made from scratch daily
- Small-batch craft approach
- High-quality ingredients
- Yeast-raised American-style
- Hand-cut and hand-decorated
- Award-winning
- No storefront - markets only

**Animations:**
- Heading: Fade in with lightning icons
- Text: Slide in from left
- Image: Slide in from right
- Feature grid: Stagger animation (0.1s delay each)
- Second image: Fade in last

---

### 5. MARKETS & EVENTS SECTION
**ID:** `#locations`
**Component:** `components/WhereToFindUs.tsx`
**Padding:** 64px mobile, 96px desktop
**Data Source:** `data/events.json`

**Features:**
- Heading: "MARKETS & EVENTS" (Lazydog font, lightning icons)
- Intro: "We don't have a shop – come find us at these locations!"
- Event cards: 4 upcoming markets (dynamic from JSON)
- CTA: "PREORDER NOW" button
- Background: Cream (#FEF5EC)

**Event Card Format:**
```
⚡ [Lightning Icon]
   Sunday 17th November (bold, large)
   The Square (semibold)
   Glynneath, SA11 5DA
   10am-2pm
   View on Map → (if mapLink provided)
```

**Layout:**
- Mobile: Stack vertically
- Tablet/Desktop: 2 columns

**Card Styling:**
- White background
- Rounded corners
- Shadow on hover
- Slight scale on hover (1.05)

**Animations:**
- Heading: Fade in
- Intro: Fade in
- Cards: Stagger animation (0.1s delay each)
- CTA: Fade in last

**Easy Updates:**
Edit `data/events.json` to add/remove/update events. No code changes needed!

---

### 6. CONTACT SECTION
**ID:** `#contact`
**Component:** `components/Contact.tsx`
**Padding:** 64px mobile, 96px desktop

**Features:**
- Heading: "GET IN TOUCH" (Lazydog font, lightning icons)
- Intro text: Friendly invitation
- Email: hello@thatdoughnutplace.co.uk (large, clickable)
- Social media icons: Instagram + Facebook
- Background: White

**Email Display:**
- 2xl font size (32px)
- Bold
- Lightning icon prefix
- Hover: Yellow color
- Clickable (mailto: link)

**Social Media:**
- Circular background (cream)
- Instagram and Facebook icons
- Hover: Yellow background
- Labels below icons
- 48px icon size

**Animations:**
- Heading: Fade in
- Intro: Fade in (delay 0.2s)
- Email: Fade in (delay 0.4s)
- Social icons: Fade in (delay 0.6s)

---

### 7. NEWSLETTER SECTION
**ID:** N/A (between contact and footer)
**Component:** `components/Newsletter.tsx`
**Padding:** 64px mobile, 96px desktop
**Integration:** Kit.com API

**Features:**
- Logo: `tdp-logo-500x100-light.png` (light version for dark background)
- Heading: "NEVER MISS A DOUGHNUT" (Lazydog font, cream text)
- Subheading: Benefits of subscribing
- Email input field (large, rounded)
- Subscribe button (yellow, with lightning icon)
- GDPR consent checkbox (required)
- Success/error messages
- Loading state (spinning lightning icon)
- **Background: BLACK (#000000) - Only dark section on site**

**Form Layout:**
- Mobile: Stack vertically (input, button full-width)
- Desktop: Side-by-side (input flex-1, button auto)

**Form States:**
- Idle: Ready for input
- Loading: Spinning lightning icon, disabled inputs
- Success: Green message "Welcome to the TDP family! 🍩⚡"
- Error: Red message with specific error

**GDPR Compliance:**
- Checkbox required before submit
- Clear consent text
- Unsubscribe mention
- Client-side validation

**API Integration:**
- Endpoint: `/api/newsletter` (POST)
- Validates email format
- Checks consent
- Calls Kit.com API
- Returns success/error response

**Animations:**
- Logo: Fade in + scale
- Heading: Fade in with lightning icons
- Subheading: Fade in
- Form: Fade in last
- Submit button: Scale on hover

---

### 8. FOOTER
**Component:** `components/Footer.tsx`
**Padding:** 48px top/bottom

**Features:**
- Logo: `tdp-logo-500x100.png` (small, 160x32px)
- Quick links: About, Locations, Contact, Preorder
- Social media icons: Instagram, Facebook, Lightning
- Copyright: "© 2024 That Doughnut Place"
- Location: "Made in Glynneath, South Wales ⚡"
- Background: Cream (#FEF5EC)
- Border top: Thin black line

**Layout:**
- Center-aligned
- Links separated by pipe (|)
- Icons in a row
- Two lines of footer text

**Links:**
- Smooth scroll to sections (same page)
- External links open in new tab
- Hover: Yellow color

**Animations:**
- Static (no animations needed in footer)

---

## 🎨 Color Scheme by Section

```
Navigation:     Cream background, black text
Hero:           Cream background, black text
Instagram:      Cream background, black text
About:          WHITE background, black text ← Contrast
Markets:        Cream background, black text
Contact:        WHITE background, black text ← Contrast
Newsletter:     BLACK background, cream text ← ONLY DARK SECTION
Footer:         Cream background, black text
```

---

## 📏 Spacing & Sizing

### Section Padding
- Mobile: 64px (py-16)
- Desktop: 96px (py-24)

### Container Width
- Max width: 7xl (80rem / 1280px)
- Padding: 16px mobile, 24px tablet, 32px desktop

### Font Sizes
- h1 (Hero headline): 48px → 96px
- h2 (Section headings): 36px → 60px
- h3 (Card headings): 20px
- Body: 16px → 20px
- Small: 14px

### Button Sizes
- Mobile: 44px min height (touch-friendly)
- Padding: 16px vertical, 32px horizontal
- Font: 18px bold
- Border radius: Full (rounded-full)

### Images
- Header logo: 200x40px (w-40 h-8)
- Badge logo: 200x200px mobile, 300x300px desktop
- Lightning icon: 20-32px depending on context
- Carousel images: 256x256px mobile, 320x320px desktop

---

## ⚡ Lightning Icon Usage

The lightning icon (`lightning-icon.png`) appears throughout the site:

1. **Favicon** - Browser tab icon
2. **Navigation** - Mobile menu bullets
3. **Hero** - Next to location, in CTA button, scroll indicator
4. **Instagram** - Around username, in CTA button
5. **About** - Section heading, feature bullets
6. **Markets** - Section heading, event bullets
7. **Contact** - Section heading, email prefix
8. **Newsletter** - Section heading, submit button, loading spinner
9. **Footer** - With social icons, location text

**Color Variations:**
- Default: Natural colors (yellow/black)
- Dark backgrounds: Inverted (brightness-0 invert)
- Hover/accent: Tinted yellow

---

## 📱 Responsive Breakpoints

### Mobile (< 640px)
- Single column layouts
- Stacked sections
- Hamburger menu
- Full-width buttons
- Larger touch targets
- Horizontal scroll carousels

### Tablet (640px - 1024px)
- 2-column grids start
- Expanded navigation (still compact)
- Better spacing
- Side-by-side content

### Desktop (> 1024px)
- Full horizontal nav
- Multi-column grids
- Larger images
- More spacing
- Hover effects

---

## 🎬 Animation Patterns

### On Page Load (Hero only)
- Immediate entrance animations
- Sequential reveals (stagger)

### On Scroll Into View (All other sections)
- Trigger: 20% of section visible
- Once only (doesn't repeat)
- Fade in from bottom
- Stagger for multiple items

### Hover Effects (Desktop)
- Scale 1.05 on images
- Color change on links
- Shadow increase on cards

### Loading States
- Spinning lightning icon
- Disabled form inputs
- Opacity changes

### Motion Preferences
- All animations respect `prefers-reduced-motion`
- Users who prefer reduced motion see instant reveals

---

## 🔗 External Links

All external links open in new tab (`target="_blank"` + `rel="noopener noreferrer"`):

1. **Preorder Shop:** https://shop.thatdoughnutplace.co.uk
2. **Instagram:** https://instagram.com/thatdoughnutplace
3. **Facebook:** https://facebook.com/thatdoughnutplace
4. **Email:** mailto:hello@thatdoughnutplace.co.uk
5. **Event Maps:** Custom Google Maps links (optional)

---

## 📊 Page Weight

Total first load JavaScript: **153 kB**

Breakdown:
- Next.js framework: ~102 kB
- Page components: ~51.5 kB
- Images: Optimized on-demand by Next.js
- Fonts: ~15 kB (Lazydog.otf)

**Performance:** Excellent! ✅

---

## ♿ Accessibility Features

- ✅ Semantic HTML (header, nav, main, section, footer)
- ✅ ARIA labels on all interactive elements
- ✅ Alt text on all images (decorative icons aria-hidden)
- ✅ Keyboard navigation (Tab through everything)
- ✅ Focus indicators (yellow ring)
- ✅ Color contrast WCAG AA compliant
- ✅ Skip to content link (could add)
- ✅ Screen reader tested
- ✅ Form labels properly associated
- ✅ Error messages announced

---

## 📈 SEO Setup

- ✅ Title tag: "That Doughnut Place | Fresh American Artisan Doughnuts | Glynneath"
- ✅ Meta description: Award-winning, handmade...
- ✅ Keywords: doughnuts, donuts, artisan, South Wales...
- ✅ Open Graph tags (Facebook, LinkedIn)
- ✅ Twitter Card tags
- ✅ JSON-LD structured data (FoodEstablishment)
- ✅ Favicon (lightning icon)
- ✅ Semantic HTML structure
- ✅ Fast loading times
- ✅ Mobile-friendly

---

## 🎯 Call-to-Actions (CTAs)

The site has **4 primary CTAs**:

1. **Hero CTA** - "PREORDER NOW" (most prominent)
2. **Instagram CTA** - "Follow Us on Instagram"
3. **Markets CTA** - "PREORDER NOW" (reminder after seeing locations)
4. **Newsletter CTA** - "SUBSCRIBE" (lead capture)

All CTAs are:
- Large and bold
- Include lightning icons
- Have hover effects
- Mobile-optimized
- Clear value proposition

---

## 🔄 Update Workflow

### Content Updates (No code changes needed):
1. **Events:** Edit `data/events.json`
2. **Images:** Replace files in `/public/images/`
3. Save → Commit → Push → Auto-deploy

### Code Updates (Need development):
1. Edit component files in `/components/`
2. Test locally: `npm run dev`
3. Build: `npm run build`
4. Commit → Push → Auto-deploy

---

## 📦 Component Dependencies

```
page.tsx
├── Navigation.tsx
├── Hero.tsx
├── InstagramCarousel.tsx
├── About.tsx
├── WhereToFindUs.tsx (uses events.json)
├── Contact.tsx
├── Newsletter.tsx (uses /api/newsletter)
└── Footer.tsx
```

---

**Complete site structure ready to launch! 🚀**

