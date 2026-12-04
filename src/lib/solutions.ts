export type SolutionItem = {
  name: string;
  brief: string;
  href?: string;
  comingSoon?: boolean;
};

export type SolutionCategory = {
  title: string;
  items: SolutionItem[];
};

export function linkedProducts(): SolutionItem[] {
  return solutions.flatMap((category) =>
    category.items.filter((item) => item.href),
  );
}

export const solutions: SolutionCategory[] = [
  {
    title: "Customer onboarding",
    items: [
      {
        name: "Retail Digital Onboarding",
        brief:
          "Digital retail account opening with custom journeys and eKYC or VKYC.",
      },
      {
        name: "Corporate Digital Onboarding",
        brief:
          "Digital corporate onboarding with KYC, UBO and sanctions checks.",
      },
    ],
  },
  {
    title: "Mobile & digital channels",
    items: [
      {
        name: "Retail Mobile & Internet Banking",
        brief:
          "Retail mobile and web banking for accounts, payments, loans, deposits and cards.",
      },
      {
        name: "Corporate Mobile & Internet Banking",
        brief:
          "Corporate mobile and web banking for accounts, payments, collections and trade.",
      },
    ],
  },
  {
    title: "Payments & collections",
    items: [
      {
        name: "Merchant Payment Solution",
        brief:
          "Institution-branded app and portal for merchant onboarding, store QR and reports.",
        href: "/products/merchant-platform",
      },
      {
        name: "Khanak",
        brief:
          "Voice-first billing for everyday merchants. Speak an order, review the items and prepare a bill.",
        href: "/products/khanak",
        comingSoon: true,
      },
    ],
  },
  {
    title: "Operations & platforms",
    items: [
      {
        name: "Retail Back Office",
        brief:
          "Central portal for retail operations, KYC and a 360° customer view.",
      },
      {
        name: "DigiOne",
        brief: "Unified platform for onboarding, daily banking and operations.",
      },
    ],
  },
  {
    title: "Security",
    items: [
      {
        name: "MFA Authentication",
        brief: "Device-bound TOTP authentication for secure banking access.",
      },
    ],
  },
  {
    title: "Customer engagement",
    items: [
      {
        name: "Notifyr",
        brief:
          "Campaign, banner and notification management for customer engagement.",
      },
    ],
  },
];
