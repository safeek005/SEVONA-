import { NavigationConfig } from "@/types";

export const navigation: NavigationConfig = {
  links: [
    { label: "Work", href: "/projects", order: 1, published: true },
    { label: "Services", href: "/services", order: 2, published: true },
    { label: "Process", href: "/process", order: 3, published: true },
    { label: "About", href: "/about", order: 4, published: true },
    { label: "Contact", href: "/contact", order: 5, published: true },
  ],
};
