"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export function AccordionItem({
  title,
  children,
  defaultOpen = false,
}: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-[var(--color-border)]">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full py-6 text-left group"
      >
        <span className="text-h4 group-hover:text-[var(--color-terracotta)] transition-colors">
          {title}
        </span>
        <span className="shrink-0 ml-4 w-8 h-8 flex items-center justify-center rounded-full border border-[var(--color-border)] group-hover:border-[var(--color-terracotta)] group-hover:text-[var(--color-terracotta)] transition-colors">
          {isOpen ? (
            <Minus className="w-4 h-4" />
          ) : (
            <Plus className="w-4 h-4" />
          )}
        </span>
      </button>
      <div
        className={cn(
          "grid transition-all duration-500 ease-[var(--ease-out-expo)]",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="pb-6 text-[var(--color-stone)] leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
