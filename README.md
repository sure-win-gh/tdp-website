# That Doughnut Place - Website

A modern, mobile-first one-page website for That Doughnut Place - an award-winning, family-owned artisan doughnut business in Glynneath, South Wales.

## 🍩 Project Overview

This website showcases fresh, handmade, yeast-raised American-style doughnuts made from scratch daily. The site features:

- Stunning hero section with animated badge logo
- Instagram carousel integration (currently using placeholders)
- About section highlighting the craft and quality
- Markets & events location finder
- Contact section with email and social links
- Newsletter signup with Kit.com integration
- Fully responsive, mobile-first design
- Beautiful Framer Motion animations throughout

## 🚀 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Fonts:** Lazydog (custom font for headers)
- **Newsletter:** Kit.com API integration

## 🎨 Brand Colors

- **Background:** `#FEF5EC` (warm cream)
- **Text:** `#000000` (black)
- **Accent:** `#F4D03F` (yellow lightning bolts)

## 📁 Project Structure

```
tdp/
├── app/
│   ├── api/
│   │   └── newsletter/
│   │       └── route.ts          # Newsletter API endpoint
│   ├── globals.css               # Global styles & Tailwind imports
│   ├── layout.tsx                # Root layout with metadata & fonts
│   └── page.tsx                  # Main home page
├── components/
│   ├── About.tsx                 # About Us section
│   ├── Contact.tsx               # Contact section
│   ├── Footer.tsx                # Footer component
│   ├── Hero.tsx                  # Hero section with badge logo
│   ├── InstagramCarousel.tsx     # Instagram feed carousel
│   ├── Navigation.tsx            # Sticky navigation with mobile menu
│   ├── Newsletter.tsx            # Newsletter signup form
│   └── WhereToFindUs.tsx         # Markets & events section
├── data/
│   └── events.json               # Market/event data (easy to update)
├── lib/
│   ├── newsletter.ts             # Kit.com API client
│   └── types.ts                  # TypeScript type definitions
├── public/
│   ├── fonts/
│   │   └── Lazydog.otf          # Display font
│   └── images/
│       ├── tdp-logo-500x100.png             # Header logo
│       ├── tdp-logo-500x100-light.png       # Logo for dark backgrounds
│       ├── tdp-logo-500x500.png             # Badge logo (hero)
│       ├── lightning-icon.png                # Favicon & decorative icon
│       └── elementor-placeholder-image.png  # Placeholder images
└── .env.local                    # Environment variables (API keys)
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   The `.env.local` file is already configured with:
   ```
   NEXT_PUBLIC_KITCOM_API_KEY=0qVjubUtWjgUZMIypfYLfg
   NEXT_PUBLIC_KITCOM_FORM_ID=8769027
   NEXT_PUBLIC_INSTAGRAM_TOKEN=6118b109dcd6893e9edb2bc63b03400c
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📝 Updating Content

### Update Markets & Events

Edit `data/events.json`:

```json
[
  {
    "date": "Sunday 17th November",
    "eventName": "The Square",
    "location": "Glynneath, SA11 5DA",
    "time": "10am-2pm",
    "mapLink": "https://maps.google.com/?q=Glynneath+Square"
  }
]
```

### Replace Placeholder Images

1. Replace images in `/public/images/`
2. Keep the same filenames or update the component imports
3. For Instagram carousel, replace the placeholder array in `components/InstagramCarousel.tsx`

## 🎯 Key Features

### Navigation
- Sticky header with smooth scroll to sections
- Hamburger menu on mobile with lightning icon bullets
- Prominent "PREORDER" CTA button

### Hero Section
- Full viewport height with centered content
- Badge logo (500x500px) with fade-in animation
- Lazydog font for headline
- Floating lightning icon scroll indicator

### Instagram Carousel
- Horizontal scroll on mobile
- Hover effects on desktop
- Currently uses placeholder images (ready for Instagram API integration)
- Click to open Instagram profile

### About Section
- Two-column layout (text + image)
- Feature grid with lightning icon bullets
- Parallax image effects

### Markets & Events
- Dynamic event cards loaded from JSON
- Lightning icon bullets
- Hover animations
- Optional Google Maps links

### Contact Section
- Large, clickable email link
- Social media icons with hover effects
- Clean, minimal design

### Newsletter Section
- **Black background with light logo**
- Kit.com API integration
- GDPR-compliant with consent checkbox
- Client-side validation
- Loading states with spinning lightning icon
- Success/error messages

### Footer
- Quick links with smooth scroll
- Social media icons
- Copyright with current year
- "Made in Glynneath" with lightning icon

## ⚡ Performance

The build output shows:
- **First Load JS:** 153 kB (excellent for a feature-rich site)
- **Static Generation:** All pages pre-rendered
- **Optimized Images:** Using Next.js Image component
- **Font Optimization:** Local font with display swap

## 📱 Responsive Design

- **Mobile-first approach**
- Touch-friendly buttons (minimum 44px height)
- Readable font sizes (16px+ for body text)
- Tested breakpoints:
  - Mobile: < 640px
  - Tablet: 640px - 1024px
  - Desktop: > 1024px

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels on all interactive elements
- Alt text on all images (decorative icons have aria-hidden)
- Keyboard navigation support
- Focus states with yellow ring
- Color contrast meets WCAG AA standards
- Respects `prefers-reduced-motion`

## 🔧 Customization

### Changing Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  'tdp-cream': '#FEF5EC',  // Background
  'tdp-yellow': '#F4D03F', // Accent
  'tdp-black': '#000000',  // Text
}
```

### Changing Fonts

Edit `app/layout.tsx` to modify the Lazydog font setup or replace the font file in `/public/fonts/`.

## 🚢 Deployment

### Recommended: Vercel

1. Push code to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

Vercel automatically:
- Builds and deploys on push
- Provides edge network CDN
- Enables built-in analytics
- Manages environment variables

### Alternative: Other Hosts

The site can be deployed to any Node.js hosting platform:
- Netlify
- Railway
- Render
- AWS
- DigitalOcean

## 📊 SEO

The site includes:
- **Meta tags:** Title, description, keywords
- **Open Graph:** For social media sharing
- **Twitter Cards:** For Twitter/X sharing
- **Structured Data (JSON-LD):** For search engines
- **Favicon:** Lightning icon in multiple sizes

## 🔐 Environment Variables

Keep `.env.local` secure and never commit it to version control (already in `.gitignore`).

Required variables:
- `NEXT_PUBLIC_KITCOM_API_KEY` - Kit.com API key
- `NEXT_PUBLIC_KITCOM_FORM_ID` - Kit.com form ID
- `NEXT_PUBLIC_INSTAGRAM_TOKEN` - Instagram token (for future integration)

## 📝 Future Enhancements

- [ ] Connect live Instagram API feed
- [ ] Add image gallery/lightbox
- [ ] Implement contact form with email delivery
- [ ] Add "Add to Calendar" buttons for events
- [ ] Google Analytics integration
- [ ] Cookie consent banner (if needed)
- [ ] Blog section for doughnut stories
- [ ] Online ordering integration

## 🆘 Troubleshooting

### Development Server Won't Start

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Images Not Loading

- Check that all images are in `/public/images/`
- Verify file names match exactly (case-sensitive)
- Clear Next.js cache: `rm -rf .next`

### Newsletter Not Working

- Verify API keys in `.env.local`
- Check Kit.com dashboard for form ID
- Check browser console for errors

## 📞 Support

For questions or issues:
- **Email:** hello@thatdoughnutplace.co.uk
- **Instagram:** [@thatdoughnutplace](https://instagram.com/thatdoughnutplace)

---

**Built with ⚡ and 🍩 for That Doughnut Place**

Glynneath, South Wales • Made Fresh, Every Day

