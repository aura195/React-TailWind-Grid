"use client";

import React from "react";

type Variant = "default" | "secondary" | "tertiary" | "outline" | "ghost" | "destructive";
type Size = "sm" | "md" | "lg";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

const variantClassName: Record<Variant, string> = {
  default:
    "bg-primary text-primary-foreground hover:bg-primary/90 dark:bg-primary-400 dark:hover:bg-primary-500",
  secondary:
    "bg-secondary text-secondary-foreground hover:bg-secondary/90 dark:bg-secondary-800 dark:text-secondary-100 dark:hover:bg-secondary-700",
  tertiary:
    "bg-tertiary text-tertiary-foreground hover:bg-tertiary/90 dark:bg-tertiary-400 dark:hover:bg-tertiary-500",
  outline:
    "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700",
  ghost:
    "bg-transparent text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800",
  destructive:
    "bg-red-600 text-white hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800",
};

const sizeClassName: Record<Size, string> = {
  sm: "h-8 px-2 text-xs",
  md: "h-9 px-3 text-sm",
  lg: "h-10 px-4 text-sm",
};

export default function Button({
  className = "",
  variant = "default",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        "inline-flex items-center justify-center rounded-md font-medium transition-all duration-150 ease-out focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-60 disabled:pointer-events-none shadow-sm hover:shadow",
        variantClassName[variant],
        sizeClassName[size],
        className,
      ].join(" ")}
      {...props}
    />
  );
}


