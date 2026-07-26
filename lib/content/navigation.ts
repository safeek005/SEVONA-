import { navigation } from "@/data/navigation";
import { NavLink } from "@/types";

export async function getNavigation(): Promise<NavLink[]> {
  return [...navigation.links].filter((l) => l.published).sort((a, b) => a.order - b.order);
}
