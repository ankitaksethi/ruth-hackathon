import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { CalendarDays, ChevronLeft, ChevronRight, Clock3, ExternalLink, Landmark } from "lucide-react";
import { Bill } from "../types";
import { cn } from "../lib/utils";

type CalendarEvent = {
  id: string;
  date: string;
  billId: number;
  billFile: string;
  title: string;
  bodyName: string | null;
  type: "hearing" | "vote" | "event";
};

const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function sameDay(left: Date, right: Date) {
  return (
    left.getFullYear() === right.getFullYear() &&
    left.getMonth() === right.getMonth() &&
    left.getDate() === right.getDate()
  );
}

function formatKey(date: Date) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function eventTypeForBill(bill: Bill): CalendarEvent["type"] {
  if (bill.snapshot.is_upcoming_vote) return "vote";
  if (bill.snapshot.is_upcoming_hearing) return "hearing";
  return "event";
}

export function EventsCalendar() {
  const [bills, setBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState(true);
  const [visibleMonth, setVisibleMonth] = useState(() => startOfMonth(new Date()));
  const [selectedDate, setSelectedDate] = useState(() => new Date());

  useEffect(() => {
    fetch("/api/bills")
      .then((res) => res.json())
      .then((data) => {
        setBills(data);
        setLoading(false);
      });
  }, []);

  const events = useMemo<CalendarEvent[]>(() => {
    return bills
      .filter((bill) => bill.snapshot.next_event_date)
      .map((bill) => ({
        id: `${bill.bill_id}-${bill.snapshot.next_event_date}`,
        date: bill.snapshot.next_event_date!,
        billId: bill.bill_id,
        billFile: bill.bill_file,
        title: bill.bill_name,
        bodyName: bill.snapshot.next_event_body_name,
        type: eventTypeForBill(bill),
      }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [bills]);

  const eventsByDate = useMemo(() => {
    return events.reduce<Record<string, CalendarEvent[]>>((acc, event) => {
      if (!acc[event.date]) acc[event.date] = [];
      acc[event.date].push(event);
      return acc;
    }, {});
  }, [events]);

  const monthLabel = visibleMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const gridDays = useMemo(() => {
    const monthStart = startOfMonth(visibleMonth);
    const gridStart = new Date(monthStart);
    gridStart.setDate(monthStart.getDate() - monthStart.getDay());

    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(gridStart);
      date.setDate(gridStart.getDate() + index);
      return date;
    });
  }, [visibleMonth]);

  const selectedEvents = eventsByDate[formatKey(selectedDate)] ?? [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-civic-gold/15 text-civic-blue text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <CalendarDays className="w-3.5 h-3.5" />
            Civic Calendar
          </div>
          <h1 className="text-4xl mb-2">Track hearings, votes, and key bill moments</h1>
          <p className="text-slate-500 max-w-2xl">
            See upcoming legislation events in one place and jump straight into the bills behind each date.
          </p>
        </div>

        <div className="glass-card p-3 flex items-center gap-2 self-start">
          <button
            onClick={() => setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1))}
            className="w-10 h-10 rounded-xl hover:bg-slate-100 transition-colors flex items-center justify-center"
            aria-label="Previous month"
          >
            <ChevronLeft className="w-5 h-5 text-slate-600" />
          </button>
          <div className="min-w-40 text-center px-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400 font-bold">Visible month</p>
            <p className="font-display text-lg text-civic-blue">{monthLabel}</p>
          </div>
          <button
            onClick={() => setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1))}
            className="w-10 h-10 rounded-xl hover:bg-slate-100 transition-colors flex items-center justify-center"
            aria-label="Next month"
          >
            <ChevronRight className="w-5 h-5 text-slate-600" />
          </button>
        </div>
      </div>

      <div className="grid xl:grid-cols-[minmax(0,1.6fr)_minmax(320px,0.9fr)] gap-8 items-start">
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-4 sm:p-6"
        >
          <div className="grid grid-cols-7 gap-2 mb-3">
            {WEEKDAY_LABELS.map((day) => (
              <div key={day} className="px-2 py-3 text-xs font-bold uppercase tracking-[0.2em] text-slate-400 text-center">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {gridDays.map((date) => {
              const key = formatKey(date);
              const dayEvents = eventsByDate[key] ?? [];
              const isCurrentMonth = date.getMonth() === visibleMonth.getMonth();
              const isSelected = sameDay(date, selectedDate);
              const isToday = sameDay(date, new Date());

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedDate(date)}
                  className={cn(
                    "min-h-28 rounded-2xl border p-3 text-left transition-all",
                    isSelected
                      ? "border-civic-blue bg-civic-blue text-white shadow-lg shadow-civic-blue/10"
                      : "border-slate-200 bg-white hover:border-civic-gold hover:-translate-y-0.5",
                    !isCurrentMonth && "opacity-45",
                  )}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={cn(
                        "text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center",
                        isSelected
                          ? "bg-white/15"
                          : isToday
                            ? "bg-civic-gold text-civic-blue"
                            : "bg-slate-100 text-slate-700",
                      )}
                    >
                      {date.getDate()}
                    </span>
                    {dayEvents.length > 0 && (
                      <span className={cn("text-[10px] font-bold uppercase tracking-[0.2em]", isSelected ? "text-white/75" : "text-slate-400")}>
                        {dayEvents.length} item{dayEvents.length > 1 ? "s" : ""}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    {dayEvents.slice(0, 2).map((event) => (
                      <div
                        key={event.id}
                        className={cn(
                          "rounded-xl px-2 py-1 text-[11px] font-medium truncate",
                          isSelected
                            ? "bg-white/12 text-white"
                            : event.type === "vote"
                              ? "bg-red-50 text-red-700"
                              : event.type === "hearing"
                                ? "bg-amber-50 text-amber-700"
                                : "bg-blue-50 text-blue-700",
                        )}
                      >
                        {event.billFile}
                      </div>
                    ))}
                    {dayEvents.length > 2 && (
                      <p className={cn("text-[11px] font-medium", isSelected ? "text-white/75" : "text-slate-400")}>
                        +{dayEvents.length - 2} more
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </motion.section>

        <motion.aside
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-civic-blue text-white flex items-center justify-center">
              <Clock3 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Selected day</p>
              <h2 className="text-2xl text-civic-blue">
                {selectedDate.toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </h2>
            </div>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((item) => (
                <div key={item} className="h-24 rounded-2xl bg-slate-100 animate-pulse" />
              ))}
            </div>
          ) : selectedEvents.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 p-8 text-center bg-slate-50">
              <Landmark className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="font-display text-xl mb-2">No scheduled events</p>
              <p className="text-sm text-slate-500">
                Pick another day to browse the legislative calendar.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {selectedEvents.map((event) => (
                <div key={event.id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <p className="text-xs font-mono text-slate-500 mb-1">{event.billFile}</p>
                      <h3 className="font-display text-lg leading-tight">{event.title}</h3>
                    </div>
                    <span
                      className={cn(
                        "shrink-0 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em]",
                        event.type === "vote" && "bg-red-100 text-red-700",
                        event.type === "hearing" && "bg-amber-100 text-amber-700",
                        event.type === "event" && "bg-blue-100 text-blue-700",
                      )}
                    >
                      {event.type}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 mb-4">
                    {event.bodyName || "City Council schedule pending"}
                  </p>

                  <Link
                    to={`/bill/${event.billId}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-civic-blue hover:underline"
                  >
                    Open bill details
                    <ExternalLink className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </motion.aside>
      </div>
    </div>
  );
}
