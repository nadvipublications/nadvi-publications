export const SITE_CONFIG = {
  companyName: "Nadvi Publication",
  arabicCompanyName: "مکتبہ ندوی",
  projectName: "Jamal ul Quran",
  arabicProjectTitle: "جمال القرآن",
  legalEntity: "Nadvi Publication",
  translatorName: "Jamal Abdul Nasir Baluch",
  domain: "https://www.nadvipublications.online",
  supportEmail: "support@nadvipublications.online",
  whatsappDisplay: "+92 343 2922442",
  whatsappUrl: "https://wa.me/923432922442",
  postalAddress:
    "Mehrab Khan Essa Khan Road, Nawa Lane, Street No. 22, Lyari, Karachi, Pakistan",
  googlePlayUrl:
    "https://play.google.com/store/apps/details?id=com.nadvipublications.alquran",
  appStoreUrl: "https://apps.apple.com/app/id6845934112",
  checkoutUrl: process.env.NEXT_PUBLIC_CHECKOUT_URL || "",
  customerPortalUrl: "https://www.creem.io/portal/login",
  digitalEdition: {
    name: "Jamal ul Quran Early Access Edition",
    priceUsd: 50,
    billingLabel: "Billed monthly · Cancel anytime",
  },
  legalLastUpdated: "December 15, 2026",
} as const;
