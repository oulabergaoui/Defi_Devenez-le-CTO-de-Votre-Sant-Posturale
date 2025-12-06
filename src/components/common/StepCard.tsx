import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StepCardProps {
  number: number;
  title: string;
  description: string;
  children?: ReactNode;
  className?: string;
}

export const StepCard = ({
  number,
  title,
  description,
  children,
  className,
}: StepCardProps) => {
  return (
    <div className={cn("relative", className)}>
      <div className="flex gap-4">
        {/* Step Number */}
        <div className="flex-shrink-0">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="text-sm font-bold text-primary-foreground">{number}</span>
          </div>
          {/* Connector line */}
          <div className="w-0.5 h-full bg-gradient-to-b from-primary/50 to-transparent mx-auto mt-2" />
        </div>
        
        {/* Content */}
        <div className="pb-8 flex-1">
          <h3 className="font-display text-xl font-semibold text-foreground mb-2">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
            {description}
          </p>
          {children}
        </div>
      </div>
    </div>
  );
};
