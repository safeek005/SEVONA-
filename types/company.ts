export interface CompanyInfo {
  name: string;
  tagline: string;
  foundingContext?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  responseExpectation: string;
  /** Deliberately optional and deliberately not a street address —
   *  see the Partnership design doc's decision not to invent a
   *  specific studio location the rest of the site never established. */
  location?: string;
}
