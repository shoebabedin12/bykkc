import React from "react";
import Avatar from "../components/common/Avatar";
import PageHeader from "../components/common/PageHeader";
import SampleNote from "../components/common/SampleNote";

const teachers = [
  { id: 1, name: "John Doe", email: "john@example.com" },
  { id: 2, name: "Jane Smith", email: "jane@example.com" },
  { id: 3, name: "Alex Johnson", email: "alex@example.com" },
  { id: 4, name: "Emily White", email: "emily@example.com" },
  { id: 5, name: "Michaela Brown", email: "michaela@example.com" },
];

const TotalTeacher = () => (
  <div className="flex-1 bg-mat">
    <div className="container py-10">
      <PageHeader title="Teachers" description={`${teachers.length} teachers`}>
        <button type="button" className="btn-primary" disabled>
          Add teacher
        </button>
      </PageHeader>
      <SampleNote>Adding teachers will work once this page is connected to the database.</SampleNote>
      <ul className="panel divide-y divide-mat-line">
        {teachers.map(({ id, name, email }) => (
          <li key={id} className="flex items-center gap-4 p-4">
            <Avatar name={name} />
            <div className="min-w-0">
              <p className="font-semibold">{name}</p>
              <p className="truncate text-sm text-ink-soft">{email}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default TotalTeacher;
