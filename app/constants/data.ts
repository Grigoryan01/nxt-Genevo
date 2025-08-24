import LinkdlnLogo from "/icons/linkdln.svg";
import FacebookLogo from "/icons/facebook.svg";
import DocumnentLogo from "/icons/document.svg";
import SettingsLogo from "/icons/settings.svg";
import RepeatLogo from "/icons/repeat.svg";
import ProgressLogo from "/icons/progress.svg";
import BookIcon from "/icons/book.svg";
import Puzzle from "/icons/puzzle.svg";
import SnowballIcon from "/icons/snowball.svg";
import SellFirstImage from "/images/sell1.png";
import SellSecondImage from "/images/sell2.png";
import SellThirdImage from "/images/sell3.png";
import SellFourthImage from "/images/sell4.png";
import ToolsFirstImage from "/images/tools1.png";
import ToolsSecongImage from "/images/tools2.png";
import ToolsThirdImage from "/images/tools3.png";
import ToolsLastImage from "/images/tools4.png";


export const navigation = [
  { name: "Shop", href: "/shop" },
  { name: "Solutions", href: "solutions" },
  { name: "Resources", href: "resources" },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
];
export const footerNavigation = {
  leads: [
    { name: "Clothing", href: "#" },
    { name: "Real Estate", href: "#" },
    { name: "Technology", href: "#" },
  ],
  services: [
    { name: "Fulfillment Policies", href: "#" },
    { name: "Privacy Policy", href: "privacy" },
    { name: "KYC Policies", href: "#" },
  ],
};
export const socialLinks = [
  {
    icon: LinkdlnLogo,
    alt: "LinkedIn",
    href: "https://www.linkedin.com/company/vipbs/",
  },
  {
    icon: FacebookLogo,
    alt: "Facebook",
    href: "https://www.facebook.com/people/VIP-Business-Services/61569554494061/",
  },
];

export const slides = [
  {
    id: 1,
    title: "B2B Sales Teams",
    subtitle: "Let your reps focus",
    image: SellFirstImage,
  },
  {
    id: 2,
    title: "Marketing Agencies",
    subtitle: "Power campaigns with",
    image: SellSecondImage,
  },
  {
    id: 3,
    title: "Recruiters & Staffing",
    subtitle: "Find matching candidat",
    image: SellThirdImage,
  },
  {
    id: 4,
    title: "Tech Startups",
    subtitle: "Book more local jobs.",
    image: SellFourthImage,
  },
  {
    id: 5,
    title: "B2B Sales Teams",
    subtitle: "Let your reps focus",
    image: SellFirstImage,
  },
  {
    id: 6,
    title: "Marketing Agencies",
    subtitle: "Power campaigns with",
    image: SellSecondImage,
  },
  {
    id: 7,
    title: "Recruiters & Staffing",
    subtitle: "Find matching candidat",
    image: SellThirdImage,
  },
  {
    id: 8,
    title: "Tech Startups",
    subtitle: "Book more local jobs.",
    image: SellFourthImage,
  },
];

export const infoCards = [
  {
    icon: DocumnentLogo,
    title: "Prebuilt Templates",
    text: "Start fast with professionally written cold and warm email templates tailored to your audience.",
  },
  {
    icon: SettingsLogo,
    title: "Smart Triggers",
    text: "Emails automatically adjust based on lead actions — like opens, clicks, or replies.",
  },
  {
    icon: RepeatLogo,
    title: "Behavior-Based Sequences",
    text: "Send timely, personalized follow-ups based on each lead’s stage, behavior, and funnel position.",
  },
  {
    icon: ProgressLogo,
    title: "Reply & Engagement Tracking",
    text: "Track who’s opening, clicking, and replying — no guessing.",
  },
];

export const features = [
  {
    iconSrc: BookIcon,
    title: "Instant Data Access",
    description: "Leads delivered in minutes, not days.",
  },
  {
    iconSrc: Puzzle,
    title: "AI-Powered Accuracy",
    description: "Smart filters and human-grade validation.",
  },
  {
    iconSrc: SnowballIcon,
    title: "Scalable Pricing",
    description: "Buy exactly what you need — no fluff.",
  },
];

export const tiers = [
  {
    id: 1,
    name: "Solar Leads",
    price: "$1",
    description:
      "High-intent homeowners ready to install or switch to solar energy",
    features: [
      "Geo-targeted leads for local installers",
      "Location-based targeting for local installers",
      "Region-specific leads for local installers",
    ],
    featured: false,
  },
  {
    id: 2,
    name: "Healthcare Leads",
    price: "$6",
    description:
      "Active home buyers, sellers, and property investors by zip code.",
    features: [
      "Residential & commercial segmentation",
      "Residential & commercial segmentation",
      "Ideal for agents, lenders, or closing services",
    ],
    featured: true,
  },
  {
    id: 3,
    name: "Real Estate Leads",
    price: "$5",
    description:
      "Active home buyers, sellers, and property investors by zip code",
    features: [
      "Residential & commercial segmentation",
      "Residential & commercial segmentation",
      "Ideal for agents, lenders, or closing services",
    ],
    featured: false,
  },
];

export const toolsImages = [
  ToolsFirstImage,
  ToolsSecongImage,
  ToolsThirdImage,
  ToolsLastImage,
  ToolsFirstImage,
  ToolsSecongImage,
  ToolsThirdImage,
  ToolsLastImage,
];

export const about = [
  {
    iconSrc: BookIcon,
    title: "AI-Driven Matching",
    description:
      "Deliver leads that match by intent, specialty, and location — powered by smart automation.",
  },
  {
    iconSrc: Puzzle,
    title: "Faster Conversions",
    description:
      "Get prospects who are pre-qualified and sales-ready, cutting time to close.",
  },
  {
    iconSrc: SnowballIcon,
    title: "Custom Lead Strategies",
    description:
      "Tailored campaigns to your industry, goals, and team size — not one-size-fits-all.",
  },
  {
    iconSrc: SnowballIcon,
    title: "Verified for Accuracy",
    description:
      "Phone-verified, updated, and cross-checked leads for better reach and engagement.",
  },
];

export const tags = [
  "Customization",
  "Growth",
  "Impact",
  "Trust",
  "Scalability",
  "Lead Intelligence",
  "Integration",
];

export const values = [
  {
    icon: "/icons/focus.svg",
    alt: "Customer Focus",
    title: "Customer Focus",
    description:
      "We put your success first — every solution is built with your goals in mind.",
  },
  {
    icon: "/icons/innovation.svg",
    alt: "Innovation",
    title: "Innovation",
    description:
      "We constantly evolve and adopt the latest technologies to stay ahead.",
  },
  {
    icon: "/icons/integrity.svg",
    alt: "Integrity",
    title: "Integrity",
    description:
      "We value transparency, honesty, and trust in every interaction.",
  },
  {
    icon: "/icons/excellence.svg",
    alt: "Excellence",
    title: "Excellence",
    description:
      "We strive for top-tier results and never settle for “good enough”.",
  },
];

export const aboutSlider = [
{
    iconSrc: SnowballIcon,
    title: "Industry-Focused Fit",
    description:
      "We deliver tailored solutions built to fit your unique vertical, your team’s structure, and your organizational goals—ensuring that every strategy we design is practical, scalable, and aligned with how you operate, so you can achieve meaningful and lasting results.",
  },
  {
    iconSrc: SnowballIcon,
    title: "Industry-Focused Fit",
    description:
      "We deliver tailored solutions built to fit your unique vertical, your team’s structure, and your organizational goals—ensuring that every strategy we design is practical, scalable, and aligned with how you operate, so you can achieve meaningful and lasting results.",
  },
  {
    iconSrc: SnowballIcon,
    title: "Industry-Focused Fit",
    description:
      "We deliver tailored solutions built to fit your unique vertical, your team’s structure, and your organizational goals—ensuring that every strategy we design is practical, scalable, and aligned with how you operate, so you can achieve meaningful and lasting results.",
  },
  {
    iconSrc: SnowballIcon,
    title: "Industry-Focused Fit",
    description:
      "We deliver tailored solutions built to fit your unique vertical, your team’s structure, and your organizational goals—ensuring that every strategy we design is practical, scalable, and aligned with how you operate, so you can achieve meaningful and lasting results.",
  },
  {
    iconSrc: SnowballIcon,
    title: "Industry-Focused Fit",
    description:
      "We deliver tailored solutions built to fit your unique vertical, your team’s structure, and your organizational goals—ensuring that every strategy we design is practical, scalable, and aligned with how you operate, so you can achieve meaningful and lasting results.",
  },
  {
    iconSrc: SnowballIcon,
    title: "Industry-Focused Fit",
    description:
      "We deliver tailored solutions built to fit your unique vertical, your team’s structure, and your organizational goals—ensuring that every strategy we design is practical, scalable, and aligned with how you operate, so you can achieve meaningful and lasting results.",
  },
  {
    iconSrc: SnowballIcon,
    title: "Industry-Focused Fit",
    description:
      "We deliver tailored solutions built to fit your unique vertical, your team’s structure, and your organizational goals—ensuring that every strategy we design is practical, scalable, and aligned with how you operate, so you can achieve meaningful and lasting results.",
  },
  {
    iconSrc: SnowballIcon,
    title: "Industry-Focused Fit",
    description:
      "We deliver tailored solutions built to fit your unique vertical, your team’s structure, and your organizational goals—ensuring that every strategy we design is practical, scalable, and aligned with how you operate, so you can achieve meaningful and lasting results.",
  },
  {
    iconSrc: SnowballIcon,
    title: "Industry-Focused Fit",
    description:
      "We deliver tailored solutions built to fit your unique vertical, your team’s structure, and your organizational goals—ensuring that every strategy we design is practical, scalable, and aligned with how you operate, so you can achieve meaningful and lasting results.",
  },
  {
    iconSrc: SnowballIcon,
    title: "Industry-Focused Fit",
    description:
      "We deliver tailored solutions built to fit your unique vertical, your team’s structure, and your organizational goals—ensuring that every strategy we design is practical, scalable, and aligned with how you operate, so you can achieve meaningful and lasting results.",
  }
];