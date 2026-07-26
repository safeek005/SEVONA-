import { NavigationConfig } from "@/types";

/**
 * The entire nav bar, in one place. Note this is config, not prose —
 * that's the distinction between /data and /content in this
 * architecture: content/*.ts is what an editor writes, data/*.ts is
 * what an editor configures.
 */
export const navigation: NavigationConfig = {
  links: [
    { label: "Work", href: "/projects", order: 1, published: true },
    { label: "Services", href: "/services", order: 2, published: true },
    { label: "Process", href: "/process", order: 3, published: true },
    { label: "About", href: "/about", order: 4, published: true },
    { label: "Contact", href: "/contact", order: 5, published: true },
  ],
};
