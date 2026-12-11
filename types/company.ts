export interface CompanyInfo {
  name: string;
  tagline: string;
  foundingContext?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  whatsappHref: string;
  responseExpectation: string;
  location?: string;
}
