import { Bot, Code, Globe, Server, ShoppingCart, Star } from "lucide-react";

export const SERVICE_LINKS = [
    { href: '/services/website-development', label: 'Websites' },
    { href: '/services/minecraft', label: 'Minecraft' },
    { href: '/services/discord-bots', label: 'Discord' },
    { href: '/services/hosting', label: 'Hosting' },
    { href: '/services/marketplace', label: 'Marketplace' },
];

export const NAV_LINKS = [
    { href: '/', label: 'Home' },
    { href: '#', label: 'Services' }, // Placeholder, functionality is in Header.tsx
    { href: '/services/premium', label: 'Premium' },
    { href: '/investor', label: 'Investors' },
    { href: '/contact', label: 'Contact' },
];


export const WEBSITE_SERVICES = [
  { name: "Landing Page Design", price: 75, description: "A single, impactful page to launch your product." },
  { name: "Portfolio Website", price: 150, description: "Showcase your work with a stunning personal gallery." },
  { name: "Business Website", price: 250, isBase: true, description: "A professional multi-page site for your company." },
  { name: "E-commerce Store", price: 400, isBase: true, description: "A complete online store to sell your products." },
  { name: "Custom Web App", price: 800, isBase: true, description: "Complex applications with custom logic and databases." },
  { name: "Website Redesign", price: 200, isBase: true, description: "Modernize and upgrade your existing website." },
];

export const MINECRAFT_SERVICES = {
  setups: [
    { name: "Survival Server", price: 25, description: "Classic survival with ranks and economy." },
    { name: "Lifesteal SMP", price: 30, description: "High-stakes survival where players steal hearts." },
    { name: "Skyblock Server", price: 40, description: "Island-based survival with custom challenges." },
    { name: "Prison Server", price: 50, description: "Mine your way to freedom with progressive ranks." },
    { name: "Factions Server", price: 45, description: "Team-based PvP with base building and raiding." },
  ],
  addons: [
    { name: "Plugin Configuration", price: 5, unit: "/ plugin", description: "Configuration of your provided plugins." },
    { name: "Permission Setup (LuckPerms)", price: 10, description: "Complex permission setup for ranks." },
    { name: "BungeeCord/Velocity Setup", price: 15, description: "Link multiple servers together." },
    { name: "Server Optimization", price: 20, description: "Improve performance and reduce lag." },
    { name: "Custom Spawn Build", price: 50, isBase: true, description: "A unique, professionally built spawn area." },
    { name: "Investor Leaderboards", price: 25, description: "Display top investors or donors in-game." },
  ]
};

export const DISCORD_SERVICES = {
  bots: [
    { name: "Moderation Bot", price: 20, description: "Automate server moderation and logging." },
    { name: "Ticket System Bot", price: 25, description: "A professional support ticket system." },
    { name: "Economy & Game Bot", price: 40, description: "Engage users with currency and games." },
    { name: "Music Bot", price: 30, description: "A private, high-quality music bot for your server." },
    { name: "Custom Feature Development", price: 50, isBase: true, description: "Have a unique idea? We'll build it." },
    { name: "Bot Web Dashboard", price: 100, isBase: true, description: "Manage your bot from a web interface." },
  ],
  templates: [
    { name: "Gaming Community Server", price: 15, description: "A feature-rich template for gaming communities." },
    { name: "Support Server", price: 15, description: "A pre-configured server for customer support." },
    { name: "Study Group Server", price: 10, description: "A template for collaborative learning environments." },
    { name: "Custom Server Template", price: 30, isBase: true, description: "A server template built to your specifications." },
  ],
};


export const HOSTING_SERVICES = {
  website: { name: "Web Hosting", price: 5, unit: "/month", description: "Reliable hosting for personal or business sites." },
  minecraft: [
    { name: "Starter (4GB RAM)", price: 8, unit: "/month" },
    { name: "Pro (8GB RAM)", price: 15, unit: "/month" },
    { name: "Extreme (16GB RAM)", price: 25, unit: "/month" },
  ],
  discord: { name: "Discord Bot Hosting", price: 3, unit: "/month", description: "24/7 hosting for your Discord bot." },
  vps: { name: "VPS Hosting", price: 20, unit: "/month", isBase: true, description: "A dedicated virtual server for your projects." },
};

export const MARKETPLACE_SERVICES = [
  { name: "Logo Design", price: 25, description: "A unique logo to represent your brand." },
  { name: "Server Banner", price: 20, description: "An eye-catching banner for your server listing." },
  { name: "Full Branding Kit", price: 75, description: "Logo, banner, icons, and color palette." },
  { name: "Thumbnail Pack (5)", price: 15, description: "Custom thumbnails for your content." },
  { name: "UI/UX Mockup (1 Page)", price: 30, description: "A professional design for your app or website." },
];

export const PREMIUM_MEMBERSHIP = {
  price: 15,
  unit: "/ month",
  features: [
    "Priority support queue",
    "25% faster delivery on all orders",
    "20% discount on all services & marketplace items",
    "Exclusive access to beta features",
    "Premium role on our Discord server",
  ]
};

export const ADDON_SERVICES = [
    { name: "Fast Delivery (24–48 hrs)", price: 5 },
    { name: "Full Support + Fixes (1 month)", price: 5 },
    { name: "Custom Package", price: "Varies" },
];
