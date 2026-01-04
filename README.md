# ResumePro

**AI-powered resume builder with beautiful claymorphism design**

![Status](https://img.shields.io/badge/status-active-success)
![License](https://img.shields.io/badge/license-MIT-blue)

## ✨ Features

- **Claymorphism Design** - Soft, modern UI with smooth animations and shadows
- **🤖 AI Optimization** - Smart resume suggestions and keyword matching
- **📱 Fully Responsive** - Works perfectly on mobile, tablet, and desktop
- **🎨 Multiple Templates** - Choose from 3 professional resume designs
- **✉️ Cover Letter Generator** - Create personalized cover letters
- **📊 Analytics Dashboard** - Track your resumes and job applications
- **🌙 Dark Mode** - Eye-friendly dark theme support
- **⚡ Intro Popups** - Guided onboarding for first-time users

## 🚀 Getting Started

### Option 1: View Live (No Installation)
1. Download both files: `index.html` and `dashboard.html`
2. Open `index.html` in your web browser
3. Complete the 5-screen onboarding flow
4. Explore the dashboard with sample data

### Option 2: Run Locally
```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/resumepro.git
cd resumepro

# Open in VS Code and use Live Server extension
# Or simply double-click index.html to open in browser
```

### Option 3: Deploy to GitHub Pages (Free Hosting)
1. Push code to your GitHub repository
2. Go to Settings → Pages
3. Select "main" branch as source
4. Your site goes live at: `https://YOUR_USERNAME.github.io/resumepro`

## 📁 File Structure

```
resumepro/
├── index.html              # Onboarding flow (5 interactive screens)
├── dashboard.html          # Main dashboard with all features
├── README.md              # This file
├── .gitignore             # Git ignore rules
└── modules/               # JavaScript modules (optional)
    ├── ai.js              # AI optimization functions
    ├── pdf.js             # PDF export functionality
    ├── stripe.js          # Payment processing
    └── main.js            # Global utilities
```

## 🎯 Page Breakdown

### Onboarding (index.html)
The onboarding flow has 5 interactive screens:

1. **Welcome Screen** - Brief intro to ResumePro
2. **Resume Selection** - Choose to create new or import existing
3. **Job Description** - Paste job description for optimization
4. **Template Choice** - Select from 3 professional designs
5. **Confirmation** - Review and start using dashboard

Features:
- Progress indicators showing step completion
- Skip option to go directly to dashboard
- Auto-redirects to dashboard after completion
- Remembers completion status via localStorage

### Dashboard (dashboard.html)
Full-featured resume management interface with:

**Main Sections:**
- **My Resumes** - View, edit, and manage your resumes
- **Job Descriptions** - Paste jobs to generate optimized resumes
- **Cover Letters** - AI-generated cover letters
- **Resume Templates** - 3 professional design options
- **Dashboard Stats** - Analytics and usage metrics

**Features:**
- Sidebar navigation (hidden on mobile)
- Intro popups for new users
- Fully responsive layout
- Dark/Light theme toggle
- Sample data pre-loaded

## 🎨 Design System

### Colors (Claymorphism)
```
Primary Blue: #2196f3
Light Blue: #4fc3f7
Accent: Linear gradients with soft shadows
Background: Cream to Beige gradient
```

### Key Elements
- Soft rounded corners (12-20px)
- Inset shadows for depth
- Subtle gradients on backgrounds
- White cards with shadow effects
- Smooth animations and transitions

### Typography
- System fonts: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto
- Responsive font sizes
- Clear hierarchy with 6 heading levels

## 📱 Mobile Responsiveness

| Device | Breakpoint | Sidebar | Layout |
|--------|-----------|---------|--------|
| **Mobile** | ≤480px | Hidden | Full-width, 1 column, centered popups |
| **Tablet** | ≤768px | Narrow | Visible sidebar, 1-2 columns |
| **Desktop** | >768px | Full | Visible sidebar, multi-column grid |

## ⚙️ Configuration

### localStorage Keys Used
```javascript
onboardShown      // Boolean: true if onboarding completed
introsSeen        // Boolean: true if intro popups shown
theme             // String: 'light' or 'dark'
lastResume        // JSON: last generated resume data
```

### Reset Intros (in browser console)
```javascript
resetIntros()  // Shows intro popups again on next page load
```

## 🔧 Customization Guide

### Change Primary Color
Find these lines in CSS and update the hex values:
```css
--accent: #2196f3;        /* Change primary blue */
--accent-light: #4fc3f7;  /* Change light blue */
```

### Change Fonts
Update the font-family in body styles:
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

### Adjust Intro Popup Timing
In the JavaScript section, find:
```javascript
introTimeout = setTimeout(() => {
    closeIntro();
}, 5000);  // Change 5000 to your preferred milliseconds
```

### Modify Resume Sample Data
Edit the resume cards HTML in the "My Resumes" panel:
```html
<div class="resume-card">
    <div class="resume-title">Your Title</div>
    <div class="resume-badge">Status Badge</div>
    <!-- Edit details and actions -->
</div>
```

## 🌐 Deployment Options

### GitHub Pages (Free, Recommended)
```bash
git push origin main
# Then enable Pages in Settings → Pages
# Live at: https://username.github.io/resumepro
```

### Vercel (Free, Fastest)
```bash
npm install -g vercel
vercel
# Follow the prompts - auto-deploys on every push!
```

### Netlify (Free)
1. Sign up at netlify.com
2. Click "New site from Git"
3. Connect your GitHub account
4. Select resumepro repo
5. Auto-deploys on every push

### Traditional Web Hosting
Upload all files via FTP to your hosting provider.

## 🔌 JavaScript Modules (Optional)

If you add the modules folder, you can implement:

### ai.js
Should export: `aiOptimizeResume(content, jobTitle)`
- Takes job description or experience text
- Returns optimized resume content
- Example: Integrate with OpenAI API

### pdf.js
Handles PDF export functionality
- Convert resume HTML to PDF
- Download with custom filename
- Maintain formatting and styling

### stripe.js
Payment processing for premium features
- Subscription management
- Premium template access
- Advanced analytics features

### main.js
Global utilities and helpers
- Shared functions across pages
- API helpers
- Data formatting utilities

## 🎮 Browser Support

✅ Chrome 90+  
✅ Firefox 88+  
✅ Safari 14+  
✅ Edge 90+  
✅ Mobile browsers (iOS Safari, Chrome Android)

## 🚀 Future Enhancements

- [ ] Connect to real AI API (OpenAI, Claude)
- [ ] Implement PDF download
- [ ] User authentication & sign-up
- [ ] Database for persistent resume storage
- [ ] Payment integration for premium features
- [ ] Email sending for cover letters
- [ ] Advanced analytics dashboard
- [ ] Social sharing features
- [ ] Resume scoring system
- [ ] Job matching algorithm

## 📊 Analytics

Track these metrics in your dashboard:
- Total resumes created
- Resumes optimized with AI
- Cover letters generated
- Job applications tracked
- Account completion status

## 🤝 Contributing

Want to improve ResumePro? Here's how:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit (`git commit -m 'Add amazing feature'`)
5. Push to branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## 📝 License

MIT License - You're free to use this for personal and commercial projects!

```
MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software...
```

## 💬 Support & Issues

Found a bug or have a feature request?
- Open an issue on GitHub
- Provide clear description and steps to reproduce
- Include screenshots if relevant

## 🎓 Learning Resources

- [HTML5 Guide](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [CSS Grid & Flexbox](https://css-tricks.com)
- [JavaScript ES6+](https://javascript.info)
- [Git & GitHub Guide](https://guides.github.com)
- [Web Design Trends](https://www.webdesignerdepot.com)

## 📸 Screenshots

### Onboarding Flow
- 5-screen guided setup
- Progress indicators
- Skip option available

### Dashboard
- Sidebar navigation
- Resume management
- Job description parser
- Template selection
- Analytics view
- Dark mode support

## 🎯 Tips for Best Results

1. **Update Sample Data** - Replace demo resumes with real examples
2. **Customize Colors** - Match your personal brand
3. **Test on Mobile** - Use Chrome DevTools responsive mode
4. **Share Feedback** - Tell us what features you'd like!
5. **Contribute** - Help improve the project

## 🔐 Privacy & Security

- No data is collected or stored
- All processing happens in browser
- localStorage used only for user preferences
- No external API calls (unless you add them)
- Safe to use for sensitive information

## 📧 Contact

Have questions or suggestions?
- GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)
- Website: [Your Portfolio]
- Email: your.email@example.com

---

**Made with ❤️ by [Your Name]**

**Happy resume building! 🚀**