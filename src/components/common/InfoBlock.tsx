import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { LucideIcon, Info, AlertTriangle, CheckCircle, Lightbulb } from "lucide-react";

interface InfoBlockProps {
  type?: "info" | "warning" | "success" | "tip";
  title?: string;
  children: ReactNode;
  className?: string;
}

const typeConfig = {
  info: {
    icon: Info,
    bgClass: "bg-accent/10 border-accent/30",
    iconClass: "text-accent",
    titleClass: "text-accent",
  },
  warning: {
    icon: AlertTriangle,
    bgClass: "bg-yellow-500/10 border-yellow-500/30",
    iconClass: "text-yellow-500",
    titleClass: "text-yellow-500",
  },
  success: {
    icon: CheckCircle,
    bgClass: "bg-emerald-500/10 border-emerald-500/30",
    iconClass: "text-emerald-500",
    titleClass: "text-emerald-500",
  },
  tip: {
    icon: Lightbulb,
    bgClass: "bg-primary/10 border-primary/30",
    iconClass: "text-primary",
    titleClass: "text-primary",
  },
};

export const InfoBlock = ({
  type = "info",
  title,
  children,
  className,
}: InfoBlockProps) => {
  const config = typeConfig[type];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "p-4 rounded-xl border",
        config.bgClass,
        className
      )}
    >
      <div className="flex gap-3">
        <Icon className={cn("w-5 h-5 mt-0.5 flex-shrink-0", config.iconClass)} />
        <div>
          {title && (
            <h4 className={cn("font-semibold mb-1", config.titleClass)}>
              {title}
            </h4>
          )}
          <div className="text-sm text-muted-foreground leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
