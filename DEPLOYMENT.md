# 🚀 Deployment Checklist - That Doughnut Place

## Pre-Deployment Checklist

### ✅ Content & Assets
- [x] All logo files present in `/public/images/`
  - tdp-logo-500x100.png (header)
  - tdp-logo-500x100-light.png (dark backgrounds)
  - tdp-logo-500x500.png (badge/hero)
  - lightning-icon.png (favicon & decorative)
- [x] Font file (Lazydog.otf) in `/public/fonts/`
- [ ] Replace placeholder images with real doughnut photos
- [ ] Update event data in `/data/events.json` with current markets
- [ ] Verify all text content is accurate and approved

### ✅ Technical Setup
- [x] Build succeeds without errors (`npm run build`)
- [x] No TypeScript or linter errors
- [x] All environment variables configured in `.env.local`
- [ ] Test newsletter signup end-to-end
- [ ] Test all navigation links
- [ ] Test mobile menu functionality
- [ ] Verify preorder link works: https://shop.thatdoughnutplace.co.uk

### ✅ Testing

#### Desktop Testing
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Test all animations and hover states
- [ ] Test newsletter form submission
- [ ] Test all external links

#### Mobile Testing
- [ ] iPhone Safari (test on real device)
- [ ] Android Chrome (test on real device)
- [ ] Test hamburger menu
- [ ] Test Instagram carousel scroll
- [ ] Test form inputs (no zoom on iOS)
- [ ] Test all touch targets (min 44px)

#### Tablet Testing
- [ ] iPad Safari
- [ ] Android tablet

### ✅ Performance
- [ ] Run Lighthouse audit (target 90+ scores)
  - Performance: 90+
  - Accessibility: 90+
  - Best Practices: 90+
  - SEO: 90+
- [ ] Test on slow 3G connection
- [ ] Verify images are optimized
- [ ] Check First Contentful Paint < 1.5s

### ✅ Accessibility
- [ ] Keyboard navigation works (Tab through all elements)
- [ ] All images have appropriate alt text
- [ ] Form labels are properly associated
- [ ] Color contrast meets WCAG AA
- [ ] Test with screen reader (NVDA/VoiceOver)
- [ ] Focus indicators are visible

### ✅ SEO
- [ ] Meta title and description are compelling
- [ ] Open Graph images display correctly
- [ ] Structured data is valid (test with Google Rich Results)
- [ ] Favicon displays in browser tabs
- [ ] robots.txt allows crawling (if needed)
- [ ] Sitemap generated (if needed)

---

## Vercel Deployment Steps

### 1. Prepare Repository

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - That Doughnut Place website"

# Create GitHub repository and push
git remote add origin <your-github-repo-url>
git branch -M main
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset:** Next.js
   - **Root Directory:** ./
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next`

### 3. Add Environment Variables

In Vercel dashboard → Settings → Environment Variables, add:

```
NEXT_PUBLIC_KITCOM_API_KEY=0qVjubUtWjgUZMIypfYLfg
NEXT_PUBLIC_KITCOM_FORM_ID=8769027
NEXT_PUBLIC_INSTAGRAM_TOKEN=6118b109dcd6893e9edb2bc63b03400c
```

### 4. Deploy

Click "Deploy" - Vercel will:
- Build your project
- Deploy to a preview URL
- Provide a production URL

### 5. Custom Domain

1. Go to Vercel dashboard → Settings → Domains
2. Add `thatdoughnutplace.co.uk`
3. Follow DNS configuration instructions:
   - Add A record: `76.76.21.21`
   - Or add CNAME: `cname.vercel-dns.com`
4. Wait for DNS propagation (usually < 1 hour)
5. SSL certificate will be automatically issued

---

## Post-Deployment Checklist

### ✅ Verification
- [ ] Production URL loads correctly
- [ ] Custom domain loads (https://thatdoughnutplace.co.uk)
- [ ] SSL certificate is active (https works)
- [ ] Newsletter signup works on production
- [ ] All images load correctly
- [ ] Favicon displays correctly
- [ ] Forms submit successfully
- [ ] All external links work

### ✅ Monitoring
- [ ] Set up Vercel Analytics (free tier)
- [ ] Configure email notifications for deployment failures
- [ ] Add Google Analytics (optional)
- [ ] Set up error monitoring (Sentry, optional)

### ✅ Social Media
- [ ] Test Open Graph preview on Facebook Debugger
- [ ] Test Twitter Card preview
- [ ] Post announcement on Instagram
- [ ] Update Instagram bio link
- [ ] Update Facebook page URL

### ✅ Marketing
- [ ] Add website URL to business cards
- [ ] Add URL to market signage
- [ ] Update email signature
- [ ] Add to Google My Business (if applicable)

---

## Quick Commands

### Local Development
```bash
npm run dev          # Start dev server at http://localhost:3000
npm run build        # Test production build
npm run start        # Run production build locally
npm run lint         # Check for linting errors
```

### Update Content
```bash
# Update events
# Edit: data/events.json

# Replace images
# Add files to: public/images/

# Deploy updates
git add .
git commit -m "Update market dates"
git push
# Vercel auto-deploys on push to main
```

---

## Emergency Rollback

If something breaks in production:

1. Go to Vercel dashboard
2. Click "Deployments"
3. Find the last working deployment
4. Click "..." → "Promote to Production"

Or via CLI:
```bash
vercel rollback
```

---

## Support & Maintenance

### Regular Updates
- **Weekly:** Update `data/events.json` with upcoming markets
- **Monthly:** Replace Instagram placeholder images with fresh photos
- **Quarterly:** Review and update About section copy
- **Yearly:** Update copyright year in footer (automatic via JavaScript)

### Monitoring
- Check Vercel dashboard for deployment status
- Monitor analytics for traffic patterns
- Test newsletter signup monthly
- Review performance scores quarterly

### Backups
- All code is in Git repository (automatic backup)
- Vercel keeps deployment history (rollback capability)
- Keep local copy of images and content

---

## Troubleshooting

### Issue: Images not loading on Vercel
- **Solution:** Verify all images are in `/public/images/`
- **Solution:** Check file names are case-sensitive matches

### Issue: Newsletter signup fails
- **Solution:** Verify environment variables in Vercel dashboard
- **Solution:** Check Kit.com API key is valid
- **Solution:** Test API endpoint: `/api/newsletter`

### Issue: Fonts not loading
- **Solution:** Verify `Lazydog.otf` is in `/public/fonts/`
- **Solution:** Check font path in `app/layout.tsx`
- **Solution:** Clear browser cache

### Issue: Slow performance
- **Solution:** Optimize images (compress before uploading)
- **Solution:** Check Lighthouse report for specific issues
- **Solution:** Enable Vercel Image Optimization (automatic)

---

## Need Help?

- **Vercel Docs:** https://vercel.com/docs
- **Next.js Docs:** https://nextjs.org/docs
- **Vercel Support:** support@vercel.com

---

**Ready to go live? 🚀**

Good luck with the launch! 🍩⚡

