import { cn } from "@/lib/utils";

interface CodeBlockProps {
  title?: string;
  language?: string;
  children: string;
  className?: string;
}

export const CodeBlock = ({
  title,
  language = "text",
  children,
  className,
}: CodeBlockProps) => {
  return (
    <div className={cn("rounded-xl overflow-hidden border border-border", className)}>
      {title && (
        <div className="px-4 py-2 bg-secondary/50 border-b border-border flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">{title}</span>
          <span className="text-xs text-muted-foreground uppercase">{language}</span>
        </div>
      )}
      <pre className="p-4 bg-card overflow-x-auto">
        <code className="text-sm text-muted-foreground font-mono whitespace-pre-wrap">
          {children}
        </code>
      </pre>
    </div>
  );
};
