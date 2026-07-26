"use client";

import { usePathname } from "next/navigation";
import { NavLink } from "@/types";
import { Nav } from "./Nav";
import { useNavVisibility } from "@/lib/context/NavVisibilityContext";

interface NavMountProps {
  links: NavLink[];
}

export function NavMount({ links }: NavMountProps) {
  const pathname = usePathname();
  const { visible: introVisible } = useNavVisibility();
  const isHome = pathname === "/";

  return <Nav links={links} visible={isHome ? introVisible : true} />;
}
