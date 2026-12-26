import React, { useRef, useState } from "react";
import { bangladeshNow, classesOn, dayNames, formatTime } from "../../helpers/schedule";

const week = [6, 0, 1, 2, 3, 4, 5]; // Saturday first

// Pick a day to see its classes. Opens on today.
const ClassWeek = () => {
  const [today] = useState(() => bangladeshNow().day);
  const [day, setDay] = useState(today);
  const tabs = useRef({});
  const dayClasses = classesOn(day);

  const handleKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = week[(week.indexOf(day) + step + 7) % 7];
    setDay(next);
    tabs.current[next].focus();
  };

  return (
    <div className="panel overflow-hidden">
      <div role="tablist" aria-label="Day of the week" className="grid grid-cols-7 border-b border-mat-line">
        {week.map((d) => {
          const selected = d === day;
          const hasClass = classesOn(d).length > 0;
          return (
            <button
              key={d}
              ref={(el) => {
                tabs.current[d] = el;
              }}
              type="button"
              role="tab"
              id={`day-${d}`}
              aria-selected={selected}
              aria-controls="day-classes"
              aria-label={`${dayNames[d]}${d === today ? ", today" : ""}${hasClass ? "" : ", no class"}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setDay(d)}
              onKeyDown={handleKeyDown}
              className={`flex flex-col items-center gap-1.5 py-3 text-sm font-semibold transition-colors focus-visible:-outline-offset-2 sm:text-base ${
                selected ? "bg-ink text-white" : hasClass ? "hover:bg-mat" : "text-[#6d6e75] hover:bg-mat"
              }`}
            >
              {dayNames[d].slice(0, 3)}
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  !hasClass ? "bg-transparent" : selected ? "bg-white" : "bg-brand"
                }`}
              />
            </button>
          );
        })}
      </div>
      <div
        id="day-classes"
        role="tabpanel"
        aria-labelledby={`day-${day}`}
        key={day}
        className="min-h-[8.5rem] animate-appear p-5"
      >
        {dayClasses.length === 0 ? (
          <p className="text-ink-soft">
            No class on {dayNames[day]}. Pick a day with a red dot.
          </p>
        ) : (
          dayClasses.map(({ title, start, end, description }) => (
            <div key={title}>
              <p className="font-semibold tabular-nums text-brand">
                {formatTime(start)} – {formatTime(end)}
              </p>
              <h3 className="mt-0.5 text-xl font-bold">{title}</h3>
              <p className="mt-1.5 max-w-prose text-ink-soft">{description}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ClassWeek;
