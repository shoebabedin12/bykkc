import React from "react";
import { HiChevronDown, HiChevronUp } from "react-icons/hi";
import Avatar from "../common/Avatar";

const Person = ({ member }) => (
  <div className="flex min-w-0 items-center gap-3">
    <Avatar name={member.fullName} />
    <div className="min-w-0">
      <p className="truncate font-semibold">{member.fullName}</p>
      <p className="truncate text-sm text-ink-soft">{member.email}</p>
      {!member.emailVerified && <p className="text-sm font-medium text-[#8a5a00]">Email not verified</p>}
    </div>
  </div>
);

const SortHeader = ({ label, sort, onSort }) => {
  const active = sort.label === label;
  const Icon = active && sort.descending ? HiChevronDown : HiChevronUp;
  return (
    <th scope="col" className="th" aria-sort={active ? (sort.descending ? "descending" : "ascending") : undefined}>
      <button
        type="button"
        className={`group inline-flex items-center gap-1 hover:text-ink ${active ? "text-ink" : ""}`}
        onClick={() => onSort(label)}
      >
        {label}
        <Icon aria-hidden="true" className={`h-4 w-4 ${active ? "" : "opacity-0 group-hover:opacity-50"}`} />
      </button>
    </th>
  );
};

// for wide screens
export const MembersTable = ({ columns, members, sort, onSort, renderActions }) => (
  <div className="relative overflow-x-auto">
    <table className="w-full">
      <thead className="border-b border-mat-line">
        <tr>
          {["Name", ...columns.map(({ label }) => label)].map((label) => (
            <SortHeader key={label} label={label} sort={sort} onSort={onSort} />
          ))}
          {renderActions && (
            <th scope="col" className="th">
              <span className="sr-only">Actions</span>
            </th>
          )}
        </tr>
      </thead>
      <tbody className="divide-y divide-mat-line tabular-nums">
        {members.map((member) => (
          <tr key={member.id} className="transition-colors hover:bg-[#fafafb]">
            <td className="td">
              <Person member={member} />
            </td>
            {columns.map(({ label, render }) => (
              <td key={label} className="td">
                {render(member)}
              </td>
            ))}
            {renderActions && <td className="td">{renderActions(member)}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// for phones and tablets, so nothing is hidden off-screen
export const MembersCards = ({ columns, members, renderActions }) => (
  <ul className="divide-y divide-mat-line">
    {members.map((member) => (
      <li key={member.id} className="p-4">
        <div className="flex items-start justify-between gap-3">
          <Person member={member} />
          {renderActions && <div className="shrink-0">{renderActions(member)}</div>}
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 tabular-nums">
          {columns.map(({ label, render }, index) => (
            // a last column without a partner gets the full row
            <div key={label} className={index === columns.length - 1 && index % 2 === 0 ? "col-span-2" : ""}>
              <dt className="text-sm text-ink-soft">{label}</dt>
              <dd>{render(member)}</dd>
            </div>
          ))}
        </dl>
      </li>
    ))}
  </ul>
);
