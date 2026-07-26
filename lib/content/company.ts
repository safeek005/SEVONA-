import { companyInfo, contactInfo } from "@/data/company";
import { CompanyInfo, ContactInfo } from "@/types";

export async function getCompanyInfo(): Promise<CompanyInfo> {
  return companyInfo;
}

export async function getContactInfo(): Promise<ContactInfo> {
  return contactInfo;
}
