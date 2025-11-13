# ⚡ Quick Start Guide - That Doughnut Place Website

## 🎉 Your Website is Ready!

The development server should be running at: **http://localhost:3000**

If not, start it with:
```bash
npm run dev
```

---

## 📱 What You've Got

### ✅ Complete Website Sections
1. **Navigation** - Sticky header with mobile hamburger menu
2. **Hero** - Badge logo with animated entrance and CTA button
3. **Instagram Carousel** - Horizontal scrolling gallery (placeholders ready)
4. **About Us** - Your story with lightning icon bullets
5. **Markets & Events** - Dynamic event cards from JSON data
6. **Contact** - Email and social media links
7. **Newsletter** - Kit.com integration with GDPR consent
8. **Footer** - Links, social icons, and copyright

### ✅ Features Built-In
- ⚡ **Smooth animations** with Framer Motion
- 📱 **Mobile-first** responsive design
- ♿ **Accessible** - keyboard navigation, screen reader friendly
- 🚀 **Fast** - optimized images and fonts
- 🎨 **Brand consistent** - custom colors and Lazydog font
- 🔔 **Newsletter signup** - working Kit.com integration

---

## 🛠️ Immediate Next Steps

### 1. View Your Website
Open your browser to **http://localhost:3000** and scroll through all sections!

### 2. Test on Mobile
- Open http://localhost:3000 on your phone (same WiFi network)
- Or use browser DevTools (F12) → Toggle device toolbar (Cmd+Shift+M)
- Test the hamburger menu and all interactions

### 3. Update Event Dates
Edit `data/events.json` to add your real market dates:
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

### 4. Replace Placeholder Images
Add your doughnut photos to `/public/images/`:
- High-quality images (1200px wide recommended)
- Keep filenames or update component imports
- Instagram carousel: Edit `components/InstagramCarousel.tsx`

### 5. Test Newsletter Signup
- Fill out the form at the bottom of the page
- Check your Kit.com dashboard to see if it arrives
- If it doesn't work, verify API keys in `.env.local`

---

## 🎨 Customization Tips

### Change Text Content
All copy is in the component files:
- `components/Hero.tsx` - Main headline
- `components/About.tsx` - Your story
- `components/Contact.tsx` - Contact section text
- `components/Newsletter.tsx` - Newsletter heading

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  'tdp-cream': '#FEF5EC',  // Background
  'tdp-yellow': '#F4D03F', // Accent/hover
  'tdp-black': '#000000',  // Text
}
```

### Update Links
- Preorder button: Search for `shop.thatdoughnutplace.co.uk` and replace
- Instagram: Search for `@thatdoughnutplace` and replace
- Email: Search for `hello@thatdoughnutplace.co.uk` and replace

---

## 🚀 When You're Ready to Launch

### Build for Production
```bash
npm run build
```
This checks for errors and optimizes everything.

### Deploy to Vercel (Recommended - FREE)
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repo
3. Add environment variables (Kit.com API keys)
4. Deploy!
5. Connect your domain: `thatdoughnutplace.co.uk`

See **DEPLOYMENT.md** for detailed checklist.

---

## 📝 Regular Updates

### Weekly: Update Market Dates
Edit `data/events.json` → Save → Deploy (auto-deploys on Vercel)

### Monthly: Fresh Photos
Replace images in `/public/images/` → Commit → Push → Auto-deploy

### As Needed: Content Updates
Edit component text → Save → Commit → Push

---

## ⚡ Pro Tips

1. **Lightning Icons** 
   - Already used throughout as bullets and decorative elements
   - Automatically inverts color on dark backgrounds

2. **Logos Switch Automatically**
   - Header: `tdp-logo-500x100.png` (dark text)
   - Newsletter: `tdp-logo-500x100-light.png` (light text on black)
   - Hero: `tdp-logo-500x500.png` (badge format)

3. **Animations Respect Motion Preferences**
   - Users who prefer reduced motion won't see animations
   - Automatic via Framer Motion

4. **Forms Are Mobile-Optimized**
   - 16px+ font size prevents iOS zoom
   - Large touch targets (44px+)
   - Full-width on mobile, constrained on desktop

---

## 🆘 Common Issues

### "Module not found" errors
```bash
rm -rf node_modules package-lock.json .next
npm install
npm run dev
```

### Images not showing
- Check file paths are correct (case-sensitive!)
- Verify files are in `/public/images/`
- Clear cache: Delete `.next` folder

### Newsletter not working
- Check `.env.local` has correct API keys
- Verify Kit.com form ID is correct
- Check browser console for errors (F12)

### Build fails
- Run `npm run lint` to find errors
- Check TypeScript errors in terminal
- Make sure all imports are correct

---

## 📚 Documentation

- **README.md** - Full project documentation
- **DEPLOYMENT.md** - Step-by-step deployment guide
- **This file (QUICKSTART.md)** - Get started fast

---

## 🎯 Performance Targets (Already Met!)

✅ First Load JS: 153 kB (Excellent!)
✅ Build time: ~4.5 seconds
✅ All pages static (super fast)
✅ Images optimized with Next.js
✅ Fonts preloaded

---

## 🎨 Design Highlights

### Mobile-First
Designed for 375px (iPhone) first, then scaled up

### Touch-Friendly
All buttons are 44px+ height for easy tapping

### Brand Consistent
- Cream background (#FEF5EC) everywhere
- Black on cream for text (high contrast)
- Yellow (#F4D03F) for accents and hovers
- Lightning icons for visual interest

### Typography
- **Lazydog font** for all headings (playful, hand-drawn)
- **System fonts** for body text (fast, readable)
- Large sizes on mobile (easy to read)

---

## 📞 Need Help?

Questions? Reach out:
- Email: hello@thatdoughnutplace.co.uk
- Instagram: @thatdoughnutplace

For technical issues:
- Check the README.md
- Check Next.js docs: https://nextjs.org/docs
- Check Vercel docs: https://vercel.com/docs

---

## ✨ What's Next?

Optional enhancements you can add later:
- [ ] Connect real Instagram API feed
- [ ] Add image gallery/lightbox
- [ ] Contact form with email delivery
- [ ] Google Analytics
- [ ] Blog section
- [ ] Customer testimonials
- [ ] Special flavors showcase

---

**That's it! You're all set up. Time to make some doughnuts! 🍩⚡**

---

### Quick Reference: Important Files

```
📝 Content Updates:
- data/events.json          → Market dates
- components/*.tsx          → All text content

🎨 Design Changes:
- tailwind.config.ts        → Colors
- app/globals.css          → Global styles

🖼️ Images:
- public/images/           → All website images
- public/fonts/            → Custom fonts

⚙️ Configuration:
- .env.local              → API keys (don't commit!)
- next.config.js          → Next.js settings
- package.json            → Dependencies
```

---

**Have fun and good luck with the launch! 🚀**

