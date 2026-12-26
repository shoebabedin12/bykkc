import React, { useCallback, useEffect, useRef, useState } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import LoadState from "../components/common/LoadState";
import PageHeader from "../components/common/PageHeader";
import api, { errorMessage } from "../helpers/api";
import { addMonths, formatDay, formatMonth, today } from "../helpers/date";

const currentMonth = () => today().slice(0, 7);

const MyAttendance = () => {
  const [month, setMonth] = useState(currentMonth);
  const [records, setRecords] = useState(null);
  const [totals, setTotals] = useState(null);
  const [error, setError] = useState("");
  const latestMonth = useRef(month);

  const load = useCallback(async () => {
    latestMonth.current = month;
    setRecords(null);
    setError("");
    try {
      const { data } = await api.get("/user/me/attendance", { params: { month } });
      // ignore the answer if another month was picked in the meantime
      if (latestMonth.current !== month) return;
      setRecords(data.records);
      setTotals(data.totals);
    } catch (err) {
      if (latestMonth.current === month) setError(errorMessage(err));
    }
  }, [month]);

  useEffect(() => {
    load();
  }, [load]);

  const classes = totals ? totals.present + totals.absent : 0;
  const summary = [
    ["Classes", totals && classes],
    ["Present", totals?.present],
    ["Absent", totals?.absent],
    ["Attendance rate", totals && (classes ? `${Math.round((totals.present / classes) * 100)}%` : "–")],
  ];

  return (
    <div className="flex-1 bg-mat">
      <div className="container max-w-3xl py-10">
        <PageHeader title="Your attendance" description="Your teacher marks this at each class." />

        <dl className="panel mb-8 grid grid-cols-2 sm:grid-cols-4">
          {summary.map(([label, value]) => (
            <div key={label} className="px-5 py-4">
              <dt className="text-sm text-ink-soft">{label}</dt>
              <dd className="text-2xl font-bold tabular-nums">{value ?? "–"}</dd>
            </div>
          ))}
        </dl>

        <div className="panel">
          <div className="flex items-center justify-between border-b border-mat-line p-3">
            <button
              type="button"
              className="btn-outline p-2"
              aria-label="Previous month"
              onClick={() => setMonth(addMonths(month, -1))}
            >
              <HiChevronLeft className="h-5 w-5" />
            </button>
            <h2 className="text-lg font-bold" aria-live="polite">
              {formatMonth(month)}
            </h2>
            <button
              type="button"
              className="btn-outline p-2"
              aria-label="Next month"
              disabled={month >= currentMonth()}
              onClick={() => setMonth(addMonths(month, 1))}
            >
              <HiChevronRight className="h-5 w-5" />
            </button>
          </div>
          {!records ? (
            <LoadState error={error} onRetry={load} />
          ) : records.length === 0 ? (
            <p className="p-10 text-center text-ink-soft">No classes marked in {formatMonth(month)}.</p>
          ) : (
            <ul className="divide-y divide-mat-line">
              {records.map(({ date, status }) => (
                <li key={date} className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <span className="font-medium">{formatDay(date)}</span>
                  <span className={`font-semibold ${status === "present" ? "text-[#17703a]" : "text-brand"}`}>
                    {status === "present" ? "Present" : "Absent"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyAttendance;
