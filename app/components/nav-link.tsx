import type { NavItem } from "~/data/nav";

type NavLinkProps = {
  item: NavItem;
};

export const NavLink = ({ item }: NavLinkProps) => {
  return (
    <a
      href={item.href}
      className={`text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
        item.active
          ? "text-primary underline underline-offset-4"
          : "text-text-muted hover:text-text-main"
      }`}
    >
      {item.label}
    </a>
  );
};
