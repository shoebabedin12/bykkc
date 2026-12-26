import React, { useState } from "react";
import { HiOutlinePencil, HiOutlineTrash } from "react-icons/hi";
import Avatar from "../components/common/Avatar";
import PageHeader from "../components/common/PageHeader";
import SampleNote from "../components/common/SampleNote";

const students = [
  {
    id: 1,
    name: "Alice Johnson",
    gender: "Female",
    email: "alice@example.com",
    belt: 10,
    admissionDate: "2023-01-01",
    paymentID: "ALG1E9GL",
    dob: "2000-01-15",
  },
  {
    id: 2,
    name: "Bob Smith",
    gender: "Male",
    email: "bob@example.com",
    belt: 9,
    admissionDate: "2023-02-01",
    paymentID: "ALG1E9GL",
    dob: "1999-05-20",
  },
];

const columns = ["Student", "Gender", "Belt", "Admission date", "Date of birth", "bKash payment ID"];

const TotalStudent = () => {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const visible = students.filter(({ name, email }) =>
    `${name} ${email}`.toLowerCase().includes(query)
  );

  return (
    <div className="flex-1 bg-mat">
      <div className="container py-10">
        <PageHeader title="Students" description={`${students.length} students`}>
          <button type="button" className="btn-primary" disabled>
            Add student
          </button>
        </PageHeader>
        <SampleNote>
          Adding, editing and deleting will work once this page is connected to the database.
        </SampleNote>

        <div className="panel">
          <div className="border-b border-mat-line p-4">
            <input
              type="search"
              className="input max-w-sm"
              placeholder="Search by name or email"
              aria-label="Search students by name or email"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="relative overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-mat-line">
                <tr>
                  {columns.map((column) => (
                    <th key={column} scope="col" className="th">
                      {column}
                    </th>
                  ))}
                  <th scope="col" className="th">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-mat-line tabular-nums">
                {visible.map((student) => (
                  <tr key={student.id}>
                    <td className="td">
                      <div className="flex items-center gap-3">
                        <Avatar name={student.name} />
                        <div>
                          <p className="font-semibold">{student.name}</p>
                          <p className="text-sm text-ink-soft">{student.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="td">{student.gender}</td>
                    <td className="td">{student.belt}</td>
                    <td className="td">{student.admissionDate}</td>
                    <td className="td">{student.dob}</td>
                    <td className="td">{student.paymentID}</td>
                    <td className="td">
                      <div className="flex justify-end gap-2">
                        <button type="button" className="btn-outline p-2" disabled aria-label={`Edit ${student.name}`}>
                          <HiOutlinePencil className="h-5 w-5" />
                        </button>
                        <button type="button" className="btn-outline p-2" disabled aria-label={`Delete ${student.name}`}>
                          <HiOutlineTrash className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {visible.length === 0 && (
            <p className="p-8 text-center text-ink-soft">No students match “{search.trim()}”.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TotalStudent;
