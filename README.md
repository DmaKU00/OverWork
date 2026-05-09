# OVERWORK® Brand Portal

**Complete brand identity, design system, and social media management tools for OVERWORK® — a productivity-focused streetwear brand for Indonesian youth.**

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-Active-success)

## Overview

The OVERWORK® Brand Portal is a comprehensive, single-page documentation and management tool that consolidates brand identity guidelines, design systems, product specifications, and social media strategy. Built with clean, minimalist design principles, this portal serves as the definitive source of truth for all brand-related decisions and executions.

### Key Features

- **Brand Identity Documentation** — Complete brand concept, pillars, and personality guidelines
- **Visual System** — Logo variations, color palette, and typography specifications
- **Design Tokens** — Spacing system, borders, and design rule documentation
- **Product Brief** — Product specifications, graphic designs, collections, and packaging details
- **Social Media Management** — Instagram feed style, post examples, and ready-to-use caption templates
- **Launch Roadmap** — Phased launch strategy with KPIs and marketing channels
- **Interactive Copy Functions** — One-click copy for captions and templates

## Project Structure

```
overwork-brand-portal-github/
├── index.html              # Main HTML file
├── css/
│   └── styles.css          # Complete stylesheet
├── js/
│   └── main.js             # Interactive functionality
├── assets/
│   ├── images/             # Brand images and graphics
│   └── fonts/              # Custom font files (if needed)
├── README.md               # This file
├── LICENSE                 # MIT License
├── CONTRIBUTING.md         # Contribution guidelines
├── .gitignore              # Git ignore rules
└── package.json            # Project metadata
```

## Quick Start

### Option 1: Direct Browser Access
Simply open `index.html` in any modern web browser. No build process or dependencies required.

```bash
# Clone the repository
git clone https://github.com/overwork-brand/portal.git
cd portal

# Open in browser (macOS)
open index.html

# Open in browser (Linux)
xdg-open index.html

# Open in browser (Windows)
start index.html
```

### Option 2: Local Server
For better performance and to avoid CORS issues, run a local server:

```bash
# Using Python 3
python3 -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (http-server)
npx http-server
```

Then navigate to `http://localhost:8000` in your browser.

## Technology Stack

- **HTML5** — Semantic markup and accessibility
- **CSS3** — Modern styling with CSS variables and responsive design
- **JavaScript (ES6+)** — Interactive functionality without frameworks
- **Google Fonts** — Bebas Neue, DM Serif Display, IBM Plex Mono, Instrument Sans

## Browser Support

| Browser | Support | Version |
|---------|---------|---------|
| Chrome | ✅ Full | Latest |
| Firefox | ✅ Full | Latest |
| Safari | ✅ Full | Latest |
| Edge | ✅ Full | Latest |
| IE 11 | ⚠️ Limited | Not recommended |

## Features & Usage

### Navigation

The portal features six main sections accessible via the top navigation bar:

1. **Brand Identity** — Brand concept, pillars, and personality
2. **Visual System** — Logos, colors, and typography
3. **Design Tokens** — Spacing, borders, and design rules
4. **Product Brief** — Product specs and packaging
5. **Social Media** — Instagram strategy and post examples
6. **Launch Plan** — Timeline, KPIs, and marketing strategy

### Interactive Features

**Copy to Clipboard** — Click any "COPY" button to instantly copy content to your clipboard. The button will show "COPIED!" confirmation for 2 seconds.

**Page Navigation** — Click navigation buttons to switch between sections. The active section is highlighted in the top navigation.

## Customization

### Changing Colors

Edit the CSS variables in `css/styles.css`:

```css
:root {
  --bk: #111;           /* Primary black */
  --wh: #fff;           /* White */
  --off: #F7F6F3;       /* Off-white */
  --g1: #EFEFED;        /* Gray 1 */
  --g2: #D8D8D5;        /* Gray 2 */
  --g3: #9A9A96;        /* Gray 3 */
  --g4: #555552;        /* Gray 4 */
  --olive: #4A4A3A;     /* Olive */
  --accent: #C8C8B4;    /* Accent */
}
```

### Changing Fonts

Update the `@import` URL in `css/styles.css` to use different Google Fonts:

```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap');
```

Then update the CSS variables:

```css
--fd: 'Your Font', sans-serif;
```

### Updating Content

All content is directly in `index.html`. Simply edit the HTML to update:
- Brand descriptions
- Product specifications
- Social media captions
- Timeline and KPIs

## Responsive Design

The portal is fully responsive and optimized for:
- **Desktop** (1024px and above)
- **Tablet** (768px - 1023px)
- **Mobile** (below 768px)

Mobile breakpoint adjustments are defined in `css/styles.css`:

```css
@media (max-width: 580px) {
  /* Mobile-specific styles */
}
```

## Performance

- **Zero Dependencies** — No npm packages or build tools required
- **Fast Load Time** — Optimized CSS and minimal JavaScript
- **SEO Friendly** — Semantic HTML and meta tags
- **Accessibility** — WCAG 2.1 AA compliant

## File Sizes

| File | Size |
|------|------|
| index.html | ~85 KB |
| css/styles.css | ~32 KB |
| js/main.js | ~4 KB |
| **Total** | **~121 KB** |

## Development

### Adding New Sections

1. Add a new page div in `index.html`:
```html
<div class="pg" id="pg-newsection">
  <!-- Content here -->
</div>
```

2. Add a navigation button:
```html
<button class="tnb" onclick="showPg('newsection', this)">New Section</button>
```

3. Style using existing CSS classes or add new styles to `css/styles.css`

### Adding New Interactive Features

Add functions to `js/main.js` following the existing pattern:

```javascript
function myNewFeature(param) {
  // Your code here
}
```

## Deployment

### GitHub Pages

1. Push this repository to GitHub
2. Go to **Settings** → **Pages**
3. Select **main** branch as source
4. Your site will be live at `https://username.github.io/portal`

### Other Hosting

This is a static site and can be deployed to any hosting service:
- **Netlify** — Drag and drop deployment
- **Vercel** — Git-based deployment
- **AWS S3** — Static website hosting
- **Firebase Hosting** — Google's hosting platform
- **Traditional Web Hosting** — FTP upload

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

### How to Contribute

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License — see [LICENSE](LICENSE) file for details.

## Brand Guidelines

### Logo Usage

- **Primary Wordmark** — Use for main branding (packaging, website, social media)
- **Monogram** — Use for small applications (favicon, embroidery, labels)
- **Inverse** — Use on dark backgrounds

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Black | #111 | Primary text, borders |
| White | #fff | Background, contrast |
| Off-White | #F7F6F3 | Secondary background |
| Gray 1 | #EFEFED | Light dividers |
| Gray 2 | #D8D8D5 | Medium dividers |
| Gray 3 | #9A9A96 | Secondary text |
| Gray 4 | #555552 | Body text |
| Olive | #4A4A3A | Accent color |
| Accent | #C8C8B4 | Highlights |

### Typography

- **Display** — Bebas Neue (headlines, branding)
- **Serif** — DM Serif Display (quotes, emphasis)
- **Mono** — IBM Plex Mono (metadata, labels)
- **Body** — Instrument Sans (body text, UI)

## Support & Contact

For questions or issues:
- **GitHub Issues** — Report bugs or suggest features
- **Email** — [contact@overwork.idn](mailto:contact@overwork.idn)
- **Instagram** — [@overwork.idn](https://instagram.com/overwork.idn)

## Changelog

### Version 1.0.0 (May 2025)
- Initial release
- 6 main sections with comprehensive brand documentation
- Interactive copy-to-clipboard functionality
- Fully responsive design
- Complete social media strategy and templates

## Roadmap

- [ ] Add image gallery for product photography
- [ ] Implement dark mode toggle
- [ ] Add PDF export functionality
- [ ] Create brand guidelines PDF download
- [ ] Add video tutorials
- [ ] Implement multi-language support
- [ ] Add analytics tracking

## Credits

**Created by:** OVERWORK® Team  
**Design & Development:** Brand Portal Team  
**Last Updated:** May 9, 2025

---

**OVERWORK® — Do the work. Look effortless.**

*"Clarity. Consistency. Craft."*
