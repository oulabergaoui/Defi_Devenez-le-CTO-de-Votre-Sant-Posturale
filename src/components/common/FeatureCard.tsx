import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
  variant?: "default" | "gradient" | "glass";
}

export const FeatureCard = ({
  icon: Icon,
  title,
  description,
  className,
  variant = "default",
}: FeatureCardProps) => {
  return (
    <div
      className={cn(
        "group p-6 rounded-2xl transition-all duration-300 hover:scale-[1.02]",
        variant === "default" && "bg-card border border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5",
        variant === "gradient" && "bg-gradient-to-br from-card to-secondary border border-border/50 hover:border-primary/30",
        variant === "glass" && "glass-card hover:border-primary/30",
        className
      )}
    >
      <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 w-fit mb-4 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h3 className="font-display text-xl font-semibold text-foreground mb-2">
        {title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
};
