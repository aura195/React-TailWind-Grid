"use client";

import React from "react";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  hasError?: boolean;
};

export default function Input({ className = "", hasError = false, ...props }: InputProps) {
  return (
    <input
      className={[
        "w-full rounded-md border bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500",
        hasError ? "border-red-500" : "border-gray-300 dark:border-gray-600",
        className,
      ].join(" ")}
      {...props}
    />
  );
}


