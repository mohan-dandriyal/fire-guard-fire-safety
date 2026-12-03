import { Flame } from "lucide-react";
import type { ReactNode } from "react";

type SectionHeaderProps = {
  id: string;
  subtitle: string;
  title: ReactNode;
  accent: string;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "red" | "orange";
};

export default function SectionHeader({
  id,
  subtitle,
  title,
  accent,
  description,
  align = "left",
  tone = "red",
}: SectionHeaderProps) {
  const centered = align === "center";
  const accentColor = tone === "orange" ? "text-orange-500" : "text-red-600";

  return (
    <header className={centered ? "text-center" : undefined}>
      <div className={`mb-4 flex items-center gap-3 ${accentColor} ${centered ? "justify-center" : ""}`}>
        <span aria-hidden="true" className="h-px w-8 bg-current" />
        <Flame aria-hidden="true" size={20} />
        <p className="text-xs font-semibold uppercase tracking-[0.2em]">{subtitle}</p>
      </div>
      <h2 id={id} className="text-2xl font-bold leading-tight tracking-tight md:text-5xl">
        {title} <span className={accentColor}>{accent}</span>
      </h2>
      {description && (
        <div className={`mt-4 max-w-[650px] space-y-3 text-sm leading-7 opacity-75 md:text-base ${centered ? "mx-auto" : ""}`}>
          {description}
        </div>
      )}
    </header>
  );
}
