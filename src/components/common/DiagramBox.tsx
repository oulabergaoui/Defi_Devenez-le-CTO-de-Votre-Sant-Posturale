import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface DiagramBoxProps {
  icon?: LucideIcon;
  label: string;
  sublabel?: string;
  variant?: "primary" | "secondary" | "accent" | "muted";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const variantStyles = {
  primary: "bg-primary/20 border-primary/50 text-primary",
  secondary: "bg-secondary border-border text-foreground",
  accent: "bg-accent/20 border-accent/50 text-accent",
  muted: "bg-muted border-border text-muted-foreground",
};

const sizeStyles = {
  sm: "px-3 py-2 text-xs",
  md: "px-4 py-3 text-sm",
  lg: "px-6 py-4 text-base",
};

export const DiagramBox = ({
  icon: Icon,
  label,
  sublabel,
  variant = "secondary",
  size = "md",
  className,
}: DiagramBoxProps) => {
  return (
    <div
      className={cn(
        "rounded-lg border text-center font-medium",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {Icon && (
        <Icon className="w-5 h-5 mx-auto mb-1" />
      )}
      <div>{label}</div>
      {sublabel && (
        <div className="text-xs opacity-70 mt-0.5">{sublabel}</div>
      )}
    </div>
  );
};

interface DiagramArrowProps {
  direction?: "right" | "down" | "left" | "up";
  label?: string;
  className?: string;
}

export const DiagramArrow = ({
  direction = "right",
  label,
  className,
}: DiagramArrowProps) => {
  const arrows = {
    right: "→",
    down: "↓",
    left: "←",
    up: "↑",
  };

  const isVertical = direction === "down" || direction === "up";

  return (
    <div
      className={cn(
        "flex items-center justify-center text-muted-foreground",
        isVertical ? "flex-col py-2" : "px-2",
        className
      )}
    >
      <span className="text-2xl text-primary/60">{arrows[direction]}</span>
      {label && (
        <span className="text-xs text-muted-foreground mt-1">{label}</span>
      )}
    </div>
  );
};
