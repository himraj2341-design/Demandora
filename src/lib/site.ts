export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "services", label: "Our Services" },
  { id: "industries", label: "Industries" },
  { id: "media-buying", label: "Media Buying" },
  { id: "lead-generation", label: "Lead Generation" },
  { id: "partnerships", label: "Partnerships" },
  { id: "contact", label: "Contact Us" },
];

export const CONTACT = {
  partnerships: "partners@demandora.com",
  general: "hello@demandora.com",
  phone: "+1 (212) 555-0148",
  location: "New York, NY · United States",
  hours: "Mon–Fri, 9:00 a.m.–6:00 p.m. ET",
} as const;

export const COPYRIGHT_YEAR = 2026;
