import { publishedPosts } from "./posts";

export interface NavItem {
  code: string;
  label: string;
  href: string;
  route?: boolean;
  show?: boolean;
}

export const navItems: NavItem[] = [
  { code: "02", label: "Systems", href: "/#work" },
  { code: "03", label: "Archive", href: "/#archive" },
  { code: "04", label: "Dossier", href: "/#experience" },
  { code: "05", label: "Arsenal", href: "/#skills" },
  { code: "06", label: "Contact", href: "/#contact" },
  { code: "3D", label: "Lab", href: "/lab", route: true },
  { code: "LOG", label: "Writing", href: "/blog", route: true, show: publishedPosts().length > 0 },
];

export const visibleNavItems = (): NavItem[] => navItems.filter((i) => i.show !== false);
