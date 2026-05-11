import type { ReactNode } from "react";

type ButtonProps = {
  variant: "primary" | "secondary" | "outline";
  icon?: string;
  children: ReactNode;
  href?: string;
  className?: string;
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-button px-6 py-3 font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

const variantClasses = {
  primary: "bg-primary text-white hover:bg-primary-hover",
  secondary: "bg-white text-text-main border border-border-light hover:border-primary",
  outline: "bg-transparent border border-border-light text-text-main hover:border-primary",
};

export const Button = ({ variant, icon, children, href, className = "" }: ButtonProps) => {
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;
  const content = (
    <>
      {icon && (
        <img src={icon} alt="" role="presentation" className="w-5 h-5" />
      )}
      {children}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return <button type="button" className={classes}>{content}</button>;
};
