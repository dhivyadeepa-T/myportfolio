import * as React from "react";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: "sm" | "md" | "lg" | "icon";            // added "icon"
  variant?: "default" | "secondary" | "outline" | "ghost";  // added "ghost"
  className?: string;
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ size = "md", variant = "default", className = "", ...props }, ref) => {
    // Size classes
    const sizeClass =
      size === "sm"
        ? "px-3 py-1 text-sm"
        : size === "lg"
        ? "px-6 py-3 text-lg"
        : size === "icon"
        ? "p-2 text-md"       // Icon button
        : "px-4 py-2 text-md"; // Default md

    // Variant classes
    const variantClass =
      variant === "secondary"
        ? "bg-secondary text-secondary-foreground hover:bg-secondary/90"
        : variant === "outline"
        ? "border border-primary text-primary hover:bg-primary/10"
        : variant === "ghost"
        ? "bg-transparent hover:bg-primary/10 text-primary"
        : "bg-primary text-primary-foreground hover:bg-primary/90";

    return (
      <button
        ref={ref}
        className={`${sizeClass} ${variantClass} rounded-md font-semibold shadow transition-all ${className}`}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
