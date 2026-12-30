/**
 * Single source of truth for the whole portfolio.
 * Every fact below is taken from `f:\portfolio-data-inventory-2026-12-28-ar.md`.
 * Do not add testimonials, pricing, years of experience, client counts, city,
 * CV downloads, or invented URLs. Performance scores/load times are shown as
 * "displayed" figures carried over from the inventory.
 */

export type Lang = "ar" | "en";

export interface Localized {
  ar: string;
  en: string;
}

const L = (ar: string, en: string): Localized => ({ ar, en });

export const LANGS: Lang[] = ["ar", "en"];

/* -------------------------------------------------------------------------- */
/*  Brand & contact                                                           */
/* -------------------------------------------------------------------------- */

export const BRAND = {
  mark: "AH.",
  name: L("أحمد حمدي", "Ahmed Hamdy"),
  role: L("مطور ووردبريس وواجهات أمامية", "WordPress & Frontend Developer"),
  siteUrl: "https://www.ahmedhamdy09.me",
  email: "contact@ahmedhamdy09.me",
  whatsapp: {
    display: "+20 155 387 2075",
    number: "201553872075",
    url: "https://wa.me/201553872075",
  },
  socials: [
    { key: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/ahmed-hamdy-b1620a392" },
    { key: "github", label: "GitHub", url: "https://github.com/Ahmedhamdy009" },
    { key: "x", label: "X", url: "https://x.com/AhmedHa16224863" },
    { key: "facebook", label: "Facebook", url: "https://www.facebook.com/61565314121039" },
    { key: "instagram", label: "Instagram", url: "https://www.instagram.com/ahmed_hamdy_09" },
    { key: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@ahmed00118834" },
  ],
} as const;

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 120,
  emailMax: 180,
  phoneMax: 40,
  messageMin: 10,
  messageMax: 2000,
} as const;

/* -------------------------------------------------------------------------- */
/*  Navigation                                                                */
/* -------------------------------------------------------------------------- */

export interface NavLink {
  key: string;
  href: string;
  label: Localized;
}

export const NAV_LINKS: NavLink[] = [
  { key: "home", href: "/", label: L("الرئيسية", "Home") },
  { key: "projects", href: "/projects", label: L("المشاريع", "Projects") },
  { key: "services", href: "/#services", label: L("الخدمات", "Services") },
  { key: "process", href: "/#process", label: L("منهجية العمل", "Process") },
  { key: "blog", href: "/blog", label: L("المدونة", "Blog") },
];

/* -------------------------------------------------------------------------- */
/*  Hero                                                                      */
/* -------------------------------------------------------------------------- */

export const HERO = {
  kicker: L("مطور ووردبريس وواجهات أمامية", "WordPress & Frontend Developer"),
  name: L("أحمد حمدي", "Ahmed Hamdy"),
  // Rotating specialty lines from the inventory ("WordPress & WooCommerce Developer"
  // and "Frontend & UI/UX Specialist").
  rotatingLead: L("متخصص في", "Specialised in"),
  rotating: [
    L("تطوير ووردبريس ووكومرس", "WordPress & WooCommerce development"),
    L("تطوير الواجهات وتجربة المستخدم", "Frontend & UI/UX engineering"),
  ],
  bio: L(
    "أبني مواقع ومتاجر إلكترونية سريعة الاستجابة تجمع بين الأداء العالي، الكود النظيف، وتجربة مستخدم مدروسة — من أول هيكلة حتى الإطلاق.",
    "I build fast, responsive websites and online stores that pair strong performance with clean code and a considered user experience — from first structure to launch."
  ),
  primaryCta: L("استعرض المشاريع", "View projects"),
  secondaryCta: L("ابدأ مشروعك", "Start a project"),
  cards: {
    performance: {
      value: "95+",
      title: L("تركيز على الأداء", "Performance Focused"),
      subtitle: "Core Web Vitals",
    },
    stack: {
      value: "WP",
      title: L("مطور ووردبريس", "WordPress Developer"),
      subtitle: "WooCommerce & WordPress",
    },
  },
  strip: [
    { value: "95+", label: L("PageSpeed", "PageSpeed"), tone: "verified" as const },
    { value: "0", label: L("حشو إضافات", "Plugin Bloat"), tone: "plain" as const },
    { value: "100%", label: L("تحكم العميل", "Client Control"), tone: "plain" as const },
  ],
  portrait: {
    src: "/images/about-portrait-1-1.webp",
    alt: L("صورة أحمد حمدي الشخصية", "Portrait of Ahmed Hamdy"),
    width: 600,
    height: 600,
    caption: L("أحمد حمدي — مطور ووردبريس وواجهات أمامية", "Ahmed Hamdy — WordPress & Frontend Developer"),
  },
};

/* -------------------------------------------------------------------------- */
/*  Metrics band                                                              */
/* -------------------------------------------------------------------------- */

/**
 * Inventory note (kept verbatim from the current live site):
 * "10+ Projects Built & Delivered" is displayed on the current site while this
 * v1 shows 7 case studies. Before DNS cutover, confirm the figure against the
 * evidence or soften it — do NOT invent a replacement number.
 * "95+" is labelled as a Target exactly as in the inventory.
 */
export const METRICS: Array<{
  value: string;
  label: Localized;
  tone: "plain" | "verified";
}> = [
  { value: "10+", label: L("مشروعًا مبنيًا ومسلَّمًا", "Projects Built & Delivered"), tone: "plain" },
  { value: "95+", label: L("هدف Google PageSpeed", "Google PageSpeed Target"), tone: "verified" },
  { value: "100%", label: L("توافق مع الشاشات ومحركات البحث", "Responsive & SEO Compliance"), tone: "plain" },
  { value: "0", label: L("حشو إضافات · 100% تحكم للعميل", "Plugin Bloat · 100% Client Control"), tone: "plain" },
];

export const TICKER_ITEMS = [
  "WordPress",
  "WooCommerce",
  "Elementor Pro",
  "ACF Pro",
  "Core Web Vitals",
  "Technical SEO",
  "JavaScript ES6+",
  "React",
  "PHP & MySQL",
  "Figma",
  "Git & GitHub",
  "CI/CD",
  "REST API",
  "Responsive Design",
];

/* -------------------------------------------------------------------------- */
/*  Services (exactly 8, from the inventory)                                  */
/* -------------------------------------------------------------------------- */

export type ServiceIcon = "code" | "cart" | "layout" | "refresh" | "gauge" | "search" | "pen" | "devices";

export interface Service {
  id: string;
  index: string;
  icon: ServiceIcon;
  title: Localized;
  summary: Localized;
  description: Localized;
  tags: string[];
}

export const SERVICES: Service[] = [
  {
    id: "custom-wordpress",
    index: "01",
    icon: "code",
    title: L("تطوير ووردبريس مخصص", "Custom WordPress Development"),
    summary: L("قوالب مخصصة، Custom Post Types، وACF Pro.", "Custom themes, Custom Post Types, and ACF Pro."),
    description: L(
      "قالب ووردبريس مخصص يُبنى بكود نظيف وهيكلة واضحة: أنواع محتوى Custom Post Types، حقول ACF Pro، وتنظيم يسهّل على العميل إدارة الموقع وتوسيعه دون لمس الكود.",
      "A custom WordPress theme built on clean code and a clear structure: Custom Post Types, ACF Pro fields, and an organisation that keeps the site easy for the client to manage and extend without touching code."
    ),
    tags: ["WordPress Core", "Custom Themes", "ACF Pro & CPT", "PHP & MySQL"],
  },
  {
    id: "woocommerce",
    index: "02",
    icon: "cart",
    title: L("تطوير متاجر WooCommerce", "WooCommerce Development"),
    summary: L("بوابات دفع، شحن، سلة منزلقة، وفلاتر AJAX.", "Payment gateways, shipping, slide cart, and AJAX filters."),
    description: L(
      "متجر WooCommerce متكامل يشمل بوابات الدفع والشحن، سلة منزلقة، وفلاتر AJAX سريعة، مع ضبط مسار الشراء ليصل العميل إلى إتمام الطلب بأقل خطوات ممكنة.",
      "A complete WooCommerce storefront with payment and shipping gateways, a slide-out cart, and fast AJAX filters — with the purchase path tuned so shoppers reach checkout in fewer steps."
    ),
    tags: ["WooCommerce", "AJAX Filters", "Slide Cart", "Caching Systems"],
  },
  {
    id: "elementor",
    index: "03",
    icon: "layout",
    title: L("إلمنتور / Elementor Pro", "Elementor / Elementor Pro"),
    summary: L("تصميم Pixel-Perfect وCSS مخصص.", "Pixel-perfect design and custom CSS."),
    description: L(
      "تنفيذ تصميم Pixel-Perfect داخل Elementor / Elementor Pro باستخدام الحاويات (Containers) وCSS مخصص، بهيكلة نظيفة تحافظ على السرعة وسهولة التعديل من لوحة التحكم.",
      "Pixel-perfect delivery inside Elementor / Elementor Pro using containers and custom CSS, with a tidy structure that protects speed and keeps every section editable from the dashboard."
    ),
    tags: ["Elementor Pro", "Custom CSS", "Responsive Design", "CSS Animations"],
  },
  {
    id: "redesign",
    index: "04",
    icon: "refresh",
    title: L("إعادة تصميم وتحديث المواقع", "Website Redesign & Modernization"),
    summary: L("هوية أوضح، هيكلة أنظف، وسرعة أعلى.", "Clearer identity, cleaner structure, better speed."),
    description: L(
      "تحديث الموقع الحالي بهوية بصرية أوضح، هيكلة معلومات أنظف، وسرعة أعلى، مع الحفاظ على المحتوى القائم وروابط SEO حفاظًا على ترتيبك في نتائج البحث.",
      "Modernising an existing site with a clearer visual identity, cleaner information architecture, and better speed — while preserving existing content and SEO-friendly URLs."
    ),
    tags: ["Custom Themes", "Core Web Vitals", "Technical SEO", "Responsive Design"],
  },
  {
    id: "performance",
    index: "05",
    icon: "gauge",
    title: L("تحسين الأداء", "Performance Optimization"),
    summary: L("Core Web Vitals وهدف PageSpeed 95+.", "Core Web Vitals and a 95+ PageSpeed target."),
    description: L(
      "تحسين Core Web Vitals ورفع نتائج Google PageSpeed نحو 95+ عبر ضبط الصور، أنظمة التخزين المؤقت، تقليل الأصول غير الضرورية، وقياس النتائج عبر Chrome DevTools.",
      "Improving Core Web Vitals and pushing Google PageSpeed toward 95+ by tuning images, caching systems, trimming unnecessary assets, and measuring results with Chrome DevTools."
    ),
    tags: ["Core Web Vitals", "Image Optimization", "Caching Systems", "Chrome DevTools"],
  },
  {
    id: "seo",
    index: "06",
    icon: "search",
    title: L("تحسين محركات البحث التقني", "Technical & On-Page SEO"),
    summary: L("Schema.org وJSON-LD وتهيئة تقنية شاملة.", "Schema.org, JSON-LD, and full technical setup."),
    description: L(
      "تهيئة تقنية شاملة لمحركات البحث: Schema.org وJSON-LD، هيكلة عناوين دلالية، وضبط عناصر الصفحة الأساسية لمساعدة محركات البحث على فهم محتواك وعرضه بدقة.",
      "A thorough technical SEO setup: Schema.org and JSON-LD, semantic heading structure, and on-page fundamentals tuned so search engines understand and present your content accurately."
    ),
    tags: ["Technical SEO", "Schema.org", "JSON-LD", "HTML5 Semantic"],
  },
  {
    id: "figma",
    index: "07",
    icon: "pen",
    title: L("تحويل Figma إلى WordPress", "Figma to WordPress"),
    summary: L("من تصميم Figma إلى قالب ووردبريس مطابق للبكسل.", "From Figma file to a pixel-accurate WordPress theme."),
    description: L(
      "تحويل تصميم Figma إلى قالب ووردبريس مطابق للبكسل ومتجاوب بالكامل، مع الحفاظ على نظام التصميم (الألوان، الخطوط، المسافات) كما صُمّم ليكون سهل الإدارة لاحقًا.",
      "Turning a Figma design into a pixel-accurate, fully responsive WordPress theme while preserving the design system — colours, typography, spacing — exactly as designed and easy to manage afterwards."
    ),
    tags: ["Figma", "HTML5 Semantic", "Modern CSS3", "Flexbox & Grid"],
  },
  {
    id: "frontend",
    index: "08",
    icon: "devices",
    title: L("تصميم متجاوب وواجهات أمامية", "Responsive Web Design & Frontend"),
    summary: L("HTML5 / CSS3 / JavaScript ومعايير WCAG.", "HTML5 / CSS3 / JavaScript with WCAG standards."),
    description: L(
      "واجهات أمامية سريعة ومتجاوبة تُبنى بـ HTML5 وModern CSS3 وJavaScript ES6+ وReact عند الحاجة، مع التزام بمعايير WCAG للوصولية وتجربة استخدام سلسة على كل الشاشات.",
      "Fast, responsive front-ends built with HTML5, modern CSS3, and JavaScript ES6+ — reaching for React when it earns its place — with WCAG accessibility standards and a smooth experience on every screen."
    ),
    tags: ["HTML5 Semantic", "Modern CSS3", "JavaScript ES6+", "React", "WCAG"],
  },
];

/* -------------------------------------------------------------------------- */
/*  Projects (exactly 7, from the inventory)                                  */
/* -------------------------------------------------------------------------- */

export type ProjectFilterId = "all" | "wordpress" | "woocommerce" | "real-estate" | "frontend" | "landing-page";
export type ProjectCategory = Exclude<ProjectFilterId, "all">;

export const PROJECT_FILTERS: Array<{ id: ProjectFilterId; label: Localized }> = [
  { id: "all", label: L("الكل", "All") },
  { id: "wordpress", label: L("ووردبريس", "WordPress") },
  { id: "woocommerce", label: L("ووكومرس", "WooCommerce") },
  { id: "real-estate", label: L("عقارات", "Real Estate") },
  { id: "frontend", label: L("واجهات أمامية", "Frontend") },
  { id: "landing-page", label: L("صفحة هبوط", "Landing Page") },
];

export interface Project {
  slug: string;
  index: string;
  /** Brand names stay in Latin in both languages. */
  name: string;
  tagline: Localized;
  summary: Localized;
  challenge: Localized;
  solution: Localized;
  strengths: Localized[];
  stack: string[];
  /** Displayed figures from the inventory project page. Omit what is not listed. */
  metrics: { score?: string; load?: string };
  award?: Localized;
  liveUrl?: string;
  image: string;
  imageAlt: Localized;
  categories: ProjectCategory[];
  featured: boolean;
  /** The four projects shown in the current homepage grid. */
  featuredOnHome: boolean;
  /** Preserved legacy path from the old site (redirected in next.config.ts). */
  legacyPath?: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "one-shop",
    index: "01",
    name: "One-Shop",
    tagline: L("متجر ووكومرس متعدد الأقسام", "Multi-section WooCommerce storefront"),
    summary: L(
      "متجر إلكتروني متكامل يجمع الأزياء والإلكترونيات والعطور في تجربة شراء واحدة سريعة وواضحة.",
      "A complete online store bringing fashion, electronics, and perfumes into one fast, coherent shopping experience."
    ),
    challenge: L(
      "توحيد ثلاثة أقسام مختلفة — أزياء وإلكترونيات وعطور — داخل متجر واحد يظل سريعًا وسهل التصفح، مع مسار شراء قصير ودعم لتتبع الطلبات.",
      "Uniting three distinct departments — fashion, electronics, and perfumes — inside one store that stays fast and easy to browse, with a short purchase path and order tracking."
    ),
    solution: L(
      "بناء متجر WooCommerce بأقسام واضحة، ميجا منيو وقسم للبراندات، سلة منزلقة، وتتبع طلبات، مع شحن مجاني للطلبات فوق 5,000 جنيه وإرجاع خلال 14 يومًا.",
      "Built on WooCommerce with clear departments, a mega menu and brands section, a slide-out cart, and order tracking — plus free shipping over 5,000 EGP and 14-day returns."
    ),
    strengths: [
      L("ثلاثة أقسام رئيسية: أزياء، إلكترونيات، وعطور", "Three core departments: fashion, electronics, and perfumes"),
      L("ميجا منيو وقسم مخصص للبراندات", "Mega menu with a dedicated brands section"),
      L("سلة منزلقة وتتبع طلبات", "Slide-out cart and order tracking"),
      L("شحن مجاني للطلبات فوق 5,000 جنيه وإرجاع خلال 14 يومًا", "Free shipping over 5,000 EGP and 14-day returns"),
    ],
    stack: ["WordPress Core", "WooCommerce", "Custom Themes", "JavaScript ES6+", "Technical SEO"],
    metrics: { score: "99/100", load: "0.9s" },
    award: L("المشروع الأعلى تقييمًا ★★★★★ 5.0", "Top-Rated Project ★★★★★ 5.0"),
    liveUrl: "https://ecommercer-site.wasmer.app/",
    image: "/images/projects/one-shop.webp",
    imageAlt: L("لقطة من متجر One-Shop متعدد الأقسام", "Screenshot of the One-Shop multi-section storefront"),
    categories: ["woocommerce", "wordpress"],
    featured: true,
    featuredOnHome: true,
  },
  {
    slug: "aurelia-estates",
    index: "02",
    name: "Aurelia Estates",
    tagline: L("بوابة عقارية إماراتية فاخرة", "Luxury UAE real-estate portal"),
    summary: L(
      "بوابة عقارية تجمع 34 وحدة في أربع إمارات، ببحث هرمي وأربع عملات وحاسبة تمويل وعائد.",
      "A property portal gathering 34 units across four emirates, with hierarchical search, four currencies, and a financing and yield calculator."
    ),
    challenge: L(
      "تنظيم 34 وحدة موزعة بين دبي وأبوظبي والشارقة والعين داخل بوابة فاخرة تتيح الوصول السريع للوحدة المناسبة عبر بحث هرمي، مع عرض الأسعار بأربع عملات وحساب التمويل والعائد.",
      "Organising 34 units across Dubai, Abu Dhabi, Sharjah, and Al Ain inside a luxury portal that leads buyers to the right unit through hierarchical search, with pricing in four currencies and built-in financing and yield calculations."
    ),
    solution: L(
      "بوابة عقارات فاخرة ببحث هرمي وأربع عملات وحاسبة تمويل وعائد، مع تحميل لا يتجاوز 0.9 ثانية.",
      "A luxury real-estate portal with hierarchical search, four currencies, and a financing and yield calculator, loading in 0.9 seconds."
    ),
    strengths: [
      L("34 وحدة موزعة على دبي وأبوظبي والشارقة والعين", "34 units across Dubai, Abu Dhabi, Sharjah, and Al Ain"),
      L("بحث هرمي متعدد المستويات", "Hierarchical, multi-level search"),
      L("عرض الأسعار بأربع عملات", "Pricing in four currencies"),
      L("حاسبة تمويل وعائد", "Financing and yield calculator"),
    ],
    stack: ["WordPress Core", "Custom Themes", "ACF Pro & CPT", "JavaScript ES6+", "Responsive Design"],
    metrics: { load: "0.9s" },
    liveUrl: undefined,
    image: "/images/projects/aurelia-estates.svg",
    imageAlt: L(
      "رسم تخطيطي لبوابة Aurelia Estates العقارية (صورة مؤقتة بدل لقطة الشاشة الأصلية)",
      "Schematic preview of the Aurelia Estates property portal (placeholder for the real screenshot)"
    ),
    categories: ["real-estate", "frontend", "wordpress"],
    featured: true,
    featuredOnHome: true,
  },
  {
    slug: "elysium-villas",
    index: "03",
    name: "Elysium Villas",
    tagline: L("معرض عقارات فاخرة عالمية", "Global luxury villa showcase"),
    summary: L(
      "معرض لستة عقارات فاخرة بقيمة $137.4M، بمخططات تفاعلية وحاسبة بخمس عملات وخريطة طيران.",
      "A showcase of six luxury residences worth $137.4M, with interactive plans, a five-currency calculator, and a flight map."
    ),
    challenge: L(
      "تقديم ستة عقارات فاخرة بقيمة إجمالية $137.4M في Cap Ferrat وLake Como ودبي وSantorini وGstaad وAmalfi، مع مخططات تفاعلية وحاسبة بخمس عملات وخريطة طيران وربط كل ذلك بمحتوى قابل للتحرير بالكامل.",
      "Presenting six luxury residences worth $137.4M in total across Cap Ferrat, Lake Como, Dubai, Santorini, Gstaad, and Amalfi, with interactive floor plans, a five-currency calculator, and a flight map — all driven by fully editable content."
    ),
    solution: L(
      "بناء المعرض على ACF و26 ويدجت Elementor مخصصًا، مع مخططات تفاعلية وحاسبة بخمس عملات وخريطة طيران، وأداء معروض 99% وتحميل 0.7 ثانية.",
      "Built on ACF with 26 custom Elementor widgets, interactive plans, a five-currency calculator, and a flight map — showing 99% performance and 0.7s load time."
    ),
    strengths: [
      L("6 عقارات بقيمة إجمالية $137.4M", "Six residences totalling $137.4M"),
      L("مخططات تفاعلية لكل عقار", "Interactive plans for each residence"),
      L("حاسبة بخمس عملات", "Five-currency calculator"),
      L("خريطة طيران", "Flight map"),
      L("ACF و26 ويدجت Elementor مخصصًا", "ACF and 26 custom Elementor widgets"),
    ],
    stack: ["WordPress Core", "Elementor Pro", "ACF Pro & CPT", "Custom Themes", "JavaScript ES6+"],
    metrics: { score: "99%", load: "0.7s" },
    liveUrl: undefined,
    image: "/images/projects/elysium-villas.svg",
    imageAlt: L(
      "رسم تخطيطي لمعرض Elysium Villas (صورة مؤقتة بدل لقطة الشاشة الأصلية)",
      "Schematic preview of the Elysium Villas showcase (placeholder for the real screenshot)"
    ),
    categories: ["real-estate", "landing-page", "wordpress"],
    featured: true,
    featuredOnHome: true,
  },
  {
    slug: "aglow-shop",
    index: "04",
    name: "Aglow Shop",
    tagline: L("متجر أزياء ولايف ستايل", "Fashion & lifestyle store"),
    summary: L(
      "متجر WooCommerce للأزياء ولايف ستايل بفلاتر AJAX وخيارات ألوان ومقاسات وسلة منزلقة.",
      "A WooCommerce fashion and lifestyle store with AJAX filters, colour and size options, and a slide-out cart."
    ),
    challenge: L(
      "تسهيل اكتشاف المنتجات في متجر أزياء ولايف ستايل عبر تصفية فورية حسب الألوان والمقاسات دون إبطاء الصفحة.",
      "Making product discovery effortless in a fashion and lifestyle store with instant colour and size filtering that never slows the page down."
    ),
    solution: L(
      "فلاتر AJAX سريعة، خيارات ألوان ومقاسات واضحة، وسلة منزلقة تُبقي العميل في سياق التصفح — بأداء معروض 98/100 وتحميل 1.0 ثانية.",
      "Fast AJAX filters, clear colour and size options, and a slide-out cart that keeps shoppers in context — with a displayed 98/100 score and 1.0s load time."
    ),
    strengths: [
      L("فلاتر AJAX للمنتجات", "AJAX product filters"),
      L("خيارات ألوان ومقاسات", "Colour and size options"),
      L("سلة منزلقة", "Slide-out cart"),
      L("أداء معروض 98/100 وتحميل 1.0 ثانية", "Displayed 98/100 score and 1.0s load"),
    ],
    stack: ["WordPress Core", "WooCommerce", "Custom Themes", "JavaScript ES6+", "Image Optimization"],
    metrics: { score: "98/100", load: "1.0s" },
    liveUrl: "https://aglow-shop.wasmer.app/",
    image: "/images/projects/aglow-shop.webp",
    imageAlt: L("لقطة من متجر Aglow Shop للأزياء ولايف ستايل", "Screenshot of the Aglow Shop fashion and lifestyle store"),
    categories: ["woocommerce", "wordpress"],
    featured: true,
    featuredOnHome: true,
  },
  {
    slug: "realtor",
    index: "05",
    name: "Realtor",
    tagline: L("بوابة عقارية ثنائية اللغة", "Bilingual real-estate portal"),
    summary: L(
      "بوابة عقارية ثنائية اللغة بفلاتر للموقع والغرف والمساحة والنوع، مبنية على CPT وACF.",
      "A bilingual property portal filterable by location, rooms, area, and type, built on CPT and ACF."
    ),
    challenge: L(
      "بناء بوابة عقارية تعمل بلغتين مع بحث دقيق حسب الموقع وعدد الغرف والمساحة ونوع العقار، وتظل سريعة مع تعدد الفلاتر.",
      "Building a property portal that works in two languages with precise search by location, room count, area, and property type — while staying fast under layered filters."
    ),
    solution: L(
      "هيكلة مخصصة من Custom Post Types وحقول ACF تغذي الفلاتر والبطاقات، بأداء معروض 98/100 وتحميل 0.9 ثانية.",
      "A custom structure of Custom Post Types and ACF fields feeding the filters and cards, with a displayed 98/100 score and 0.9s load time."
    ),
    strengths: [
      L("واجهة ثنائية اللغة (عربي / إنجليزي)", "Bilingual interface (Arabic / English)"),
      L("فلاتر: الموقع، الغرف، المساحة، النوع", "Filters: location, rooms, area, type"),
      L("مبنية على Custom Post Types وحقول ACF", "Built on Custom Post Types and ACF fields"),
      L("أداء معروض 98/100 وتحميل 0.9 ثانية", "Displayed 98/100 score and 0.9s load"),
    ],
    stack: ["WordPress Core", "Custom Themes", "ACF Pro & CPT", "JavaScript ES6+", "Technical SEO"],
    metrics: { score: "98/100", load: "0.9s" },
    liveUrl: "https://real-estates.wasmer.app/",
    image: "/images/projects/realtor.webp",
    imageAlt: L("لقطة من البوابة العقارية Realtor", "Screenshot of the Realtor property portal"),
    categories: ["real-estate", "wordpress", "frontend"],
    featured: false,
    featuredOnHome: false,
  },
  {
    slug: "kronos-labs",
    index: "06",
    name: "Kronos Labs",
    tagline: L("متجر عتاد استوديو صوت", "Studio audio gear store"),
    summary: L(
      "متجر WooCommerce لعتاد الاستوديو بمواصفات ACF حية ومنشئ حزم بخصم 15% وعملات متعددة.",
      "A WooCommerce store for studio gear with live ACF specs, a bundle builder with 15% off, and multi-currency pricing."
    ),
    challenge: L(
      "عرض مواصفات تقنية دقيقة لعتاد استوديو الصوت بشكل حي، مع تشجيع الشراء المتعدد عبر منشئ حزم ودعم عدة عملات.",
      "Presenting accurate, live specifications for studio audio gear, encouraging multi-item purchases through a bundle builder, and supporting multiple currencies."
    ),
    solution: L(
      "مواصفات حية من حقول ACF، منشئ حزم يمنح خصم 15%، وتعدد عملات — بأداء معروض 98/100 وتحميل 0.9 ثانية.",
      "Live specs pulled from ACF fields, a bundle builder granting a 15% discount, and multi-currency support — with a displayed 98/100 score and 0.9s load time."
    ),
    strengths: [
      L("مواصفات ACF حية لكل منتج", "Live ACF specs for every product"),
      L("منشئ حزم بخصم 15%", "Bundle builder with 15% discount"),
      L("تعدد العملات", "Multi-currency support"),
      L("أداء معروض 98/100 وتحميل 0.9 ثانية", "Displayed 98/100 score and 0.9s load"),
    ],
    stack: ["WordPress Core", "WooCommerce", "ACF Pro & CPT", "Custom Themes", "JavaScript ES6+"],
    metrics: { score: "98/100", load: "0.9s" },
    liveUrl: undefined,
    image: "/images/projects/kronos-labs.svg",
    imageAlt: L(
      "رسم تخطيطي لمتجر Kronos Labs (صورة مؤقتة بدل لقطة الشاشة الأصلية)",
      "Schematic preview of the Kronos Labs store (placeholder for the real screenshot)"
    ),
    categories: ["woocommerce", "wordpress"],
    featured: false,
    featuredOnHome: false,
  },
  {
    slug: "velvet-aurelia",
    index: "07",
    name: "Velvet Aurelia",
    tagline: L("مطعم ومقهى فاخر", "Luxury restaurant & specialty café"),
    summary: L(
      "منصة مطعم ومقهى فاخر بمنيو تفاعلي من 4 أقسام وسلة طلبات وحجز طاولات بتذكرة رقمية.",
      "A luxury restaurant and café platform with a 4-section interactive menu, order cart, and table booking with a digital ticket."
    ),
    challenge: L(
      "صناعة تجربة رقمية فاخرة لمطعم ومقهى مختص: منيو تفاعلي من أربعة أقسام، سلة طلبات فورية، وحجز طاولات يصدر تذكرة رقمية — دون أكواد مكدسة.",
      "Crafting a premium digital experience for a restaurant and specialty café: a four-section interactive menu, instant order cart, and table booking that issues a digital ticket — without piling on code."
    ),
    solution: L(
      "بناء المنصة على Elementor containers، مع منيو تفاعلي من 4 أقسام، سلة طلبات، وحجز طاولات بتذكرة رقمية — بأداء معروض 99/100 وتحميل 0.8 ثانية.",
      "Built with Elementor containers, a four-section interactive menu, an order cart, and table booking with a digital ticket — with a displayed 99/100 score and 0.8s load time."
    ),
    strengths: [
      L("منيو تفاعلي من 4 أقسام", "4-section interactive menu"),
      L("سلة طلبات فورية", "Instant order cart"),
      L("حجز طاولات بتذكرة رقمية", "Table booking with a digital ticket"),
      L("بناء نظيف على Elementor containers", "Clean build on Elementor containers"),
    ],
    stack: ["WordPress Core", "Elementor Pro", "ACF Pro & CPT", "JavaScript ES6+", "Custom Themes"],
    metrics: { score: "99/100", load: "0.8s" },
    liveUrl: "https://project-aiahmed001122.wasmer.app/",
    image: "/images/projects/velvet-aurelia.webp",
    imageAlt: L("لقطة من منصة Velvet Aurelia للمطعم والمقهى", "Screenshot of the Velvet Aurelia restaurant and café platform"),
    categories: ["wordpress", "landing-page", "frontend"],
    featured: true,
    featuredOnHome: false,
    legacyPath: "/project/al-mathaq/",
  },
];

export const HOME_PROJECTS = PROJECTS.filter((project) => project.featuredOnHome);

export function getProject(slug: string) {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  return index === -1 ? PROJECTS[0] : PROJECTS[(index + 1) % PROJECTS.length];
}

export function getPrevProject(slug: string) {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  return index === -1
    ? PROJECTS[PROJECTS.length - 1]
    : PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
}

export function projectImageUnoptimized(image: string) {
  return image.endsWith(".svg");
}

/* -------------------------------------------------------------------------- */
/*  Process (exactly 4 stages, with the inventory deliverables)               */
/* -------------------------------------------------------------------------- */

export type StageIcon = "search" | "palette" | "code" | "shield";

export interface ProcessStage {
  index: string;
  icon: StageIcon;
  title: Localized;
  /** Stage 4 has no duration in the inventory — left undefined on purpose. */
  duration?: Localized;
  description: Localized;
  deliverablesLabel: Localized;
  deliverables: Localized[];
}

export const PROCESS: ProcessStage[] = [
  {
    index: "01",
    icon: "search",
    title: L("الاستكشاف وتحديد النطاق", "Discovery & Scope"),
    duration: L("1–2 يوم", "1–2 days"),
    description: L(
      "أبدأ بفهم أهداف المشروع وجمهوره ونطاق العمل بدقة، وأحوّلها إلى متطلبات واضحة ومؤشرات نجاح قابلة للقياس قبل كتابة أي سطر كود.",
      "I start by understanding the project goals, audience, and exact scope, then turn them into clear requirements and measurable success criteria before a single line of code is written."
    ),
    deliverablesLabel: L("المخرجات", "Deliverables"),
    deliverables: [
      L("SRS Requirements Doc — وثيقة متطلبات المشروع", "SRS Requirements Doc"),
      L("Technical Sitemap — خريطة موقع تقنية", "Technical Sitemap"),
      L("Target KPIs & SLAs — مؤشرات النجاح ومستويات الخدمة المستهدفة", "Target KPIs & SLAs"),
    ],
  },
  {
    index: "02",
    icon: "palette",
    title: L("تجربة المستخدم والتصميم التفاعلي", "UI/UX & Prototyping"),
    duration: L("2–3 أيام", "2–3 days"),
    description: L(
      "أترجم المتطلبات إلى هيكل واضح وتصميم واجهات مدروس، ثم أبني نموذجًا تفاعليًا في Figma يمكن تجربته والموافقة عليه قبل بدء التطوير.",
      "Requirements become a clear structure and considered interface design, then an interactive Figma prototype that can be tested and approved before development begins."
    ),
    deliverablesLabel: L("المخرجات", "Deliverables"),
    deliverables: [L("Interactive Figma Prototype — نموذج Figma تفاعلي", "Interactive Figma Prototype")],
  },
  {
    index: "03",
    icon: "code",
    title: L("التطوير النظيف", "Clean Development"),
    duration: L("3–5 أيام", "3–5 days"),
    description: L(
      "أبني الموقع بقالب WordPress مخصص وحقول ACF Pro، بكود منظم وسهل الصيانة، مع التزام كامل بالتصميم المعتمد ومعايير الأداء والاستجابة.",
      "The site is built as a custom WordPress theme with ACF Pro fields, written in organised, maintainable code that follows the approved design and performance standards."
    ),
    deliverablesLabel: L("المخرجات", "Deliverables"),
    deliverables: [L("Custom WordPress Theme + ACF Pro Fields — قالب WordPress مخصص وحقول ACF Pro", "Custom WordPress Theme + ACF Pro fields")],
  },
  {
    index: "04",
    icon: "shield",
    title: L("الفحص والإطلاق والتسليم", "QA, Launch & Handover"),
    description: L(
      "أختبر الموقع على الأجهزة والمتصفحات، وأراجع الأداء والأمان، ثم أطلقه وأسلّم الإدارة بفيديو شرح واضح يُمكّنك من التحديث بثقة.",
      "The site is tested across devices and browsers, performance and security are reviewed, then it goes live and is handed over with a clear admin explainer video so you can update it with confidence."
    ),
    deliverablesLabel: L("المخرجات", "Deliverables"),
    deliverables: [
      L("Core Web Vitals Audit — تدقيق Core Web Vitals", "Core Web Vitals Audit"),
      L("SSL & Security Hardening — تأمين وتحصين الموقع", "SSL & Security Hardening"),
      L("Admin Explainer Video — فيديو شرح للإدارة", "Admin Explainer Video"),
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Skills & tools (all 25 inventory items, grouped)                          */
/* -------------------------------------------------------------------------- */

export interface SkillGroup {
  id: string;
  index: string;
  title: Localized;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    index: "G.01",
    title: L("الواجهات الأمامية", "Frontend"),
    skills: [
      "HTML5 Semantic",
      "Modern CSS3",
      "JavaScript ES6+",
      "React",
      "Responsive Design",
      "Flexbox & Grid",
      "CSS Animations",
      "Modern Glass UI",
    ],
  },
  {
    id: "wordpress",
    index: "G.02",
    title: L("ووردبريس وPHP", "WordPress & PHP"),
    skills: ["WordPress Core", "Custom Themes", "ACF Pro & CPT", "Elementor Pro", "WooCommerce", "PHP & MySQL", "REST API"],
  },
  {
    id: "performance",
    index: "G.03",
    title: L("الأداء", "Performance"),
    skills: ["Core Web Vitals", "Image Optimization", "Caching Systems", "Chrome DevTools"],
  },
  {
    id: "seo",
    index: "G.04",
    title: L("تحسين محركات البحث", "SEO"),
    skills: ["Technical SEO"],
  },
  {
    id: "workflow",
    index: "G.05",
    title: L("سير العمل والأدوات", "Workflow & Tools"),
    skills: ["Git & GitHub", "CI/CD", "VS Code", "Figma", "NPM & Node"],
  },
];

export const SKILL_COUNT = SKILL_GROUPS.reduce((total, group) => total + group.skills.length, 0);

/* -------------------------------------------------------------------------- */
/*  Project brief builder (no pricing — collects scope only)                   */
/* -------------------------------------------------------------------------- */

export interface BriefOption {
  id: string;
  label: Localized;
}

export const BRIEF_TYPES: BriefOption[] = [
  { id: "woocommerce", label: L("متجر WooCommerce", "WooCommerce store") },
  { id: "website", label: L("موقع شركة أو بورتفوليو", "Company or portfolio site") },
  { id: "real-estate", label: L("بوابة عقارية", "Real-estate portal") },
  { id: "restaurant", label: L("مطعم أو كافيه", "Restaurant or café") },
  { id: "redesign", label: L("إعادة تصميم موقع قائم", "Redesign an existing site") },
  { id: "figma", label: L("تحويل Figma إلى WordPress", "Figma to WordPress") },
  { id: "performance", label: L("تحسين أداء وSEO", "Performance & SEO") },
  { id: "other", label: L("مشروع آخر", "Something else") },
];

export const BRIEF_SCOPES: BriefOption[] = [
  { id: "uiux", label: L("تصميم UI/UX (Figma)", "UI/UX design (Figma)") },
  { id: "theme", label: L("تطوير قالب WordPress مخصص", "Custom WordPress theme") },
  { id: "acf", label: L("أنواع محتوى CPT وحقول ACF", "CPT & ACF fields") },
  { id: "store", label: L("متجر إلكتروني وفلاتر AJAX", "Store & AJAX filters") },
  { id: "orders", label: L("طلبات أو حجوزات أونلاين", "Online orders or bookings") },
  { id: "bilingual", label: L("دعم لغتين (عربي / إنجليزي)", "Bilingual (Arabic / English)") },
  { id: "performance", label: L("تحسين Core Web Vitals", "Core Web Vitals tuning") },
  { id: "seo", label: L("تهيئة Technical SEO", "Technical SEO setup") },
];

export const BRIEF_LANGUAGES: BriefOption[] = [
  { id: "ar", label: L("عربي RTL", "Arabic RTL") },
  { id: "en", label: L("English LTR", "English LTR") },
  { id: "both", label: L("ثنائي اللغة", "Bilingual") },
];

export const BRIEF_DEFAULTS = {
  type: "woocommerce",
  scopes: ["theme"] as string[],
  language: "ar",
};

/** Maps each service ID to the matching preset inside ProjectBriefBuilder. */
export const SERVICE_BRIEF_PRESETS: Record<string, { type: string; scopes: string[] }> = {
  "custom-wordpress": { type: "website", scopes: ["theme", "acf"] },
  woocommerce: { type: "woocommerce", scopes: ["theme", "store", "orders"] },
  elementor: { type: "website", scopes: ["uiux", "theme"] },
  redesign: { type: "redesign", scopes: ["uiux", "performance", "seo"] },
  performance: { type: "performance", scopes: ["performance"] },
  seo: { type: "performance", scopes: ["seo"] },
  figma: { type: "figma", scopes: ["uiux", "theme"] },
  frontend: { type: "website", scopes: ["uiux", "performance"] },
};

/** Maps each project slug to the matching preset inside ProjectBriefBuilder. */
export const PROJECT_BRIEF_PRESETS: Record<string, { type: string; scopes: string[] }> = {
  "one-shop": { type: "woocommerce", scopes: ["theme", "store", "orders"] },
  "aurelia-estates": { type: "real-estate", scopes: ["theme", "acf", "performance"] },
  "elysium-villas": { type: "real-estate", scopes: ["theme", "acf", "performance"] },
  "aglow-shop": { type: "woocommerce", scopes: ["theme", "store"] },
  realtor: { type: "real-estate", scopes: ["theme", "acf", "bilingual"] },
  "kronos-labs": { type: "woocommerce", scopes: ["theme", "acf", "store"] },
  "velvet-aurelia": { type: "restaurant", scopes: ["uiux", "theme", "orders"] },
};

/* -------------------------------------------------------------------------- */
/*  Blog (exactly 2 articles, inventory slugs preserved)                      */
/* -------------------------------------------------------------------------- */

export interface BlogSection {
  heading: Localized;
  paragraphs: Localized[];
}

export interface BlogPost {
  slug: string;
  category: Localized;
  title: Localized;
  excerpt: Localized;
  readingTime: Localized;
  /** Shown only where the inventory specifies it (English version v1.2.0). */
  version?: Partial<Record<Lang, string>>;
  keywords: string[];
  cover: string;
  coverAlt: Localized;
  intro: Localized;
  sections: BlogSection[];
  checklistTitle: Localized;
  checklist: Localized[];
  related: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "wp-security-architect",
    category: L("الأمان والتحصين", "Security & Hardening"),
    title: L(
      "مهندس أمان ووردبريس: حماية دفاعية متعددة الطبقات",
      "WordPress Security Architect: Defense in Depth, Layer by Layer"
    ),
    excerpt: L(
      "الأمان ليس إضافة تثبّتها وتنسى الأمر، بل معمارية متكاملة. خطة عملية بطبقات: التحكم في الوصول، نظافة الكود، قواعد الحافة، المراقبة، والاستعادة.",
      "Security is not a plugin you install once — it is an architecture. A practical, layer-by-layer blueprint: access control, code hygiene, edge rules, monitoring, and recovery."
    ),
    readingTime: L("8 دقائق قراءة", "8 min read"),
    keywords: [
      "WordPress Security",
      "Defense in Depth",
      "Hardening",
      "WAF",
      "WooCommerce",
      "Least Privilege",
      "Backup & Recovery",
    ],
    cover: "/images/blog/wp-security-architect.svg",
    coverAlt: L(
      "غلاف مقال مهندس أمان ووردبريس — خمس طبقات حماية",
      "Cover graphic for the WordPress Security Architect article — five protection layers"
    ),
    intro: L(
      "معظم اختراقات ووردبريس لا تحدث لأن المهاجم عبقري نادر، بل لأن طبقة واحدة فقط كانت تحمل العبء كله. مهندس الأمان يتعامل مع الموقع كنظام طبقات: الهوية، الكود، الحافة، سلسلة التوريد، ثم الاستعادة. هذا الدليل يرتّب العمل على هذه الطبقات بالترتيب الذي يقلّل المخاطر بأقل تعقيد ممكن.",
      "Most WordPress breaches do not happen because an attacker is unusually brilliant. They happen because a single layer was carrying the whole load. A security architect treats the site as a stack of layers — identity, code, edge, supply chain, and recovery. This guide orders the work along those layers, reducing risk with the least possible complexity."
    ),
    sections: [
      {
        heading: L("ابدأ بنموذج تهديد، لا بقائمة إضافات", "Start with a threat model, not a plugin list"),
        paragraphs: [
          L(
            "كل موقع ووردبريس تواجهه الأبواب الأربعة نفسها: بيانات الدخول، الإضافات والثيمات الضعيفة، إعدادات السيرفر الخاطئة، وبيئة الاستضافة. قبل تغيير أي إعداد، ارسم ما تحميه بالضبط: حسابات الإدارة، بيانات العملاء، ومسارات الدفع. الموقع التعريفي ومتجر WooCommerce لا يملكان سطح هجوم واحدًا، فلا يجب أن يملكا قائمة فحص واحدة.",
            "Every WordPress site faces the same four doors: credentials, vulnerable extensions, server misconfiguration, and the hosting environment. Before changing a single setting, map what you are actually protecting — admin accounts, customer data, payment flows. A brochure site and a WooCommerce store do not share one attack surface, so they should not share one checklist."
          ),
          L(
            "اكتب مصفوفة وصول من سطر واحد لكل دور: من يسجّل الدخول؟ بأي صلاحية؟ من أين؟ وما الذي يستطيع تغييره؟ هذه الورقة وحدها ستكشف غالبية الثغرات الإدارية قبل أن يبدأ أي عمل تقني.",
            "Write an access matrix with one line per role: who logs in, with which capability, from where, and what they can change. That single page will expose most administrative gaps before any technical work begins."
          ),
        ],
      },
      {
        heading: L("الطبقة الأولى — الهوية والتحكم في الوصول", "Layer 1 — Identity & access control"),
        paragraphs: [
          L(
            "أقل الصلاحيات هي أرخص إجراء أمني ستنفّذه على الإطلاق. استبدل بمنح دور «محرر» للجميع صلاحيات محددة لكل شخص، وافرض كلمات مرور قوية مع مصادقة ثنائية لكل حساب إداري، ولا تُبقِ اسم المستخدم الافتراضي `admin`. فعّل تحديد محاولات الدخول، وانتهاء الجلسات الخاملة، وتسجيل الخروج الإجباري عند تغيير كلمة المرور.",
            "Least privilege is the cheapest security control you will ever ship. Replace blanket editor roles with explicit capabilities, enforce strong passwords with two-factor authentication on every administrator account, and retire the default `admin` username. Add login-attempt throttling, idle-session expiry, and forced logout on password change."
          ),
          L(
            "في متاجر WooCommerce تحديدًا، افصل حسابات العملاء عن حسابات الفريق وراجع قائمة المستخدمين بجدول ثابت. وإذا حدث أي تسريب محتمل، بدّل مفاتيح الأمان في `wp-config.php` عبر الأمر `wp config shuffle-salts` ثم أجبر جميع المستخدمين على إعادة تسجيل الدخول.",
            "In WooCommerce stores especially, keep customer accounts separate from staff accounts and review the user list on a fixed schedule. If any leak is suspected, rotate the security keys and salts in `wp-config.php` with `wp config shuffle-salts`, then force every user to sign in again."
          ),
        ],
      },
      {
        heading: L("الطبقة الثانية — نظافة الكود وقاعدة البيانات", "Layer 2 — Code & database hygiene"),
        paragraphs: [
          L(
            "معظم الاختراقات تصل عبر كود يثق بمدخلات المستخدم. في القوالب والإضافات المخصصة: هرّب المخرجات عند الطباعة (`esc_html`، `esc_attr`، `esc_url`، `wp_kses_post`)، ونقِّ المدخلات عند الاستقبال (`sanitize_text_field`، `absint`)، وتحقّق من النية عبر `nonce` وصلاحية `current_user_can()` قبل أي عملية كتابة.",
            "Most breaches arrive through code that trusts user input. In custom themes and plugins: escape on output (`esc_html`, `esc_attr`, `esc_url`, `wp_kses_post`), sanitize on input (`sanitize_text_field`, `absint`), and verify intent with a `nonce` plus `current_user_can()` before any write."
          ),
          L(
            "لا تُدخل المتغيرات مباشرة في استعلامات SQL أبدًا؛ استخدم `$wpdb->prepare()` دائمًا. وعلى مستوى قاعدة البيانات: احذف القوالب والإضافات غير المستخدمة، أزل نسخ التجربة المنسية، وأوقف محرر الملفات في بيئة الإنتاج عبر `DISALLOW_FILE_EDIT`.",
            "Never interpolate variables into SQL — always go through `$wpdb->prepare()`. At the database level, delete unused themes and plugins, remove forgotten staging copies, and disable the file editor in production with `DISALLOW_FILE_EDIT`."
          ),
        ],
      },
      {
        heading: L("الطبقة الثالثة — الحافة والسيرفر", "Layer 3 — The edge & the server"),
        paragraphs: [
          L(
            "نادرًا ما يكون ووردبريس نفسه خط الدفاع الأول. أنهِ الاتصال عبر TLS حديث مع HSTS، وأضف ترويسات أمان مثل `Content-Security-Policy` (ابدأ بوضع التقرير فقط)، و`X-Content-Type-Options`، و`Referrer-Policy`. امنع `XML-RPC` وتنفيذ ملفات PHP داخل مجلد `uploads` عبر قواعد السيرفر، وأضف تحديدًا لمعدل الطلبات وجدار حماية تطبيقات على الحافة.",
            "WordPress itself is rarely the right first line of defence. Terminate TLS with modern protocols and HSTS, add security headers such as `Content-Security-Policy` (start in report-only mode), `X-Content-Type-Options`, and `Referrer-Policy`. Block `XML-RPC` and PHP execution inside `uploads` through web-server rules, and add rate limiting plus a WAF at the edge."
          ),
          L(
            "إذا كان الموقع خلف Cloudflare أو وسيط Node/Vercel، طبّق القواعد نفسها هناك حتى لا يصل زحف البوتات إلى PHP أصلًا. أما صلاحيات الملفات فتبقى محافظة: `644` للملفات، و`755` للمجلدات، و`wp-config.php` أشد تقييدًا من الجميع.",
            "If the site sits behind Cloudflare or a Node/Vercel proxy, enforce the same rules there so bot traffic never reaches PHP. File permissions stay conservative: `644` for files, `755` for directories, and `wp-config.php` tighter than everything else."
          ),
        ],
      },
      {
        heading: L("الطبقة الرابعة — سلسلة التوريد والتحديثات", "Layer 4 — Supply chain & updates"),
        paragraphs: [
          L(
            "كل إضافة أو قالب هو كود طرف ثالث يعمل بصلاحيات قاعدة بياناتك. احتفظ بمكدس قصير ومراجَع، وتابع تاريخ آخر تحديث لكل امتداد، واحذف كل ما لا يُستخدم فعلًا. طبّق تحديثات النواة والقوالب والإضافات وفق جدول منتظم مع نسخة احتياطية تلقائية قبل كل جولة.",
            "Every plugin and theme is third-party code running with your database credentials. Keep a short, reviewed stack, track each extension's last update, and remove anything that is not genuinely in use. Apply core, theme, and plugin updates on a schedule, with an automatic backup taken before every run."
          ),
          L(
            "فعّل التحديثات التلقائية لإصدارات النواة الفرعية ورقع الأمان، واختبر الإصدارات الرئيسية في بيئة تجربة أولًا. وللكود المخصص: احفظ كل شيء في Git ومرّر التغييرات عبر CI بدل الرفع المباشر عبر FTP.",
            "Turn on automatic updates for minor core releases and security-only patches, and test major versions in staging first. For custom code, commit everything to Git and ship through CI instead of uploading files over FTP."
          ),
        ],
      },
      {
        heading: L("الطبقة الخامسة — المراقبة والنسخ والاستعادة", "Layer 5 — Monitoring, backup & recovery"),
        paragraphs: [
          L(
            "الوقاية قد تفشل يومًا ما، والاستعادة هي ما يحدد حجم الخسارة. سجّل عمليات الدخول الناجحة وتغييرات الصلاحيات، ونبّه على أي ملفات جديدة داخل `uploads` أو ارتفاع مفاجئ في محاولات الدخول الفاشلة، وافحص الملفات وقاعدة البيانات دوريًا.",
            "Prevention eventually fails; recovery decides how badly. Log successful logins and permission changes, alert on new files inside `uploads` or spikes in failed logins, and scan both files and database on a regular cadence."
          ),
          L(
            "احتفظ بنسخ احتياطية آلية خارج الخادم وفق مبدأ `3-2-1`، والأهم: جرّب استعادة نسخة واحدة على بيئة نظيفة وسجّل الوقت الذي استغرقته. النسخة التي لم تُستعَد قط مجرد أمنية. أبقِ أيضًا خطة حادثة من صفحة واحدة: عزل، تدوير بيانات الدخول والمفاتيح، استعادة أو ترقيع، مراجعة السجلات، ثم توثيق الدرس.",
            "Keep automated off-site backups on the `3-2-1` principle — and, most importantly, restore one into a clean environment and time it. A backup you have never restored is just a hope. Keep a one-page incident runbook too: isolate, rotate credentials and salts, restore or patch, review logs, and document the lesson."
          ),
        ],
      },
    ],
    checklistTitle: L("قائمة تحقق سريعة", "Quick architecture checklist"),
    checklist: [
      L("مصادقة ثنائية لكل حسابات الإدارة وأقل صلاحيات ممكنة", "2FA on every admin account and least-privilege roles"),
      L("`nonce` وفحص صلاحيات قبل كل عملية كتابة", "`nonce` and capability checks on every write"),
      L("`$wpdb->prepare()` في كل استعلام SQL", "`$wpdb->prepare()` on every SQL query"),
      L("تعطيل محرر الملفات ومنع تنفيذ PHP داخل `uploads`", "File editor disabled and PHP execution blocked in `uploads`"),
      L("جدار حماية على الحافة + تحديد معدل الطلبات + ترويسات أمان", "Edge WAF, rate limiting, and security headers"),
      L("مكدس إضافات قصير ومراجَع مع تحديثات تلقائية للرقع", "Short, reviewed plugin stack with automatic patch updates"),
      L("نسخ احتياطية خارجية + اختبار استعادة موثّق", "Off-site backups plus a documented restore test"),
      L("خطة استجابة للحوادث محفوظة ومتاحة للفريق", "An incident response runbook on file for the team"),
    ],
    related: ["wp-elementor-architect"],
  },
  {
    slug: "wp-elementor-architect",
    category: L("الهندسة والأداء", "Architecture & Performance"),
    title: L(
      "مهندس Elementor: بناء مواقع سريعة وقابلة للصيانة على Elementor Pro",
      "Elementor Architect: Building Maintainable, Fast Sites on Elementor Pro"
    ),
    excerpt: L(
      "قد يكون Elementor أداة بناء سريعة وسهلة الصيانة، أو كومة من الأقسام المتداخلة. الفرق كله في المعمارية: الرموز التصميمية، الحاويات، الويدجات المخصصة، المحتوى الديناميكي، وضوابط الأداء.",
      "Elementor can ship at scale or turn into a slow pile of nested sections. The difference is architecture: tokens, containers, custom widgets, dynamic content, and performance guardrails."
    ),
    readingTime: L("9 دقائق قراءة", "9 min read"),
    version: { en: "v1.2.0" },
    keywords: [
      "Elementor Pro",
      "WordPress Architecture",
      "ACF Pro",
      "Custom Widgets",
      "Flexbox & Grid Containers",
      "Core Web Vitals",
      "Design Tokens",
    ],
    cover: "/images/blog/wp-elementor-architect.svg",
    coverAlt: L(
      "غلاف مقال مهندس Elementor — نظام حاويات ورموز تصميمية",
      "Cover graphic for the Elementor Architect article — a container and design-token system"
    ),
    intro: L(
      "Elementor ليس مجرد أداة سحب وإفلات؛ عند استخدامه بمعمارية صحيحة يتحول إلى نظام تصميم كامل يمكن لفريق غير تقني إدارته بأمان. وعند استخدامه بلا معمارية يتحول إلى صفحات مثقلة بأنماط متعارضة وتعديلات لا يعرف أحد مصدرها. هذه النسخة (v1.2.0) تلخص طريقة العمل التي أبقي بها مشاريع Elementor سريعة ومنظمة وقابلة للتسليم.",
      "Elementor is not just drag-and-drop. Used with the right architecture it becomes a complete design system that a non-technical team can safely manage; used without one it becomes heavy pages, conflicting styles, and tweaks nobody can trace. This version (v1.2.0) distils the way I keep Elementor Pro builds fast, organised, and ready to hand over."
    ),
    sections: [
      {
        heading: L("اعتبر Elementor نظام تصميم، لا لوحة رسم", "Treat Elementor as a design system, not a canvas"),
        paragraphs: [
          L(
            "قبل بناء أول صفحة، ثبّت النظام في إعدادات الموقع (Site Settings): ألوان عامة بأسماء دلالية مثل `ink` و`muted` و`accent` و`surface`، وخطوط عامة بمقاسات هرمية واضحة، ومسافات موحدة. عندما يشير كل عنوان وزر وقسم إلى رمز عام، يتحول تغيير الهوية إلى دقائق بدل أيام من البحث والاستبدال.",
            "Before building the first page, lock the system in Site Settings: global colours with semantic names such as `ink`, `muted`, `accent`, and `surface`; global fonts on a clear type ramp; and consistent spacing. When every heading, button, and section references a global token, a rebrand becomes minutes instead of days of find-and-replace."
          ),
          L(
            "امنع الألوان المكتوبة يدويًا داخل الويدجات. إن احتجت لونًا استثنائيًا مرة واحدة، أعطه اسمًا ووثّق سببه حتى لا يتحول لاحقًا إلى لغز تصميمي.",
            "Ban hard-coded hex values inside widgets. If a one-off colour is genuinely needed, name it and document why, so it does not turn into a design mystery later."
          ),
        ],
      },
      {
        heading: L("الحاويات أولًا — Containers في كل مكان", "Containers all the way down"),
        paragraphs: [
          L(
            "يعتمد Elementor الحديث على حاويات Flexbox وGrid. استخدم حاوية واحدة عليا لكل صفحة بعرض أقصى ثابت، ولا تُداخل الحاويات إلا عندما يتطلب التخطيط ذلك فعلًا، واجعل أقصى عمق ثلاثة مستويات. Grid للشبكات والمعارض، وFlexbox للصفوف والمكدسات.",
            "Modern Elementor runs on Flexbox and Grid containers. Use one top-level container per page with a consistent max-width, nest only when the layout genuinely requires it, and cap depth at three levels. Grid for card grids and galleries; Flexbox for rows and stacks."
          ),
          L(
            "أعطِ كل حاوية وسم HTML دلاليًا صحيحًا (`header`، `main`، `section`، `article`، `footer`) مع الدور المناسب، حتى تسير الوصولية ومحركات البحث مع الهيكلة بدل أن تحارباها. الحاوية الأنيقة تقرأها شجرة العناصر كما يقرأها المتصفح.",
            "Give every container the correct semantic HTML tag — `header`, `main`, `section`, `article`, `footer` — with the right landmark role, so accessibility and SEO follow the structure instead of fighting it. A tidy container reads the same in the Navigator tree as it does in the browser."
          ),
        ],
      },
      {
        heading: L("الويدجات المخصصة — طوّر ولا تتحايل على الأدوات", "Custom widgets: extend, do not hack"),
        paragraphs: [
          L(
            "عندما يحتاج التصميم إلى شيء لا يوفره Elementor جاهزًا، اكتب ويدجت مخصصة بدل تكديس الشورت كودات والتضمينات. ورّث الصنف من `Widget_Base`، وافصل عناصر التحكم بين المحتوى والتنسيق، وهرّب المخرجات بأمان، واحمّل ملفات CSS وJS الخاصة بالويدجت فقط عند ظهورها عبر `get_style_depends()` و`get_script_depends()`.",
            "When a design needs something Elementor does not ship, write a custom widget instead of stacking shortcodes and embeds. Extend `Widget_Base`, define content and style controls separately, escape the output, and enqueue the widget's CSS and JS only when it renders through `get_style_depends()` and `get_script_depends()`."
          ),
          L(
            "أبقِ كود PHP للويدجت صغيرًا وترميزه دلاليًا، وضع الحسابات الثقيلة في دالة عرض قابلة لإعادة الاستخدام داخل حلقات العرض وطلبات AJAX. في مشروع Elysium Villas ساعدت 26 ويدجت Elementor مخصصة متصلة بحقول ACF على إبقاء كل وحدات العقارات قابلة للتعديل من اللوحة دون لمس الكود.",
            "Keep the widget's PHP small and its markup semantic, and put calculation-heavy markup in a reusable render method so loop items and AJAX calls can share it. On Elysium Villas, 26 custom Elementor widgets wired to ACF fields kept every property module editable from the panel without touching code."
          ),
        ],
      },
      {
        heading: L("المحتوى الديناميكي مع ACF وTheme Builder", "Dynamic content with ACF and the Theme Builder"),
        paragraphs: [
          L(
            "أبقِ المحتوى في ووردبريس لا في القوالب. سجّل أنواع المحتوى المخصصة مع مجموعات حقول ACF واعرض المفاتيح بوضوح، وابنِ قوالب الصفحة الفردية والأرشيف مرة واحدة في Theme Builder ودع الحقول تملؤها. المواصفات الحية لمنتجات Kronos Labs مثلًا تُقرأ من ACF وقت العرض بدل تكرارها يدويًا في كل صفحة.",
            "Keep content in WordPress, not inside templates. Register Custom Post Types with ACF field groups and expose clean keys; build single and archive templates once in the Theme Builder and let fields fill them. Live specs on Kronos Labs products, for example, are read from ACF at render time instead of being duplicated by hand on every page."
          ),
          L(
            "استخدم شبكات العرض مع الوسوم الديناميكية، وصمّم حالة الفراغ بعناية: الحقل الفارغ يجب أن يختفي بهدوء لا أن يترك عنوانًا مبتورًا أو مسافة ميتة.",
            "Use loop grids with dynamic tags, and design the empty state deliberately: an empty field should disappear quietly rather than leave a broken label or dead space."
          ),
        ],
      },
      {
        heading: L("ضوابط الأداء — السرعة ليست صدفة", "Performance guardrails — speed is not an accident"),
        paragraphs: [
          L(
            "سهولة Elementor قد تتحول إلى تضخم سريع. طبّق قائمة قصيرة: فعّل تحسين تحميل الأصول وأوقف الخطوط والأيقونات الافتراضية غير المستخدمة، وجرّب تحسين بنية DOM بعد المراجعة البصرية، وحمّل الصور والفيديو تحت الطية بشكل مؤجل بصيغ `WebP`/`AVIF` وأبعاد صريحة، وأبعد الفيديو الخلفي والسلايدرز الثقيلة عن المسار الحرج.",
            "Elementor's convenience can bloat a page quickly. Enforce a short list: enable improved asset loading and drop unused default fonts and icons; trial the optimized DOM experiment after visual QA; lazy-load below-the-fold images and media in `WebP`/`AVIF` at explicit dimensions; and keep background video and heavy sliders off the critical path."
          ),
          L(
            "راقب الإضافات التي تضيف كل واحدة منها CSS وJS خاصًا بها، وقِس النتيجة قبل وبعد عبر Lighthouse أو PageSpeed Insights مع اعتبار 95+ هدفًا. مشاريع مبنية بهذه الطريقة سجّلت 99% وتحميل 0.7 ثانية في Elysium Villas، و99/100 وتحميل 0.8 ثانية في Velvet Aurelia.",
            "Watch plugins that each add their own CSS and JS, and measure before and after with Lighthouse or PageSpeed Insights, treating 95+ as the target. Projects built this way have recorded 99% with 0.7s load on Elysium Villas and 99/100 with 0.8s load on Velvet Aurelia."
          ),
        ],
      },
      {
        heading: L("الإصدارات والتسليم (v1.2.0)", "Versioning & hand-off (v1.2.0)"),
        paragraphs: [
          L(
            "موقع Elementor Pro المرخّص منتج يحتاج إصدارات. احفظ القالب الابن والويدجات المخصصة في مستودع GitHub، ومرّر التغييرات عبر CI، وطابق قوالب الإنتاج في بيئة تجربة. وثّق الألوان والخطوط العامة وأسماء الويدجات وخريطة القوالب، وسجّل فيديو شرح قصيرًا للإدارة يمكّن العميل من التعديل بأمان.",
            "A licensed Elementor Pro site is a product; version it. Keep the child theme and custom widgets in a GitHub repository, ship changes through CI, and mirror production templates in staging. Document global colours, fonts, widget names, and which template controls which page, and record a short admin explainer video so the client can edit safely."
          ),
          L(
            "مع كل مراجعة — وهذه النسخة `v1.2.0` واحدة منها — دقّق مكتبة الويدجات بحثًا عن غير المستخدم، وأعد اختبار Core Web Vitals على الهاتف، وتأكد أن حالات الوصولية (التركيز، التباين، التسميات) ما زالت تمر.",
            "On every revision — this `v1.2.0` included — audit the widget library for anything unused, re-test Core Web Vitals on mobile, and confirm accessibility states (focus, contrast, labels) still pass."
          ),
        ],
      },
    ],
    checklistTitle: L("قائمة تحقق معمارية Elementor", "Elementor architecture checklist"),
    checklist: [
      L("رموز عامة فقط: بلا ألوان أو خطوط مكتوبة يدويًا", "Global tokens only — no hard-coded colours or fonts"),
      L("حاويات بحد أقصى 3 مستويات مع وسوم دلالية", "Containers capped at three levels with semantic tags"),
      L("ويدجت مخصصة لكل عنصر يتكرر أكثر من مرة", "A custom widget for anything reused more than once"),
      L("حقول ACF ديناميكية مع حالات فراغ أنيقة", "Dynamic ACF fields with graceful empty states"),
      L("تحميل الأصول فقط في الصفحات التي تستخدم الويدجت", "Assets loaded only where the widget renders"),
      L("صيغ `WebP`/`AVIF` وأبعاد صريحة وتحميل مؤجل تحت الطية", "`WebP`/`AVIF`, explicit dimensions, and below-the-fold lazy loading"),
      L("Git وبيئة تجربة لتغييرات القالب والويدجات", "Git and staging for theme and widget changes"),
      L("فيديو شرح للإدارة وخريطة قوالب موثقة", "Admin explainer video and a documented template map"),
    ],
    related: ["wp-security-architect"],
  },
];

export function getPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
