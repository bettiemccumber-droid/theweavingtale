// Articles Data
const articles = [
    {
        id: 1,
        slug: "top-10-tech-gadgets-for-2026",
        title: "Top 10 Tech Gadgets for 2026",
        category: "Technology",
        date: "2026-04-05",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop",
        excerpt: "Discover the most innovative and must-have tech gadgets that are revolutionizing our daily lives in 2026.",
        content: `
            <p>Technology continues to evolve at an unprecedented pace, and 2026 has brought us some truly remarkable innovations. From AI-powered devices to sustainable tech solutions, this year's gadgets are not just smart—they're transformative.</p>
            
            <h2>1. AI-Powered Smart Glasses</h2>
            <p>The latest generation of smart glasses combines augmented reality with artificial intelligence to provide real-time information overlay, translation services, and hands-free navigation. These lightweight devices have become essential for professionals and travelers alike.</p>
            
            <h2>2. Wireless Charging Ecosystem</h2>
            <p>Say goodbye to cable clutter. The new universal wireless charging stations can power multiple devices simultaneously, from smartphones to laptops, with impressive efficiency and speed.</p>
            
            <h2>3. Portable Air Purifier</h2>
            <p>Compact yet powerful, these personal air purifiers use advanced filtration technology to create a clean air bubble around you, perfect for travel and urban environments.</p>
            
            <h2>4. Smart Home Hub 3.0</h2>
            <p>The latest smart home hubs integrate seamlessly with all your devices, offering voice control, automation, and energy management in one sleek package.</p>
            
            <h2>5. Foldable Tablet-Phone Hybrid</h2>
            <p>The line between tablets and phones continues to blur with devices that fold into pocket-sized phones and unfold into full-sized tablets with stunning displays.</p>
            
            <p>These gadgets represent just a fraction of the innovation we're seeing in 2026. Each one offers unique benefits that can enhance productivity, entertainment, or quality of life.</p>
        `
    },
    {
        id: 2,
        slug: "modern-home-decor-trends",
        title: "Modern Home Decor Trends",
        category: "Home & Living",
        date: "2026-03-28",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
        excerpt: "Transform your living space with these contemporary home decor trends that blend style, comfort, and functionality.",
        content: `
            <p>Home decor in 2026 is all about creating spaces that reflect personality while maintaining functionality and sustainability. Let's explore the trends that are shaping modern interiors.</p>
            
            <h2>Biophilic Design</h2>
            <p>Bringing nature indoors has never been more popular. From living walls to natural materials like wood and stone, biophilic design creates calming, health-promoting environments.</p>
            
            <h2>Multifunctional Furniture</h2>
            <p>As living spaces become more compact, furniture that serves multiple purposes is essential. Think sofa beds, expandable dining tables, and storage ottomans.</p>
            
            <h2>Sustainable Materials</h2>
            <p>Eco-conscious consumers are choosing furniture and decor made from recycled, upcycled, or sustainably sourced materials without compromising on style.</p>
            
            <h2>Bold Color Accents</h2>
            <p>While neutral bases remain popular, 2026 sees the rise of bold accent colors—deep greens, rich terracottas, and vibrant blues—adding personality to spaces.</p>
            
            <p>These trends show that modern home decor is about more than aesthetics; it's about creating spaces that enhance our well-being and reflect our values.</p>
        `
    },
    {
        id: 3,
        slug: "spring-fashion-essentials",
        title: "Spring Fashion Essentials",
        category: "Fashion",
        date: "2026-03-15",
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&h=600&fit=crop",
        excerpt: "Refresh your wardrobe with these must-have spring fashion pieces that combine comfort, style, and versatility.",
        content: `
            <p>Spring 2026 fashion is all about embracing color, comfort, and sustainable choices. Here are the essential pieces you need to update your wardrobe this season.</p>
            
            <h2>Lightweight Linen Pieces</h2>
            <p>Linen shirts, pants, and dresses are perfect for spring's unpredictable weather. They're breathable, stylish, and get softer with each wash.</p>
            
            <h2>Pastel Color Palette</h2>
            <p>Soft pastels—lavender, mint green, and powder blue—dominate spring collections, offering a fresh alternative to darker winter tones.</p>
            
            <h2>Sustainable Sneakers</h2>
            <p>Eco-friendly sneakers made from recycled materials are both fashionable and responsible, perfect for casual spring outings.</p>
            
            <h2>Oversized Blazers</h2>
            <p>The oversized blazer continues to be a versatile staple, easily dressed up or down for any occasion.</p>
            
            <h2>Statement Accessories</h2>
            <p>Bold jewelry, colorful bags, and unique sunglasses add personality to any outfit without breaking the bank.</p>
            
            <p>Remember, the best fashion choices are those that make you feel confident and comfortable while aligning with your personal style.</p>
        `
    },
    {
        id: 4,
        slug: "best-fitness-trackers-reviewed",
        title: "Best Fitness Trackers Reviewed",
        category: "Fitness",
        date: "2026-03-01",
        image: "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=800&h=600&fit=crop",
        excerpt: "Compare the top fitness trackers of 2026 to find the perfect device for your health and wellness journey.",
        content: `
            <p>Fitness trackers have evolved significantly, offering more than just step counting. Here's our comprehensive review of 2026's best devices.</p>
            
            <h2>Premium Choice: FitPro Ultra</h2>
            <p>With advanced heart rate monitoring, sleep tracking, and GPS, the FitPro Ultra offers professional-grade metrics in a sleek design. Battery life of 10 days makes it ideal for serious athletes.</p>
            
            <h2>Best Value: ActiveBand 5</h2>
            <p>Don't let the affordable price fool you—the ActiveBand 5 includes most features of premium trackers, including water resistance and smartphone notifications.</p>
            
            <h2>Best for Runners: RunTrack Pro</h2>
            <p>Designed specifically for runners, this tracker offers detailed pace analysis, route mapping, and recovery recommendations based on your performance data.</p>
            
            <h2>Best for Beginners: SimpleTrack</h2>
            <p>With an intuitive interface and essential features, SimpleTrack is perfect for those starting their fitness journey without overwhelming complexity.</p>
            
            <p>Choose based on your specific needs, budget, and fitness goals. All these trackers sync with popular health apps for comprehensive wellness tracking.</p>
        `
    },
    {
        id: 5,
        slug: "skincare-routine-for-glowing-skin",
        title: "Skincare Routine for Glowing Skin",
        category: "Beauty",
        date: "2026-02-20",
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&h=600&fit=crop",
        excerpt: "Achieve radiant, healthy skin with this comprehensive skincare routine featuring the best products of 2026.",
        content: `
            <p>Great skin doesn't happen by chance—it's the result of a consistent, well-planned skincare routine. Here's your guide to glowing skin in 2026.</p>
            
            <h2>Morning Routine</h2>
            <p><strong>Step 1: Gentle Cleanser</strong> - Start with a pH-balanced cleanser that removes overnight oils without stripping your skin.</p>
            <p><strong>Step 2: Vitamin C Serum</strong> - Apply a vitamin C serum to brighten skin and protect against environmental damage.</p>
            <p><strong>Step 3: Moisturizer</strong> - Use a lightweight, hydrating moisturizer suitable for your skin type.</p>
            <p><strong>Step 4: Sunscreen</strong> - Never skip SPF 30+ sunscreen, even on cloudy days.</p>
            
            <h2>Evening Routine</h2>
            <p><strong>Step 1: Double Cleanse</strong> - Remove makeup and sunscreen with an oil-based cleanser, followed by your regular cleanser.</p>
            <p><strong>Step 2: Treatment Serum</strong> - Apply retinol or other treatment serums to address specific concerns.</p>
            <p><strong>Step 3: Night Cream</strong> - Use a richer moisturizer to support skin repair overnight.</p>
            
            <h2>Weekly Treatments</h2>
            <p>Incorporate exfoliation (2-3 times weekly) and face masks (once weekly) for enhanced results.</p>
            
            <p>Consistency is key. Give your routine at least 6-8 weeks before expecting visible results.</p>
        `
    },
    {
        id: 6,
        slug: "top-travel-destinations-2026",
        title: "Top Travel Destinations 2026",
        category: "Travel",
        date: "2026-02-15",
        image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop",
        excerpt: "Explore the most exciting travel destinations of 2026, from hidden gems to popular hotspots.",
        content: `
            <p>As travel rebounds and evolves, 2026 offers incredible destinations for every type of traveler. Here are our top picks.</p>
            
            <h2>1. Iceland - Northern Lights & Geothermal Wonders</h2>
            <p>Experience the magic of the Northern Lights, relax in geothermal pools, and explore dramatic volcanic landscapes. Iceland's commitment to sustainability makes it even more appealing.</p>
            
            <h2>2. Portugal - Coastal Charm & Rich Culture</h2>
            <p>From Lisbon's historic neighborhoods to the Algarve's stunning beaches, Portugal offers diverse experiences, excellent cuisine, and warm hospitality.</p>
            
            <h2>3. Japan - Tradition Meets Innovation</h2>
            <p>Experience ancient temples, cutting-edge technology, world-class cuisine, and the famous cherry blossoms in spring.</p>
            
            <h2>4. New Zealand - Adventure Paradise</h2>
            <p>For outdoor enthusiasts, New Zealand offers unparalleled hiking, stunning fjords, and adventure activities in breathtaking settings.</p>
            
            <h2>5. Morocco - Exotic Markets & Desert Adventures</h2>
            <p>Explore vibrant souks, stay in traditional riads, and experience the Sahara Desert's magic.</p>
            
            <p>Remember to travel responsibly, respect local cultures, and consider the environmental impact of your journey.</p>
        `
    },
    {
        id: 7,
        slug: "smart-home-devices-worth-buying",
        title: "Smart Home Devices Worth Buying",
        category: "Technology",
        date: "2026-02-10",
        image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=800&h=600&fit=crop",
        excerpt: "Transform your house into a smart home with these innovative devices that offer convenience, security, and energy savings.",
        content: `
            <p>Smart home technology has matured significantly, offering reliable solutions that genuinely improve daily life. Here are the devices worth your investment.</p>
            
            <h2>Smart Thermostat</h2>
            <p>Learn your schedule and preferences to optimize heating and cooling, potentially saving 20% on energy bills while maintaining perfect comfort.</p>
            
            <h2>Video Doorbell</h2>
            <p>See and speak with visitors from anywhere, receive package delivery alerts, and enhance home security with motion detection and recording.</p>
            
            <h2>Smart Lighting System</h2>
            <p>Control lights remotely, set schedules, adjust colors and brightness, and create scenes for different activities—all while reducing energy consumption.</p>
            
            <h2>Smart Locks</h2>
            <p>Grant temporary access to guests, receive notifications when doors are opened, and never worry about lost keys again.</p>
            
            <h2>Smart Speakers with Voice Assistants</h2>
            <p>Control other smart devices, play music, set reminders, get weather updates, and more—all hands-free.</p>
            
            <h2>Smart Security Cameras</h2>
            <p>Monitor your home 24/7 with high-definition cameras featuring night vision, motion detection, and cloud storage.</p>
            
            <p>Start with one or two devices and expand gradually. Ensure all devices are compatible with your chosen ecosystem (Alexa, Google Home, or Apple HomeKit).</p>
        `
    },
    {
        id: 8,
        slug: "minimalist-living-less-is-more",
        title: "Minimalist Living: Less is More",
        category: "Home & Living",
        date: "2026-02-05",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=600&fit=crop",
        excerpt: "Discover the benefits of minimalist living and practical tips to declutter your space and simplify your life.",
        content: `
            <p>Minimalism isn't about deprivation—it's about intentionality. By removing excess, we make room for what truly matters.</p>
            
            <h2>Benefits of Minimalist Living</h2>
            <p><strong>Reduced Stress:</strong> Less clutter means less visual noise and mental burden.</p>
            <p><strong>More Time:</strong> Fewer possessions mean less time spent cleaning, organizing, and maintaining.</p>
            <p><strong>Financial Freedom:</strong> Buying less and choosing quality over quantity saves money.</p>
            <p><strong>Environmental Impact:</strong> Consuming less reduces your carbon footprint.</p>
            
            <h2>Getting Started</h2>
            <p><strong>1. Start Small:</strong> Begin with one drawer, closet, or room rather than trying to declutter everything at once.</p>
            <p><strong>2. The One-Year Rule:</strong> If you haven't used something in a year, consider letting it go.</p>
            <p><strong>3. Quality Over Quantity:</strong> Invest in fewer, better-quality items that serve multiple purposes.</p>
            <p><strong>4. Digital Declutter:</strong> Don't forget to organize digital files, unsubscribe from emails, and delete unused apps.</p>
            
            <h2>Maintaining Minimalism</h2>
            <p>Adopt a "one in, one out" rule: when you acquire something new, remove something old. Regularly reassess your possessions and be mindful of new purchases.</p>
            
            <p>Remember, minimalism looks different for everyone. Find the level that brings you peace and joy.</p>
        `
    },
    {
        id: 9,
        slug: "best-coffee-makers-for-home",
        title: "Best Coffee Makers for Home",
        category: "Home & Living",
        date: "2026-02-01",
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800&h=600&fit=crop",
        excerpt: "Find your perfect coffee maker with our detailed reviews of the best machines for every budget and preference.",
        content: `
            <p>Great coffee at home is no longer a luxury—it's achievable with the right equipment. Here's our guide to the best coffee makers of 2026.</p>
            
            <h2>Best Overall: BrewMaster Pro</h2>
            <p>This versatile machine offers espresso, drip coffee, and cold brew options. With programmable settings and a built-in grinder, it's perfect for coffee enthusiasts who want it all.</p>
            <p><strong>Price:</strong> $399 | <strong>Rating:</strong> 4.8/5</p>
            
            <h2>Best Budget: SimpleBrew</h2>
            <p>Don't let the low price fool you—SimpleBrew makes excellent drip coffee with a thermal carafe that keeps coffee hot for hours.</p>
            <p><strong>Price:</strong> $79 | <strong>Rating:</strong> 4.5/5</p>
            
            <h2>Best Espresso: EspressoElite</h2>
            <p>For espresso purists, this machine delivers café-quality shots with precise temperature control and pressure. Includes a steam wand for perfect milk foam.</p>
            <p><strong>Price:</strong> $599 | <strong>Rating:</strong> 4.9/5</p>
            
            <h2>Best Single-Serve: PodPerfect</h2>
            <p>Compatible with multiple pod types, this machine is ideal for households with different coffee preferences. Quick, convenient, and consistent.</p>
            <p><strong>Price:</strong> $149 | <strong>Rating:</strong> 4.6/5</p>
            
            <h2>Best for Cold Brew: ChillBrew</h2>
            <p>Specialized cold brew maker that produces smooth, low-acid coffee concentrate. Simple to use and easy to clean.</p>
            <p><strong>Price:</strong> $89 | <strong>Rating:</strong> 4.7/5</p>
            
            <p>Consider your coffee preferences, budget, and counter space when choosing. All these machines are built to last and come with solid warranties.</p>
        `
    },
    {
        id: 10,
        slug: "sustainable-fashion-brands-to-know",
        title: "Sustainable Fashion Brands to Know",
        category: "Fashion",
        date: "2026-01-25",
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=600&fit=crop",
        excerpt: "Support ethical fashion with these sustainable brands that prove style and responsibility can go hand in hand.",
        content: `
            <p>The fashion industry is transforming, with more brands prioritizing sustainability without compromising style. Here are the leaders making a difference.</p>
            
            <h2>Patagonia</h2>
            <p>A pioneer in sustainable outdoor wear, Patagonia uses recycled materials, ensures fair labor practices, and actively supports environmental causes. Their repair program extends product life significantly.</p>
            
            <h2>Everlane</h2>
            <p>Known for "radical transparency," Everlane shares the true cost of their products and maintains ethical factories. Their minimalist designs are timeless and versatile.</p>
            
            <h2>Reformation</h2>
            <p>Combining sustainability with trendy designs, Reformation uses eco-friendly materials and tracks the environmental impact of each garment. Perfect for fashion-forward consumers.</p>
            
            <h2>Allbirds</h2>
            <p>These comfortable shoes are made from natural, renewable materials like merino wool and eucalyptus fiber. Carbon-neutral shipping is standard.</p>
            
            <h2>Tentree</h2>
            <p>For every item purchased, Tentree plants ten trees. Their casual wear is made from sustainable materials like organic cotton and recycled polyester.</p>
            
            <h2>Making Sustainable Choices</h2>
            <ul>
                <li>Buy less, choose well, make it last</li>
                <li>Look for certifications like Fair Trade, GOTS, or B Corp</li>
                <li>Consider secondhand and vintage options</li>
                <li>Care for clothes properly to extend their life</li>
                <li>Recycle or donate items you no longer wear</li>
            </ul>
            
            <p>Every purchase is a vote for the kind of world we want to live in. Choose brands that align with your values.</p>
        `
    }
];

// Products Data
const products = [
    {
        id: 1,
        name: "Wireless Noise-Cancelling Headphones",
        category: "Technology",
        price: "$299",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop",
        description: "Premium wireless headphones with active noise cancellation, 30-hour battery life, and exceptional sound quality.",
        features: ["Active Noise Cancellation", "30-hour battery", "Premium sound", "Comfortable fit"]
    },
    {
        id: 2,
        name: "Smart Watch Pro",
        category: "Technology",
        price: "$399",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=400&fit=crop",
        description: "Advanced smartwatch with health tracking, GPS, and seamless smartphone integration.",
        features: ["Heart rate monitor", "GPS tracking", "Water resistant", "7-day battery"]
    },
    {
        id: 3,
        name: "Ergonomic Office Chair",
        category: "Home & Living",
        price: "$449",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600&h=400&fit=crop",
        description: "Premium ergonomic chair designed for all-day comfort with adjustable lumbar support and breathable mesh.",
        features: ["Lumbar support", "Adjustable armrests", "Breathable mesh", "360° swivel"]
    },
    {
        id: 4,
        name: "Organic Skincare Set",
        category: "Beauty",
        price: "$89",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=400&fit=crop",
        description: "Complete organic skincare routine with cleanser, serum, moisturizer, and night cream.",
        features: ["100% organic", "Cruelty-free", "All skin types", "Eco-friendly packaging"]
    },
    {
        id: 5,
        name: "Yoga Mat Premium",
        category: "Fitness",
        price: "$79",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&h=400&fit=crop",
        description: "Eco-friendly yoga mat with superior grip and cushioning for all types of practice.",
        features: ["Non-slip surface", "Extra cushioning", "Eco-friendly", "Easy to clean"]
    },
    {
        id: 6,
        name: "Travel Backpack",
        category: "Travel",
        price: "$129",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=400&fit=crop",
        description: "Durable travel backpack with laptop compartment, USB charging port, and water-resistant material.",
        features: ["Laptop compartment", "USB port", "Water-resistant", "Anti-theft design"]
    }
];

// Categories with counts
const categories = [
    { name: "Technology", count: 3, slug: "technology" },
    { name: "Fashion", count: 2, slug: "fashion" },
    { name: "Home & Living", count: 3, slug: "home" },
    { name: "Beauty", count: 1, slug: "beauty" },
    { name: "Fitness", count: 1, slug: "fitness" },
    { name: "Travel", count: 1, slug: "travel" }
];

/**
 * Detail URL for an article. Prefer slug when present.
 * @param {{ id?: number|string, slug?: string }} article
 * @returns {string}
 */
function articleHref(article) {
  if (article && typeof article.slug === "string" && article.slug) {
    return "article.html?slug=" + encodeURIComponent(article.slug);
  }
  return "article.html?id=" + encodeURIComponent(String(article && article.id != null ? article.id : ""));
}

/**
 * Fields used by the list UI for API-published posts.
 * Maps bodyHtml onto content when the list payload includes it.
 * @param {Object} post
 * @returns {Object}
 */
function publishedListFields(post) {
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    category: post.category,
    date: post.date,
    image: post.image || "",
    excerpt: post.excerpt || "",
    content: typeof post.content === "string" ? post.content : "",
    merchantName: typeof post.merchantName === "string" ? post.merchantName.trim() : "",
    prDisclosure: post.prDisclosure === true
  };
}

/**
 * Whether to show PR badge / disclosure (explicit flag only; merchantName alone is not enough).
 * @param {{ prDisclosure?: boolean }} article
 * @returns {boolean}
 */
function isSponsoredArticle(article) {
  return !!(article && article.prDisclosure === true);
}

/**
 * PR badge for list cards (AccessTrade / affiliate disclosure).
 * @param {{ merchantName?: string }} article
 * @returns {string}
 */
function sponsoredPrBadge(article) {
  if (!isSponsoredArticle(article)) return "";
  return '<span class="card-pr-badge" aria-label="広告・PR">PR</span>';
}

/**
 * Card thumbnail with optional PR overlay.
 * @param {{ image?: string, title?: string, merchantName?: string }} article
 * @returns {string}
 */
function articleCardMedia(article) {
  const image = article.image || "";
  const title = article.title || "";
  return (
    `<div class="post-card-media">${sponsoredPrBadge(article)}` +
    `<img src="${image}" alt="${title}"></div>`
  );
}

/**
 * Merge API posts into articles. Same slug keeps API list fields
 * and any static content already on the article.
 * @param {Array<Object>} remotePosts
 */
function mergePublishedPosts(remotePosts) {
  if (!Array.isArray(remotePosts)) return;

  /** @type {Map<string, Object>} */
  const incoming = new Map();
  remotePosts.forEach((post) => {
    if (!post || typeof post.slug !== "string" || !post.slug) return;
    incoming.set(post.slug, publishedListFields(post));
  });

  for (let index = 0; index < articles.length; index += 1) {
    const current = articles[index];
    const remote = current.slug ? incoming.get(current.slug) : null;
    if (!remote) continue;
    const staticContent = current.content;
    articles[index] = { ...current, ...remote };
    if (staticContent) articles[index].content = staticContent;
    incoming.delete(remote.slug);
  }

  incoming.forEach((post) => {
    articles.push(post);
  });

  refreshCategoryCounts();
}

/**
 * Rebuild category sidebar counts from the merged articles list.
 */
function refreshCategoryCounts() {
  if (!Array.isArray(categories)) return;
  categories.forEach((cat) => {
    cat.count = articles.filter((article) => {
      if (!article || !article.category) return false;
      return (
        article.category.toLowerCase() === cat.name.toLowerCase()
        || article.category.toLowerCase() === cat.slug.toLowerCase()
      );
    }).length;
  });
}

/** @type {Promise<void>|null} */
let publishedPostsPromise = null;

/**
 * Fetch GET /api/posts and merge. A failed request leaves the static list in place.
 * @returns {Promise<void>}
 */
function loadPublishedPosts() {
  if (!publishedPostsPromise) {
    publishedPostsPromise = fetchAndMergePublishedPosts();
  }
  return publishedPostsPromise;
}

/**
 * @returns {Promise<void>}
 */
async function fetchAndMergePublishedPosts() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const response = await fetch("/api/posts", { cache: "no-store", signal: controller.signal });
    if (!response.ok) return;
    const data = await response.json();
    mergePublishedPosts(Array.isArray(data) ? data : data.posts);
  } catch (error) {
    console.error("Published posts unavailable, showing static articles.", error);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Load body HTML (+ optional metadata) for one API-published article.
 * @param {string} slug
 * @returns {Promise<{ bodyHtml: string, images?: string[], image?: string, title?: string, excerpt?: string, category?: string, date?: string, author?: string }|null>}
 */
async function loadPublishedArticle(slug) {
  const response = await fetch("/api/posts/" + encodeURIComponent(slug), { cache: "no-store" });
  if (!response.ok) return null;
  const data = await response.json();
  if (typeof data === "string") return { bodyHtml: data };
  if (!data || typeof data.bodyHtml !== "string") return null;
  return data;
}

/**
 * Load body HTML for one API-published article.
 * @param {string} slug
 * @returns {Promise<string|null>}
 */
async function loadPublishedBody(slug) {
  const data = await loadPublishedArticle(slug);
  return data ? data.bodyHtml : null;
}
