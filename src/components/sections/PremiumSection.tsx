import type { ReactNode } from "react";

export type PremiumSectionProps = {
  children: ReactNode;
  className?: string;
  background?: "white" | "light" | "dark" | "gradient";
  padding?: "none" | "sm" | "md" | "lg" | "xl";
  container?: boolean;
};

const backgroundClasses = {
  white: "bg-white",
  light: "gradient-light",
  dark: "gradient-hero text-white",
  gradient: "bg-gradient-to-br from-slate-50 to-blue-50",
};

const paddingClasses = {
  none: "",
  sm: "py-12",
  md: "py-16",
  lg: "py-20",
  xl: "py-28",
};

export function PremiumSection({
  children,
  className = "",
  background = "white",
  padding = "lg",
  container = true,
}: PremiumSectionProps) {
  return (
    <section className={`${backgroundClasses[background]} ${paddingClasses[padding]} ${className}`}>
      {container ? <div className="section-container">{children}</div> : children}
    </section>
  );
}
