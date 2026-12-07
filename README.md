# Theweavingtale - Comprehensive Blog Website

A modern, responsive blog website featuring product reviews, lifestyle articles, and platform recommendations.

## zjads publish API

Static articles live in `js/data.js` (`articles`). Detail URLs are `article.html?id=...` (static) or `article.html?slug=...` (API).

zjads publishes through the API. New posts are stored in a private Vercel Blob file `published-posts.json`. Lists and detail pages merge them in the browser — no redeploy per article, and `js/data.js` is never rewritten at runtime.

### Vercel setup

- `PUBLISH_TOKEN` — required on `POST /api/posts` as `Authorization: Bearer <PUBLISH_TOKEN>`
- Connect a **Private** Blob store to the project (injects `BLOB_READ_WRITE_TOKEN` / `BLOB_STORE_ID`)

### Call

```
POST https://www.theweavingtale.top/api/posts
Content-Type: application/json
Authorization: Bearer <PUBLISH_TOKEN>
```

Body fields: `title`, `excerpt`, `category`, `image`, `images`, `bodyHtml`, `merchantName`, `merchantUrl`, `mid`, `trackUrl`, `author`, optional `slug` (English kebab-case URL path under `/article/...`), optional `prDisclosure` (boolean — when `true`, shows PR on list cards and article disclosure; `merchantName` alone does not). `title` and `bodyHtml` are required.

Success `200`:

```json
{
  "slug": "generated-kebab-slug",
  "url": "https://www.theweavingtale.top/article.html?slug=generated-kebab-slug"
}
```

Public reads (no token):

- `GET /api/posts` — published list
- `GET /api/posts/<slug>` — `{ "bodyHtml": "..." }`
- `DELETE /api/posts/<slug>` — requires token; removes one API post

## Features

### Core Functionality
- ✅ **Homepage (Landing Page)** - Attractive hero section with featured articles
- ✅ **Blog Articles Display** - Grid layout with multiple categories
- ✅ **Article Detail Pages** - Full article content with related posts
- ✅ **Product Reviews** - Dedicated product showcase with ratings and descriptions
- ✅ **Multiple Categories** - Technology, Fashion, Home & Living, Beauty, Fitness, Travel
- ✅ **Search Functionality** - Search articles by title or content
- ✅ **Category Filtering** - Filter articles by category
- ✅ **Pagination** - Navigate through multiple pages of articles
- ✅ **Date Sorting** - Articles sorted by date (newest to oldest)
- ✅ **Contact Page** - Contact form with social media links
- ✅ **About Page** - Company information and mission

### Design Features
- ✅ **Clickable Logo** - Returns to homepage
- ✅ **Hero Background Image** - Eye-catching landing section
- ✅ **Realistic Images** - High-quality images from Unsplash
- ✅ **Social Media Icons** - Functional links to social platforms
- ✅ **Smooth Animations** - Fade-in and slide effects
- ✅ **Back to Top Button** - Easy navigation
- ✅ **Mobile Responsive** - Works perfectly on all devices
- ✅ **Clean Layout** - Professional and organized design

### Content
- ✅ **10 Articles** - Diverse content across categories (Feb 2025 - Apr 2026)
- ✅ **6 Products** - Detailed product reviews with images
- ✅ **Multiple Categories** - Well-organized content structure

## File Structure

```
theweavingtale/
├── index.html          # Homepage (Landing page)
├── blog.html           # Blog listing page
├── article.html        # Article detail page
├── products.html       # Products showcase
├── about.html          # About page
├── contact.html        # Contact page
├── sitemap.xml         # XML Sitemap for SEO
├── robots.txt          # Robots.txt for search engines
├── SEO-GUIDE.md        # Complete SEO documentation
├── css/
│   ├── style.css       # Main styles
│   └── animations.css  # Animation styles
├── js/
│   ├── data.js         # Articles and products data
│   ├── main.js         # Homepage functionality
│   ├── blog.js         # Blog page functionality
│   ├── article.js      # Article page with dynamic SEO
│   ├── products.js     # Products page functionality
│   └── contact.js      # Contact form functionality
└── README.md           # This file
```

## How to Use

1. **Open the website**: Simply open `index.html` in a web browser
2. **Navigate**: Use the navigation menu to explore different sections
3. **Search**: Use the search bar on the blog page to find specific articles
4. **Filter**: Click on categories to filter articles
5. **Read**: Click "Read More" on any article to view full content
6. **Contact**: Use the contact form to send messages

## Technologies Used

- **HTML5** - Semantic markup with SEO optimization
- **CSS3** - Modern styling with animations
- **JavaScript** - Interactive functionality
- **Font Awesome** - Icons
- **Unsplash** - High-quality images
- **Schema.org** - Structured data for SEO
- **Open Graph** - Social media optimization

## Features Breakdown

### SEO Optimization ⭐ NEW
- Complete meta tags (title, description, keywords)
- Open Graph tags for social media sharing
- Twitter Card tags
- Structured data (Schema.org JSON-LD)
- Dynamic SEO for article pages
- XML Sitemap (sitemap.xml)
- Robots.txt file
- Canonical URLs
- Favicon
- Mobile-friendly design
- Fast loading times

### Homepage
- Hero section with background image
- Featured articles grid
- Category cards
- Latest articles section
- Newsletter subscription

### Blog Page
- Search functionality
- Category sidebar
- Recent posts widget
- Article grid with pagination
- Sort options (date, title)

### Article Page
- Full article content
- Share buttons (Facebook, Twitter, Pinterest, LinkedIn)
- Related articles
- Sidebar with recent posts and categories

### Products Page
- Product cards with images
- Ratings and reviews
- Feature highlights
- Pricing information

### Contact Page
- Contact form
- Contact information
- Social media links
- Location details

### About Page
- Company story
- Mission and values
- Statistics
- Team information

## Responsive Design

The website is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## SEO Features

This website is fully optimized for search engines:

### ✅ On-Page SEO
- Unique meta titles and descriptions for each page
- Proper heading hierarchy (H1, H2, H3)
- Alt text for images
- Clean, semantic HTML5
- Mobile-responsive design
- Fast loading times

### ✅ Technical SEO
- XML Sitemap (sitemap.xml)
- Robots.txt file
- Canonical URLs
- Structured data (Schema.org)
- Open Graph tags
- Twitter Card tags
- Dynamic SEO for articles

### ✅ Social Media Optimization
- Facebook Open Graph tags
- Twitter Card tags
- Optimized images (1200x630px)
- Share buttons on articles

### 📖 SEO Documentation
See `SEO-GUIDE.md` for complete SEO documentation including:
- Implementation details
- Best practices
- How to update SEO content
- Monitoring and analytics
- Submission to search engines

## Deployment

### Before Deploying
1. Update all URLs in meta tags from `https://theweavingtale.com` to your actual domain
2. Update sitemap.xml with your domain
3. Update robots.txt with your domain
4. Add Google Analytics tracking code (optional)
5. Add Google Search Console verification (optional)

### After Deploying
1. Submit sitemap to Google Search Console
2. Submit sitemap to Bing Webmaster Tools
3. Test all pages with Google's Mobile-Friendly Test
4. Check page speed with Google PageSpeed Insights
5. Verify structured data with Google's Rich Results Test

## Performance Optimization

The website is optimized for performance:
- Minimal CSS and JavaScript
- Efficient animations
- Optimized images from Unsplash CDN
- No external dependencies except Font Awesome
- Clean, semantic code

## Accessibility

The website follows accessibility best practices:
- Semantic HTML5 elements
- ARIA labels where needed
- Keyboard navigation support
- Focus states for interactive elements
- Sufficient color contrast
- Responsive text sizing

## Customization

### To add new articles:
Edit `js/data.js` and add new objects to the `articles` array.

### To add new products:
Edit `js/data.js` and add new objects to the `products` array.

### To change colors:
Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #2c3e50;
    --secondary-color: #e74c3c;
    --accent-color: #3498db;
}
```

### To change images:
Replace image URLs in the HTML files or data.js file.

## Social Media Links

Update the social media links in the footer and contact page:
- Facebook: https://facebook.com
- Twitter: https://twitter.com
- Instagram: https://instagram.com
- Pinterest: https://pinterest.com
- YouTube: https://youtube.com

## License

This project is free to use for personal and commercial purposes.

## Credits

- Images: [Unsplash](https://unsplash.com)
- Icons: [Font Awesome](https://fontawesome.com)
- Design: Custom design inspired by modern blog layouts

---

**Theweavingtale** - Your trusted source for product reviews and lifestyle content.
