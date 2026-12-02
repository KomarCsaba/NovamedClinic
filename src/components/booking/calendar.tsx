'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { formatDate, formatMonth } from '@/lib/format';
import {
  addDaysToDateKey,
  dateKeyToDate,
  getWeekday,
  shiftMonthKey,
} from '@/lib/slots';
import { cn } from '@/lib/utils';
import type { Locale } from '@/types';

interface BookingCalendarProps {
  monthKey: string;
  onMonthChange: (monthKey: string) => void;
  minMonth: string;
  maxMonth: string;
  todayKey: string;
  selectedDate: string | null;
  onSelectDate: (dateKey: string) => void;
  availabilityCounts: Record<string, number>;
  locale: Locale;
  labels: {
    calendarLabel: string;
    previousMonth: string;
    nextMonth: string;
    today: string;
    noAvailableDays: string;
    availableSlot: string;
  };
}

interface CalendarCell {
  dateKey: string;
  dayNumber: number;
  inMonth: boolean;
}

function buildMonthCells(monthKey: string): CalendarCell[] {
  const [year, month] = monthKey.split('-').map(Number);
  const firstKey = `${monthKey}-01`;
  const firstWeekday = getWeekday(firstKey);
  const mondayOffset = firstWeekday === 0 ? -6 : 1 - firstWeekday;
  const daysInMonth = new Date(Date.UTC(year ?? 2000, month ?? 1, 0)).getUTCDate();
  const cellCount = Math.ceil((mondayOffset + daysInMonth) / 7) * 7;
  return Array.from({ length: cellCount }, (_, index) => {
    const dateKey = addDaysToDateKey(firstKey, mondayOffset + index);
    return {
      dateKey,
      dayNumber: Number(dateKey.slice(8, 10)),
      inMonth: dateKey.slice(0, 7) === monthKey,
    };
  });
}

export function BookingCalendar({
  monthKey,
  onMonthChange,
  minMonth,
  maxMonth,
  todayKey,
  selectedDate,
  onSelectDate,
  availabilityCounts,
  locale,
  labels,
}: BookingCalendarProps) {
  const cells = useMemo(() => buildMonthCells(monthKey), [monthKey]);
  const buttonRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const [focusDate, setFocusDate] = useState<string | null>(null);

  const availableInMonth = useMemo(
    () =>
      Object.keys(availabilityCounts).filter(
        (dateKey) => dateKey.startsWith(monthKey) && (availabilityCounts[dateKey] ?? 0) > 0,
      ),
    [availabilityCounts, monthKey],
  );

  useEffect(() => {
    if (selectedDate?.startsWith(monthKey)) {
      setFocusDate(selectedDate);
    } else {
      setFocusDate(availableInMonth[0] ?? null);
    }
  }, [availableInMonth, monthKey, selectedDate]);

  const weekdayLabels = useMemo(() => {
    const formatter = new Intl.DateTimeFormat(locale === 'hu' ? 'hu-HU' : 'en-GB', {
      weekday: 'short',
      timeZone: 'UTC',
    });
    return Array.from({ length: 7 }, (_, index) =>
      formatter.format(new Date(Date.UTC(2024, 0, 1 + index))),
    );
  }, [locale]);

  function moveFocus(currentDate: string, deltaDays: number) {
    let candidate = addDaysToDateKey(currentDate, deltaDays);
    for (let attempt = 0; attempt < 42; attempt += 1) {
      const inCurrentMonth = candidate.slice(0, 7) === monthKey;
      if (inCurrentMonth && (availabilityCounts[candidate] ?? 0) > 0) {
        setFocusDate(candidate);
        requestAnimationFrame(() => buttonRefs.current.get(candidate)?.focus());
        return;
      }
      if (!inCurrentMonth) return;
      candidate = addDaysToDateKey(candidate, deltaDays > 0 ? 1 : -1);
    }
  }

  function handleGridKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const activeDate = focusDate ?? selectedDate ?? availableInMonth[0];
    if (!activeDate) return;
    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault();
        moveFocus(activeDate, 1);
        break;
      case 'ArrowLeft':
        event.preventDefault();
        moveFocus(activeDate, -1);
        break;
      case 'ArrowDown':
        event.preventDefault();
        moveFocus(activeDate, 7);
        break;
      case 'ArrowUp':
        event.preventDefault();
        moveFocus(activeDate, -7);
        break;
      case 'Home': {
        event.preventDefault();
        const weekday = getWeekday(activeDate);
        const offset = weekday === 0 ? -6 : 1 - weekday;
        moveFocus(activeDate, offset);
        break;
      }
      case 'End': {
        event.preventDefault();
        const weekday = getWeekday(activeDate);
        const offset = weekday === 0 ? 0 : 7 - weekday;
        moveFocus(activeDate, offset);
        break;
      }
      default:
        break;
    }
  }

  const canGoPrevious = shiftMonthKey(monthKey, -1) >= minMonth;
  const canGoNext = shiftMonthKey(monthKey, 1) <= maxMonth;

  return (
    <div className="rounded-3xl border border-line bg-white p-4 shadow-card sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onMonthChange(shiftMonthKey(monthKey, -1))}
          disabled={!canGoPrevious}
          className="grid h-11 w-11 place-items-center rounded-full border border-line text-primary transition hover:bg-tint disabled:cursor-not-allowed disabled:opacity-35"
          aria-label={labels.previousMonth}
        >
          <ChevronLeft aria-hidden="true" className="h-5 w-5" />
        </button>
        <p aria-live="polite" className="font-display text-lg font-semibold capitalize tracking-[-0.02em]">
          {formatMonth(dateKeyToDate(`${monthKey}-01`), locale)}
        </p>
        <button
          type="button"
          onClick={() => onMonthChange(shiftMonthKey(monthKey, 1))}
          disabled={!canGoNext}
          className="grid h-11 w-11 place-items-center rounded-full border border-line text-primary transition hover:bg-tint disabled:cursor-not-allowed disabled:opacity-35"
          aria-label={labels.nextMonth}
        >
          <ChevronRight aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>

      <div
        role="group"
        aria-label={labels.calendarLabel}
        className="mt-4"
        onKeyDown={handleGridKeyDown}
      >
        <div aria-hidden="true" className="grid grid-cols-7 gap-1 pb-2">
          {weekdayLabels.map((day) => (
            <span
              key={day}
              className="py-1 text-center text-[0.65rem] font-bold uppercase tracking-[0.06em] text-muted"
            >
              {day}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {cells.map((cell) => {
            if (!cell.inMonth) return <span key={cell.dateKey} aria-hidden="true" />;
            const isAvailable = (availabilityCounts[cell.dateKey] ?? 0) > 0;
            const isSelected = selectedDate === cell.dateKey;
            const isToday = todayKey === cell.dateKey;
            const isFocusTarget = focusDate === cell.dateKey || (!focusDate && isAvailable);
            return (
              <button
                key={cell.dateKey}
                type="button"
                ref={(element) => {
                  if (element) buttonRefs.current.set(cell.dateKey, element);
                  else buttonRefs.current.delete(cell.dateKey);
                }}
                onClick={() => onSelectDate(cell.dateKey)}
                onFocus={() => setFocusDate(cell.dateKey)}
                disabled={!isAvailable}
                tabIndex={isFocusTarget ? 0 : -1}
                aria-pressed={isSelected}
                aria-label={`${formatDate(cell.dateKey, locale)}${
                  isAvailable
                    ? ` – ${availabilityCounts[cell.dateKey]} ${labels.availableSlot}`
                    : ''
                }${isToday ? ` (${labels.today})` : ''}`}
                className={cn(
                  'relative grid min-h-11 place-items-center rounded-xl text-sm font-semibold transition',
                  isAvailable && 'cursor-pointer hover:bg-tint',
                  !isAvailable && 'cursor-not-allowed text-muted/35',
                  isSelected && 'bg-primary text-white hover:bg-primary',
                  !isSelected && isToday && 'ring-1 ring-primary/40',
                  !isSelected && isAvailable && 'text-ink',
                )}
              >
                {cell.dayNumber}
                {isAvailable && !isSelected && (
                  <span aria-hidden="true" className="absolute bottom-1 h-1 w-1 rounded-full bg-green" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {availableInMonth.length === 0 && (
        <p className="mt-4 rounded-xl bg-surface px-3 py-2 text-center text-xs leading-5 text-muted">
          {labels.noAvailableDays}
        </p>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-line/70 pt-3 text-[0.68rem] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-green" />
          {locale === 'hu' ? 'Elérhető nap' : 'Available day'}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden="true" className="h-3 w-3 rounded-full border border-primary/40" />
          {labels.today}
        </span>
      </div>
    </div>
  );
}
