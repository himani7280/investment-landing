import data from "./data.json";

const sections = data.Investment.sections;
const hero = sections.Hero.variants;

export const investmentFonts = data.Investment.fonts;
export const investmentTemplate = data.Investment.templateComponents;

export const investmentContent = {
  heroes: {
    about: hero.InvestmentAboutHero1,
    contact: hero.InvestmentContactHero1,
    blog: hero.InvestmentBlogHero1,
    service: hero.InvestmentServicesHero1,
    investment: hero.InvestmentProcessHero1,
    BlogDetail: { ...hero.InvestmentBlogDetailHero1, parent: { label: "Blog", href: "/blog" } },
    serviceDetail: { ...hero.InvestmentServiceDetailHero1, parent: { label: "Service", href: "/service" } },
    missionVision: hero.InvestmentMissionVisionHero1,
    whyChooseUs: hero.InvestmentWhyChooseUsHero1,
    ourTeam: hero.InvestmentOurTeamHero1,
    teamDetails: hero.InvestmentTeamDetailsHero1,
    ourPartners: hero.InvestmentPartnersHero1,
    testimonials: hero.InvestmentTestimonialsHero1,
    faqs: hero.InvestmentFaqHero1,
    awards: hero.InvestmentAwardsHero1,
    privacyPolicy: hero.InvestmentPrivacyHero1,
    bookConsultation: hero.InvestmentConsultationHero1,
    sitemap: hero.InvestmentSitemapHero1,
    disclaimer: hero.InvestmentDisclaimerHero1,
    termsConditions: hero.InvestmentTermsHero1,
    thankyou: hero.InvestmentThankYouHero1,
  },
  homeHero: sections.HomeHero.variants.InvestmentHomeHero1,
  about: sections.About.variants.InvestmentAbout1,
  services: sections.Services.variants.InvestmentServices1,
  whyChooseUs: sections.WhyChooseUs.variants.InvestmentWhyChooseUs1,
  howItWorks: sections.HowItWorks.variants.InvestmentHowItWorks1,
  partners: sections.Partners.variants.InvestmentPartners1,
  testimonials: sections.Testimonials.variants.InvestmentTestimonials1,
  blog: sections.Blog.variants.InvestmentBlog1,
  faq: sections.Faq.variants.InvestmentFaq1,
  privacyPolicy: sections.PrivacyPolicy.variants.InvestmentPrivacyPolicy1,
  siteChrome: sections.SiteChromeContent.variants.InvestmentSiteChrome1,
  contactForm: sections.ContactFormContent.variants.InvestmentContactForm1,
  contactLocation: sections.ContactLocation.variants.InvestmentLocation1,
  thankYouPage: sections.ThankYouContent.variants.InvestmentThankYou1,
};

// Single-page landing: maps the old multi-page routes to on-page section anchors.
const routeToAnchor: Record<string, string> = {
  "/": "#home",
  "/aboutus": "#about-us",
  "/MissionVision": "#about-us",
  "/ourTeam": "#about-us",
  "/whyChooseUs": "#why-choose-us",
  "/awards": "#why-choose-us",
  "/ourPartners": "#our-partners",
  "/investment": "#how-it-works",
  "/service": "#our-services",
  "/blog": "#blog",
  "/blog/BlogDetail": "#blog",
  "/contact": "#contact-us",
  "/consultation": "#contact-us",
  "/bookConsultation": "#contact-us",
  "/faqs": "#faq",
  "/testimonials": "#testimonials",
};

export const toAnchor = (href: string | undefined): string => {
  if (!href) return "#home";
  if (routeToAnchor[href]) return routeToAnchor[href];
  if (href.startsWith("/service/") || href.startsWith("/blog/")) {
    return href.startsWith("/service/") ? "#our-services" : "#blog";
  }
  return href;
};

// Hrefs that stay real pages (legal) must be reached from sub-pages too.
export const isAnchor = (href: string) => href.startsWith("#");
export const anchorHref = (href: string | undefined) => {
  const target = toAnchor(href);
  return isAnchor(target) ? `/${target}` : target;
};

export const sectionIds = [
  "home", "about-us", "our-services", "why-choose-us", "how-it-works",
  "our-partners", "testimonials", "blog", "faq", "contact-us",
] as const;
