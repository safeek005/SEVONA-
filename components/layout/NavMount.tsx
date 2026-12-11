"use client";

import { NavLink } from "@/types";
import { Nav } from "./Nav";

interface NavMountProps {
  links: NavLink[];
}

export function NavMount({ links }: NavMountProps) {
  return <Nav links={links} visible />;
}
