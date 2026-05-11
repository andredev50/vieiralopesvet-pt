import { Logo } from "~/components/logo";
import { NavLink } from "~/components/nav-link";
import { emergencyPhone, navItems } from "~/data/nav";

const phoneIcon = "/images/icons/clinic-interface-and-feature-icons-0-phone-handset.svg";
const downArrowIcon = "/images/icons/clinic-interface-and-feature-icons-1-down-arrow.svg";

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-bg-main border-b border-border-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <a href="#home" className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
              <Logo size="md" />
            </a>
            <nav className="hidden lg:flex items-center gap-6">
              {navItems.map((item) => (
                <NavLink key={item.label} item={item} />
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${emergencyPhone.replace(/\s/g, "")}`}
              className="hidden sm:inline-flex items-center gap-2 bg-primary rounded-button px-5 py-2 text-white hover:bg-primary-hover transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <img src={phoneIcon} alt="" role="presentation" className="w-4 h-4" />
              <div className="flex flex-col leading-none">
                <span className="text-[10px] font-medium opacity-90">24h Emergency</span>
                <span className="text-sm font-bold">{emergencyPhone}</span>
              </div>
            </a>

            <div className="hidden md:flex items-center gap-1 border border-border-light rounded px-2 py-1 text-sm text-text-muted">
              <span>EN</span>
              <img src={downArrowIcon} alt="" role="presentation" className="w-3 h-3" />
            </div>

            <button
              type="button"
              className="lg:hidden p-2 text-text-main focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              aria-label="Open navigation menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
