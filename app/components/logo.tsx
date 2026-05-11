type LogoProps = {
  size?: "sm" | "md" | "lg";
};

const sizeClasses = {
  sm: "h-8",
  md: "h-10",
  lg: "h-12",
};

export const Logo = ({ size = "md" }: LogoProps) => {
  return (
    <img
      src="/images/clinic-brand-logo-clean.png"
      alt="Clínica Veterinária Dr. Vieira Lopes"
      className={`${sizeClasses[size]} w-auto object-contain`}
    />
  );
};
