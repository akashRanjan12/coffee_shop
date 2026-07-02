"use client";

import { cn } from "@/lib/utils";
import { forwardRef, type InputHTMLAttributes, type ReactNode, useState } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, icon, id, ...props }, ref) => {
    const [focused, setFocused] = useState(false);
    const inputId = id || label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="relative">
        <div className="relative">
          {icon && (
            <span className="absolute left-4 top-1/2 z-10 -translate-y-1/2 text-golden-brown">
              {icon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              "peer w-full rounded-card border-2 border-golden-brown/30 bg-white/50 px-4 py-4 text-espresso transition-all duration-300 placeholder-transparent focus:border-latte focus:bg-white focus:outline-none dark:border-cream/20 dark:bg-dark-surface/50 dark:text-cream dark:focus:border-latte dark:focus:bg-dark-surface",
              icon && "pl-12",
              error && "border-red-400",
              className
            )}
            placeholder={label}
            onFocus={() => setFocused(true)}
            onBlur={(e) => setFocused(e.target.value.length > 0)}
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-error` : undefined}
            {...props}
          />
          <label
            htmlFor={inputId}
            className={cn(
              "pointer-events-none absolute left-4 top-4 text-golden-brown transition-all duration-300 peer-focus:-top-2.5 peer-focus:left-3 peer-focus:bg-cream peer-focus:px-1 peer-focus:text-xs peer-focus:text-latte peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:bg-cream peer-[:not(:placeholder-shown)]:px-1 peer-[:not(:placeholder-shown)]:text-xs dark:peer-focus:bg-dark-espresso dark:peer-[:not(:placeholder-shown)]:bg-dark-espresso",
              icon && "left-12 peer-focus:left-11 peer-[:not(:placeholder-shown)]:left-11",
              (focused || props.value) && "-top-2.5 left-3 bg-cream px-1 text-xs dark:bg-dark-espresso"
            )}
          >
            {label}
          </label>
        </div>
        {error && (
          <p id={`${inputId}-error`} className="mt-1 text-sm text-red-500" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };
