import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  inverse?: boolean;
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  inverse = false,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-10", align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl", className)}>
      <span className={cn("mb-3 block text-xs font-semibold uppercase tracking-widest", inverse ? "text-cyan-200" : "text-blue-600")}>
        {eyebrow}
      </span>
      <h2 className={cn("text-2xl font-semibold leading-tight tracking-tight md:text-3xl", inverse ? "text-white" : "text-[#0F172A]")}>
        {title}
      </h2>
      {description ? (
        <p className={cn("mt-4 text-sm leading-7 md:text-base", inverse ? "text-slate-300" : "text-slate-500")}>{description}</p>
      ) : null}
    </div>
  );
}
