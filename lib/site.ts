// Single source of truth for brand details, navigation and contact info.
// Edit here and the header, footer, metadata and legal pages all update.

export const site = {
  name: "RemitBridge",
  // Order: explicit setting, then the Vercel production domain, then the planned domain.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://remitbridge.com"),
  tagline: "Your money, on a global payment rail.",
  description:
    "A self-custody USD wallet on a global payment rail. Hold dollars, send money across borders, pay locally and spend online with virtual cards.",
  email: "support@remitbridge.com",
  /** AppsFlyer OneLink: sends iPhone users to the App Store and Android users to Google Play. */
  appDownloadUrl: "https://onelink.to/z2cnq7",
  /** Base URL shown in the developer docs. Change when your API goes live. */
  apiBaseUrl: "https://api.remitbridge.com/v1",
  phone: "+254721901999",
  phoneDisplay: "+254 721 901 999",
  /**
   * Regulatory notice shown in the footer, e.g. your licence or registration
   * details and regulator. Leave empty until you have them: the footer only
   * renders this line when it is set, so nothing unverified is ever shown.
   */
  licenseNotice: "",
} as const;

export const nav = [
  { label: "Wallet", href: "/wallets" },
  { label: "Send money", href: "/remittance" },
  { label: "Cards", href: "/cards" },
  { label: "Pricing", href: "/pricing" },
  { label: "Developers", href: "/developers" },
  { label: "Company", href: "/company" },
] as const;

export const footerLinks = {
  Product: [
    { label: "USD wallet", href: "/wallets" },
    { label: "Send money", href: "/remittance" },
    { label: "Virtual cards", href: "/cards" },
    { label: "Pricing", href: "/pricing" },
    { label: "Get the app", href: "/download" },
  ],
  Developers: [
    { label: "API documentation", href: "/developers" },
    { label: "Quickstart", href: "/developers#quickstart" },
    { label: "Webhooks", href: "/developers#webhooks" },
  ],
  Company: [
    { label: "About", href: "/company" },
    { label: "Contact", href: "/company#contact" },
  ],
  Legal: [
    { label: "Terms of service", href: "/terms-of-service" },
    { label: "Privacy policy", href: "/privacy-policy" },
  ],
} as const;
