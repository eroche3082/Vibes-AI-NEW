import React from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  icon: LucideIcon;
  size?: "sm" | "md" | "lg" | "xl";
}

export const Icon = React.forwardRef<HTMLSpanElement, IconProps>(
  ({ icon: Icon, size = "md", className, ...props }, ref) => {
    const sizeClasses = {
      sm: "h-4 w-4",
      md: "h-5 w-5",
      lg: "h-6 w-6",
      xl: "h-8 w-8",
    };

    return (
      <span
        ref={ref}
        className={cn("inline-flex items-center justify-center", className)}
        {...props}
      >
        <Icon className={sizeClasses[size]} />
      </span>
    );
  }
);