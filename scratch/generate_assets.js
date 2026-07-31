const fs = require('fs');
const path = require('path');

const categories = [
  'Hero',
  'Dashboard',
  'Cards',
  'Buttons',
  'Pricing',
  'Landing Pages',
  'Mobile UI',
  'Icons',
  'Illustrations'
];

const adjectives = ['Sleek', 'Premium', 'Minimal', 'Dynamic', 'Glowing', 'Glassmorphic', 'Modern', 'Futuristic', 'Flat', 'Geometric', 'Isometric', 'Interactive', 'Clean', 'Bold', 'Dark', 'Adaptive'];
const nouns = {
  'Hero': ['Header', 'Banner', 'Intro Layout', 'Launch Screen', 'Newsletter Header', 'Feature Split Block', 'Centered Hero', 'Video Intro Display'],
  'Dashboard': ['Sidebar Menu', 'Metrics Overview Grid', 'User Profile Card', 'Analytics Panel', 'Recent Transactions List', 'Stats Card', 'Notification Center', 'Settings Form Panel'],
  'Cards': ['Feature Grid Card', 'Testimonial Block', 'Blog Post Preview', 'Product Showcase', 'Team Bio Card', 'Interactive hover-glow Card', 'Call to Action Block'],
  'Buttons': ['Neon Glow Action Button', 'Gradient Action Button', 'Glassmorphic Border Button', 'Loading Spinner Button', 'Pill Tag Toggle', 'Double Accent Button', 'Social Authentication Group'],
  'Pricing': ['Stripe-style Pricing Grid', 'Single Tier Starter Pack', 'Feature Comparison Matrix', 'Billing Cycle Toggle Card', 'Enterprise Quote Form'],
  'Landing Pages': ['SaaS App Home Page', 'E-commerce Store Front', 'Agency Portfolio Index', 'Fintech Platform Intro', 'Mobile App Promotion Layout'],
  'Mobile UI': ['Mobile Header Navigation', 'Mobile Bottom Bar Selector', 'Mobile Auth Lockscreen', 'Mobile Settings List', 'Mobile Message Feed Bubble'],
  'Icons': ['SaaS Interface Icons Set', 'Social Media Branding Set', 'Dashboard Core Actions Icons', 'Weather Forecast Glow Icons', 'Payment Provider Badges'],
  'Illustrations': ['Abstract Glass Geometric Shapes', 'SaaS Concept Graphics', '404 Empty State Vector Illustration', 'Success Action Feedback Graph', 'Project Launch Rocket Art']
};

const descriptions = {
  'Hero': 'A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs.',
  'Dashboard': 'A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists.',
  'Cards': 'A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines.',
  'Buttons': 'An interactive button component designed with rich spring animations, glows, and custom hover states.',
  'Pricing': 'A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters.',
  'Landing Pages': 'A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements.',
  'Mobile UI': 'A compact layout template designed for responsive mobile layouts, screens, and menus.',
  'Icons': 'A set of vector-based outline icons configured with custom glowing accents and responsive scaling.',
  'Illustrations': 'A premium vector illustration to add rich art design details to your empty states, pages, and landing headers.'
};

const assets = [];

// Seeded random helper to make runs predictable
let seed = 12345;
function random() {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

function getRandomItem(arr) {
  return arr[Math.floor(random() * arr.length)];
}

// Generate 100 items
for (let i = 1; i <= 100; i++) {
  const category = categories[(i - 1) % categories.length];
  const adj = getRandomItem(adjectives);
  const noun = getRandomItem(nouns[category]);
  const name = `${adj} ${noun}`;
  const id = `${category.toLowerCase().replace(/\s+/g, '-')}-${i}`;
  
  const type = random() > 0.4 ? 'Premium' : 'Free';
  const popularity = Math.floor(random() * 900) + 100; // 100 to 1000 downloads
  
  // Creation date over the last 30 days
  const daysAgo = Math.floor(random() * 30);
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  const createdAt = date.toISOString().split('T')[0];
  
  // Custom Tailwind Code Template
  const codeTemplate = `<div className="p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300">
  <span className="text-[10px] uppercase font-bold text-brand-primary">${category}</span>
  <h3 className="text-lg font-black text-white mt-1">${name}</h3>
  <p className="text-gray-400 text-xs mt-2">${descriptions[category]}</p>
  <button className="mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all">
    Deploy Component
  </button>
</div>`;

  assets.push({
    id,
    name,
    category,
    description: `${descriptions[category]} Part of our premium ${adj.toLowerCase()} UI series.`,
    type,
    popularity,
    createdAt,
    codeTemplate
  });
}

// Write to typescript file
const fileContent = `export interface UIAsset {
  id: string;
  name: string;
  category: 'Hero' | 'Dashboard' | 'Cards' | 'Buttons' | 'Pricing' | 'Landing Pages' | 'Mobile UI' | 'Icons' | 'Illustrations';
  description: string;
  type: 'Free' | 'Premium';
  popularity: number;
  createdAt: string;
  codeTemplate: string;
}

export const UI_ASSETS: UIAsset[] = ${JSON.stringify(assets, null, 2)};
`;

fs.writeFileSync(path.join(process.cwd(), 'src/data/assetsData.ts'), fileContent, 'utf-8');
console.log('Successfully generated 100 assets in src/data/assetsData.ts');
