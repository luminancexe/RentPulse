"use client";

import React, { useId } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
  badge?: string;
  icon?: React.ReactNode;
}

interface SegmentedControlProps<T extends string> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  size?: "sm" | "md";
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  className,
  size = "md",
}: SegmentedControlProps<T>) {
  const groupId = useId();
  const prefersReduced = useReducedMotion();

  return (
    <LayoutGroup id={`rp-seg-${groupId}`}>
      <div
        role="radiogroup"
        className={cn(
          "inline-flex flex-wrap sm:flex-nowrap items-center justify-center p-1 rounded-2xl sm:rounded-full bg-muted-sand/90 border border-hairline backdrop-blur-md select-none max-w-full shadow-subtle gap-1 sm:gap-0",
          size === "sm" ? "min-h-10" : "min-h-12",
          className
        )}
      >
        {options.map((opt) => {
          const isSelected = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChange(opt.value)}
              className={cn(
                "relative inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full font-sans transition-colors duration-200 cursor-pointer whitespace-nowrap min-h-[36px] sm:min-h-[40px]",
                size === "sm" ? "px-3 py-1.5 text-xs" : "px-3.5 sm:px-5 py-2 text-xs sm:text-sm",
                isSelected
                  ? "text-ink-primary font-semibold"
                  : "text-ink-secondary hover:text-ink-primary hover:bg-surface/50 font-medium"
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId="rpSegmentedActivePill"
                  aria-hidden="true"
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 460, damping: 36 }
                  }
                  className="absolute inset-0 rounded-full bg-surface shadow-sm border border-hairline"
                />
              )}
              {opt.icon && (
                <span className="relative z-10 opacity-80 shrink-0">{opt.icon}</span>
              )}
              <span className="relative z-10 whitespace-nowrap leading-none tracking-tight">
                {opt.label}
              </span>
              {opt.badge && (
                <span
                  className={cn(
                    "relative z-10 hidden sm:inline-block ml-1 px-2 py-0.5 rounded-full text-[10px] font-semibold leading-none whitespace-nowrap shrink-0 transition-colors",
                    isSelected
                      ? "bg-forest/10 text-forest"
                      : "bg-ink-primary/5 text-ink-secondary"
                  )}
                >
                  {opt.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
