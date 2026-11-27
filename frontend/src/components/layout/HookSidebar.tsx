"use client";

import React, { useEffect, useRef, useState, type ComponentProps } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/utils";

const CORNER = 6;
const DASH =
  "repeating-linear-gradient(to top, transparent 0 2px, currentColor 2px 4px)";

export type HookSidebarItem = {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string;
  onClick?: () => void;
};

export type HookSidebarProps = Omit<ComponentProps<"nav">, "onChange"> & {
  items: HookSidebarItem[];
  label?: string;
  value?: number;
  defaultValue?: number;
  onChange?: (index: number) => void;
  color?: string;
  dashed?: boolean;
};

const Rail = ({
  from = 0,
  y,
  visible,
  color,
  dashed,
  className,
}: {
  from?: number;
  y: number | null;
  visible: boolean;
  color?: string;
  dashed: boolean;
  className?: string;
}) => {
  const reduced = useReducedMotion();
  const travel = reduced
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 420, damping: 34, mass: 0.7 };

  return (
    <motion.span
      aria-hidden
      initial={false}
      style={{ color }}
      animate={{ opacity: visible && y !== null ? 1 : 0 }}
      transition={reduced ? { duration: 0 } : { duration: 0.2 }}
      className={cn("pointer-events-none absolute inset-0 z-10", className)}
    >
      {/* Vertical Rail Line */}
      <motion.span
        initial={false}
        animate={{ top: from, height: Math.max(0, (y ?? 0) - CORNER - from) }}
        transition={travel}
        style={
          dashed
            ? { backgroundImage: DASH }
            : { backgroundColor: "currentColor" }
        }
        className="absolute left-1.5 w-[2px] rounded-full"
      />
      <motion.svg
        initial={false}
        animate={{ top: (y ?? 0) - CORNER }}
        transition={travel}
        width="14"
        height="8"
        viewBox="0 0 14 8"
        fill="none"
        className="absolute left-1.5"
      >
        <path
          d="M1 0a7 7 0 0 0 7 7H14"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={dashed ? "2 2" : undefined}
        />
      </motion.svg>
    </motion.span>
  );
};

export function HookSidebar({
  items,
  label,
  value,
  defaultValue = 0,
  onChange,
  color = "#8299FF",
  dashed = true,
  className,
  ...props
}: HookSidebarProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const [centers, setCenters] = useState<number[]>([]);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [pointerInside, setPointerInside] = useState(false);
  const [focusInside, setFocusInside] = useState(false);

  const selectedIndex = value !== undefined ? value : internalValue;

  const measure = () => {
    const listEl = listRef.current;
    if (!listEl) return;
    const listTop = listEl.getBoundingClientRect().top;
    const nextCenters = itemRefs.current.map((el) => {
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      return rect.top - listTop + rect.height / 2;
    });
    setCenters(nextCenters);
  };

  useEffect(() => {
    measure();
    const handleResize = () => measure();
    window.addEventListener("resize", handleResize);
    const observer = new ResizeObserver(() => measure());
    if (listRef.current) observer.observe(listRef.current);

    return () => {
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
    };
  }, [items.length]);

  const activeIndex =
    pointerInside && hoverIndex !== null
      ? hoverIndex
      : selectedIndex >= 0 && selectedIndex < items.length
      ? selectedIndex
      : null;

  const currentY =
    activeIndex !== null && centers[activeIndex] !== undefined
      ? centers[activeIndex]
      : null;

  return (
    <nav
      aria-label={label ?? "Workspace Navigation"}
      className={cn("relative flex flex-col", className)}
      onPointerEnter={() => setPointerInside(true)}
      onPointerLeave={() => {
        setPointerInside(false);
        setHoverIndex(null);
      }}
      onFocusCapture={() => setFocusInside(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setFocusInside(false);
        }
      }}
      {...props}
    >
      <div ref={listRef} className="relative flex flex-col gap-1 pl-4">
        <Rail
          from={12}
          y={currentY}
          visible={currentY !== null}
          color={color}
          dashed={dashed}
        />

        {items.map((item, index) => {
          const isSelected = selectedIndex === index;
          const isHovered = hoverIndex === index;

          return (
            <button
              key={item.id}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              type="button"
              onClick={() => {
                if (value === undefined) setInternalValue(index);
                onChange?.(index);
                item.onClick?.();
              }}
              onPointerEnter={() => setHoverIndex(index)}
              className={cn(
                "group relative flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 cursor-pointer outline-hidden text-left",
                isSelected
                  ? "bg-[#1B2637] text-[#F1F5F9] shadow-xs"
                  : "text-[#A1ADBD] hover:text-[#F1F5F9] hover:bg-[#151D2B]",
                isHovered && !isSelected && "bg-[#151D2B]/80 text-[#F1F5F9]"
              )}
            >
              <div className="flex items-center gap-3 min-w-0">
                {item.icon && (
                  <span className="shrink-0 flex items-center justify-center">
                    {item.icon}
                  </span>
                )}
                <span className="truncate">{item.label}</span>
              </div>

              {item.badge && (
                <span
                  className={cn(
                    "ml-2 text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0",
                    isSelected
                      ? "bg-[#8299FF]/20 text-[#8299FF] font-semibold"
                      : "bg-[#151D2B] text-[#748197] border border-[#273246]"
                  )}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
export default HookSidebar;