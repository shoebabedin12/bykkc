import React, { useState } from "react";
import Avatar from "../components/common/Avatar";
import PageHeader from "../components/common/PageHeader";
import SampleNote from "../components/common/SampleNote";

const options = [
  { status: "present", label: "Present", active: "border-[#17703a] bg-[#17703a] text-white" },
  { status: "absent", label: "Absent", active: "border-brand bg-brand text-white" },
];

const Attendance = () => {
  const [students, setStudents] = useState([
    { id: 1, name: "John Doe", attendanceStatus: null },
    { id: 2, name: "Jane Smith", attendanceStatus: null },
    { id: 3, name: "Michael Johnson", attendanceStatus: null },
  ]);

  const count = (status) => students.filter((s) => s.attendanceStatus === status).length;
  const totals = [
    ["Students", students.length],
    ["Present", count("present")],
    ["Absent", count("absent")],
    ["Not marked", count(null)],
  ];

  const updateAttendance = (id, status) =>
    setStudents(students.map((s) => (s.id === id ? { ...s, attendanceStatus: status } : s)));

  return (
    <div className="flex-1 bg-mat">
      <div className="container py-10">
        <PageHeader
          title="Attendance"
          description={new Date().toLocaleDateString("en-GB", { dateStyle: "full" })}
        />
        <SampleNote>Attendance marked here is not saved yet.</SampleNote>

        <dl className="panel mb-6 grid grid-cols-2 sm:grid-cols-4">
          {totals.map(([label, value]) => (
            <div key={label} className="px-5 py-4">
              <dt className="text-sm text-ink-soft">{label}</dt>
              <dd className="text-2xl font-bold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>

        <ul className="panel divide-y divide-mat-line">
          {students.map(({ id, name, attendanceStatus }) => (
            <li key={id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <Avatar name={name} />
                <p className="font-semibold">{name}</p>
              </div>
              <div role="group" aria-label={`Attendance for ${name}`} className="flex gap-2">
                {options.map(({ status, label, active }) => (
                  <button
                    key={status}
                    type="button"
                    aria-pressed={attendanceStatus === status}
                    className={`btn border px-4 py-2 ${
                      attendanceStatus === status ? active : "border-mat-line bg-white hover:border-ink"
                    }`}
                    onClick={() => updateAttendance(id, status)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Attendance;
