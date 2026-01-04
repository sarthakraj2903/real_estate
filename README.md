# [BUSINESS NAME] Real Estate Website

A modern, professional, and fully responsive real estate website built with HTML5, CSS3, and vanilla JavaScript.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## 📋 Table of Contents

- [Features](#features)
- [Demo](#demo)
- [Getting Started](#getting-started)
- [Customization](#customization)
- [File Structure](#file-structure)
- [Browser Support](#browser-support)
- [Performance](#performance)
- [Accessibility](#accessibility)
- [License](#license)

## ✨ Features

### Design
- **Mobile-first responsive design** with breakpoints at 768px and 1024px
- **Professional color scheme** with navy blue, white, and gold/amber accents
- **Google Fonts** - Montserrat for headings, Open Sans for body text
- **High-quality placeholder images** from Unsplash
- **Smooth animations and transitions** throughout

### Sections
1. **Header/Navigation** - Sticky navigation with mobile hamburger menu
2. **Hero Section** - Full-width banner with property search bar
3. **About Section** - Stats cards, team info, and mission statement
4. **Services Section** - 6 service cards in responsive grid
5. **Listings Section** - Property cards carousel with navigation
6. **Testimonials Section** - Client testimonial carousel with auto-rotate
7. **Service Areas Section** - Map placeholder and area cards
8. **Contact Section** - Two-column layout with form and contact info
9. **Footer** - Three-column layout with quick links and social media

### Interactive Features
- ✅ Smooth scrolling between sections
- ✅ Mobile navigation toggle with overlay
- ✅ Form validation with real-time feedback
- ✅ Property card hover effects
- ✅ Testimonial carousel with auto-rotate and touch support
- ✅ Listings carousel with navigation
- ✅ Back to Top button (appears on scroll)
- ✅ Active navigation highlighting
- ✅ Lazy loading for images

### Technical Features
- ✅ Semantic HTML5 elements
- ✅ Accessible (ARIA labels, alt text, keyboard navigation)
- ✅ SEO optimized (meta tags, Open Graph tags)
- ✅ Cross-browser compatible
- ✅ Reduced motion support
- ✅ Google Maps embed ready

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional, for development)

### Installation

1. **Clone or download the repository**
   ```bash
   git clone https://github.com/yourusername/anna-shea-real-estate.git
   cd anna-shea-real-estate
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server like Live Server (VS Code extension)

3. **Start customizing**
   - Replace placeholder text marked with `[INSERT ...]`
   - Add your own images to the `images/` folder
   - Update colors in `css/styles.css` (CSS custom properties)

## 🎨 Customization

### Placeholder Text
All customizable content is marked with brackets. Search for `[INSERT` to find all placeholders:

- `[BUSINESS NAME]` - Your real estate company name
- `[INSERT PHONE]` - Phone number
- `[INSERT EMAIL]` - Email address
- `[INSERT ADDRESS]` - Office address
- `[INSERT TAGLINE]` - Business tagline
- `[INSERT FACEBOOK URL]`, `[INSERT INSTAGRAM URL]`, etc. - Social media links
- `[INSERT WEBSITE URL]` - Your website URL (for Open Graph tags)

### Colors
Customize the color scheme in `css/styles.css`:

```css
:root {
    --color-primary: #1a365d;        /* Navy blue */
    --color-primary-light: #2c5282;
    --color-primary-dark: #0d1b2a;
    --color-accent: #c9a227;         /* Gold */
    --color-accent-light: #d4b84a;
    --color-accent-dark: #a8861f;
}
```

### Typography
Change fonts in `index.html` (Google Fonts link) and `css/styles.css`:

```css
:root {
    --font-heading: 'Montserrat', sans-serif;
    --font-body: 'Open Sans', sans-serif;
}
```

### Images
Replace placeholder images by:
1. Creating an `images/` folder
2. Adding your images
3. Updating `src` attributes in `index.html`

Recommended images:
- `og-image.jpg` - Social media preview (1200x630px)
- `favicon.png` - Browser favicon (32x32px)
- `apple-touch-icon.png` - iOS icon (180x180px)
- Property photos, team photos, service images, etc.

## 📁 File Structure

```
anna_shea_real_estate/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styles (mobile-first)
├── js/
│   └── main.js         # Interactive features
├── images/             # Images folder (create this)
│   ├── og-image.jpg    # Social media preview
│   ├── favicon.png     # Browser favicon
│   └── ...             # Your images
└── README.md           # This file
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Opera (latest)
- Mobile browsers (iOS Safari, Chrome for Android)

## ⚡ Performance

The website is optimized for fast loading:
- Minimal CSS and JavaScript (no frameworks)
- Lazy loading for images
- Efficient CSS selectors
- Optimized animations with `will-change`
- Preconnect to Google Fonts

### Lighthouse Scores (Target)
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels for interactive elements
- Alt text for all images
- Keyboard navigation support
- Focus indicators
- Skip link for main content
- Color contrast compliant
- Reduced motion support

## 📄 License

This project is licensed under the MIT License - feel free to use it for your own real estate business!

---

## 🤝 Support

For questions or customization help, please contact:
- Email: [INSERT SUPPORT EMAIL]
- Website: [INSERT WEBSITE URL]

---

Made with ❤️ for real estate professionals
