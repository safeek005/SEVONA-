import { Orderable, Publishable } from "./common";

export interface NavLink extends Orderable, Publishable {
  label: string;
  href: string;
}

export interface NavigationConfig {
  links: NavLink[];
}
