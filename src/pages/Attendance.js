import React, { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import Avatar from "../components/common/Avatar";
import LoadState from "../components/common/LoadState";
import PageHeader from "../components/common/PageHeader";
import api, { errorMessage } from "../helpers/api";
import { today } from "../helpers/date";

const options = [
  { status: "present", label: "Present", active: "border-[#17703a] bg-[#17703a] text-white" },
  { status: "absent", label: "Absent", active: "border-brand bg-brand text-white" },
];

const Attendance = () => {
  const [date, setDate] = useState(today);
  const [students, setStudents] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState([]); // ids with a save in progress
  const latestDate = useRef(date);

  const load = useCallback(async () => {
    latestDate.current = date;
    setStudents(null);
    setError("");
    try {
      const { data } = await api.get("/attendance", { params: { date } });
      // ignore the answer if another date was picked in the meantime
      if (latestDate.current === date) setStudents(data);
    } catch (err) {
      if (latestDate.current === date) setError(errorMessage(err));
    }
  }, [date]);

  useEffect(() => {
    load();
  }, [load]);

  const mark = async (student, clicked) => {
    // clicking the active button again removes the mark
    const status = student.status === clicked ? null : clicked;
    setSaving((ids) => [...ids, student.id]);
    try {
      await api.put("/attendance", { studentId: student.id, date, status });
      if (latestDate.current === date) {
        setStudents((list) => list && list.map((s) => (s.id === student.id ? { ...s, status } : s)));
      }
    } catch (err) {
      toast.error(`${student.fullName}: ${errorMessage(err)}`);
    }
    setSaving((ids) => ids.filter((id) => id !== student.id));
  };

  const count = (status) => students.filter((s) => s.status === status).length;

  return (
    <div className="flex-1 bg-mat">
      <div className="container py-10">
        <PageHeader title="Attendance" description="Each mark is saved as soon as you press it.">
          <div>
            <label htmlFor="date" className="mb-1.5 block text-sm font-semibold">
              Date
            </label>
            <input
              id="date"
              type="date"
              className="input"
              value={date}
              max={today()}
              onChange={(e) => e.target.value && setDate(e.target.value)}
            />
          </div>
        </PageHeader>

        {!students ? (
          <div className="panel">
            <LoadState error={error} onRetry={load} />
          </div>
        ) : students.length === 0 ? (
          <p className="panel p-10 text-center text-ink-soft">
            No students yet. Students appear here once their email is verified and their payment is approved.
          </p>
        ) : (
          <>
            <dl className="panel mb-6 grid grid-cols-2 sm:grid-cols-4">
              {[
                ["Students", students.length],
                ["Present", count("present")],
                ["Absent", count("absent")],
                ["Not marked", count(null)],
              ].map(([label, value]) => (
                <div key={label} className="px-5 py-4">
                  <dt className="text-sm text-ink-soft">{label}</dt>
                  <dd className="text-2xl font-bold tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>

            <ul className="panel divide-y divide-mat-line">
              {students.map((student) => (
                <li
                  key={student.id}
                  className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-3">
                    <Avatar name={student.fullName} />
                    <p className="font-semibold">{student.fullName}</p>
                  </div>
                  <div role="group" aria-label={`Attendance for ${student.fullName}`} className="flex gap-2">
                    {options.map(({ status, label, active }) => (
                      <button
                        key={status}
                        type="button"
                        aria-pressed={student.status === status}
                        disabled={saving.includes(student.id)}
                        className={`btn border px-4 py-2 ${
                          student.status === status ? active : "border-mat-line bg-white hover:border-ink"
                        }`}
                        onClick={() => mark(student, status)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
};

export default Attendance;
