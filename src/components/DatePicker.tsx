"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  isSameDay,
  isBefore,
  format,
  startOfToday,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function DatePicker({
  selected,
  onSelect,
}: {
  selected: Date | null;
  onSelect: (date: Date) => void;
}) {
  const today = startOfToday();
  const [month, setMonth] = useState(selected ?? today);

  const monthStart = startOfMonth(month);
  const monthEnd = endOfMonth(month);
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days: Date[] = [];
  let d = gridStart;
  while (d <= gridEnd) {
    days.push(d);
    d = addDays(d, 1);
  }

  return (
    <div className="rounded-2xl border border-pine/10 bg-paper p-4">
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setMonth((m) => subMonths(m, 1))}
          disabled={isSameMonth(month, today) || isBefore(month, today)}
          className="focus-ring flex h-8 w-8 items-center justify-center rounded-full text-pine transition-colors hover:bg-mist disabled:opacity-30"
          aria-label="Previous month"
        >
          <ChevronLeft size={16} />
        </button>
        <AnimatePresence mode="wait">
          <motion.span
            key={format(month, "yyyy-MM")}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className="font-display text-sm font-semibold text-ink"
          >
            {format(month, "MMMM yyyy")}
          </motion.span>
        </AnimatePresence>
        <button
          type="button"
          onClick={() => setMonth((m) => addMonths(m, 1))}
          className="focus-ring flex h-8 w-8 items-center justify-center rounded-full text-pine transition-colors hover:bg-mist"
          aria-label="Next month"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-medium uppercase text-ink/40">
        {["M", "T", "W", "T", "F", "S", "S"].map((w, i) => (
          <div key={i} className="py-1">
            {w}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day) => {
          const inMonth = isSameMonth(day, month);
          const isPast = isBefore(day, today);
          const isSelected = selected && isSameDay(day, selected);
          const isToday = isSameDay(day, today);

          return (
            <button
              type="button"
              key={day.toISOString()}
              disabled={isPast || !inMonth}
              onClick={() => onSelect(day)}
              className={`focus-ring relative aspect-square rounded-full text-sm transition-all ${
                !inMonth ? "invisible" : ""
              } ${
                isSelected
                  ? "bg-zest font-semibold text-white shadow-sm shadow-zest/40"
                  : isPast
                  ? "text-ink/25"
                  : "text-ink/80 hover:bg-mist"
              }`}
            >
              {format(day, "d")}
              {isToday && !isSelected && (
                <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-zest" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
