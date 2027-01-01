import {
  Images,
  LayoutDashboard,
  Package,
  Smartphone,
  Users,
  type LucideIcon,
} from "lucide-react";

export type MenuSubItem = {
  title: string;
  href: string;
  icon?: LucideIcon;
  allowedRoleSlugs?: string[];
};

export type MenuLinkItem = {
  type: "link";
  title: string;
  href: string;
  icon: LucideIcon;
  allowedRoleSlugs?: string[];
};

export type MenuGroupItem = {
  type: "group";
  title: string;
  icon: LucideIcon;
  children: MenuSubItem[];
  /** Keeps the group active and expanded for this path and any nested route. */
  activePrefix?: string;
  /** Brand treatment for the open group label. Omitted groups keep the default tone. */
  activeTone?: "brand";
  /** Opens the group when the sidebar first renders. */
  defaultOpen?: boolean;
  allowedRoleSlugs?: string[];
};

export type MenuItem = MenuLinkItem | MenuGroupItem;

export const menuItems: MenuItem[] = [
  {
    type: "link",
    title: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    type: "group",
    title: "Catalog",
    icon: Package,
    activePrefix: "/catalog",
    activeTone: "brand",
    defaultOpen: true,
    children: [
      {
        title: "Products",
        href: "/catalog/products",
      },
      {
        title: "Categories",
        href: "/catalog/categories",
      },
      {
        title: "Brands",
        href: "/catalog/brands",
      },
      {
        title: "Units",
        href: "/catalog/units",
      },
      {
        title: "Option Groups",
        href: "/catalog/option-groups",
      },
      {
        title: "Product Filters",
        href: "/catalog/product-filters",
      },
    ],
  },
  {
    type: "link",
    title: "Banners",
    href: "/banners",
    icon: Images,
  },
  {
    type: "link",
    title: "App Version Management",
    href: "/app-versions",
    icon: Smartphone,
    allowedRoleSlugs: ["super-admin"],
  },
  {
    type: "link",
    title: "Users",
    href: "/users",
    icon: Users,
  }
];

export const isHrefActive = (href: string, pathname: string) => {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
};

export const isMenuItemAllowed = (
  item: { allowedRoleSlugs?: string[] },
  roleSlug?: string | null,
) => {
  if (!item.allowedRoleSlugs?.length) return true;

  return Boolean(roleSlug && item.allowedRoleSlugs.includes(roleSlug));
};

export const isMenuItemActive = (item: MenuItem, pathname: string) => {
  if (item.type === "link") {
    return isHrefActive(item.href, pathname);
  }

  if (item.activePrefix && isHrefActive(item.activePrefix, pathname)) {
    return true;
  }

  return item.children.some((child) => isHrefActive(child.href, pathname));
};
