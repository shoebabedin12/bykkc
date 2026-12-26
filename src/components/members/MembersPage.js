import React, { useCallback, useEffect, useState } from "react";
import { HiOutlinePencil, HiOutlineTrash } from "react-icons/hi";
import { useSelector } from "react-redux";
import api, { errorMessage } from "../../helpers/api";
import { formatDate } from "../../helpers/date";
import useMediaQuery from "../../helpers/useMediaQuery";
import LoadState from "../common/LoadState";
import PageHeader from "../common/PageHeader";
import DeleteMember from "./DeleteMember";
import MemberForm from "./MemberForm";
import { MembersCards, MembersTable } from "./MembersList";
import PaymentCell from "./PaymentCell";

const byName = (a, b) => a.fullName.localeCompare(b.fullName);

// The Students and Teachers pages. kind is "student" or "teacher".
const MembersPage = ({ kind }) => {
  const path = `/${kind}s`;
  const isAdmin = useSelector((state) => state.login.userLogin)?.user.role === "admin";
  const [members, setMembers] = useState(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [waitingOnly, setWaitingOnly] = useState(false);
  const [sort, setSort] = useState({ label: "Name", descending: false });
  const isWide = useMediaQuery("(min-width: 1024px)");
  const [dialog, setDialog] = useState(null); // { type: "form" | "delete", member }

  const load = useCallback(async () => {
    setError("");
    try {
      const { data } = await api.get(path);
      setMembers(data);
    } catch (err) {
      setError(errorMessage(err));
    }
  }, [path]);

  useEffect(() => {
    load();
  }, [load]);

  const closeDialog = () => setDialog(null);

  const replaceMember = (saved) =>
    setMembers((list) => [...list.filter(({ id }) => id !== saved.id), saved].sort(byName));

  const handleSaved = (saved) => {
    replaceMember(saved);
    closeDialog();
  };

  const handleDeleted = (deletedId) => {
    setMembers((list) => list.filter(({ id }) => id !== deletedId));
    closeDialog();
  };

  const showPayment = isAdmin && kind === "student";
  // the name of another student with the same payment ID, if any
  const paymentUsedBy = ({ id, paymentID }) =>
    paymentID &&
    members.find((m) => m.id !== id && m.paymentID?.toLowerCase() === paymentID.toLowerCase())?.fullName;

  // value is what the column sorts by, render is what it shows
  const columns = [
    { label: "Gender", value: (m) => m.gender, render: (m) => <span className="capitalize">{m.gender || "–"}</span> },
    { label: "Belt", value: (m) => m.belt, render: (m) => m.belt || "–" },
    {
      label: kind === "teacher" ? "Joining date" : "Admission date",
      value: (m) => m.admissionDate,
      render: (m) => formatDate(m.admissionDate),
    },
    { label: "Date of birth", value: (m) => m.dob, render: (m) => formatDate(m.dob) },
    ...(showPayment
      ? [
          {
            label: "bKash payment ID",
            value: (m) => m.paymentID,
            render: (m) => <PaymentCell student={m} usedBy={paymentUsedBy(m)} onSaved={replaceMember} />,
          },
        ]
      : []),
  ];

  const handleSort = (label) =>
    setSort((old) => ({ label, descending: old.label === label && !old.descending }));

  const sortValue = columns.find(({ label }) => label === sort.label)?.value || ((m) => m.fullName);
  const compare = (a, b) => {
    const [x, y] = [sortValue(a), sortValue(b)];
    if (!x || !y) return x ? -1 : y ? 1 : byName(a, b); // empty values stay at the end
    return x.localeCompare(y, undefined, { numeric: true }) * (sort.descending ? -1 : 1) || byName(a, b);
  };

  const query = search.trim().toLowerCase();
  const waiting = showPayment ? (members || []).filter((m) => !m.paymentApproved).length : 0;
  const filterWaiting = waitingOnly && waiting > 0;
  const visible = (members || [])
    .filter(
      ({ fullName, email, paymentID, paymentApproved }) =>
        `${fullName} ${email} ${paymentID || ""}`.toLowerCase().includes(query) &&
        !(filterWaiting && paymentApproved)
    )
    .sort(compare);

  const renderActions = isAdmin
    ? (member) => (
        <div className="flex justify-end gap-2">
          <button
            type="button"
            className="btn-outline p-2"
            aria-label={`Edit ${member.fullName}`}
            onClick={() => setDialog({ type: "form", member })}
          >
            <HiOutlinePencil className="h-5 w-5" />
          </button>
          <button
            type="button"
            className="btn-outline p-2"
            aria-label={`Delete ${member.fullName}`}
            onClick={() => setDialog({ type: "delete", member })}
          >
            <HiOutlineTrash className="h-5 w-5" />
          </button>
        </div>
      )
    : undefined;

  return (
    <div className="flex-1 bg-mat">
      <div className="container py-10">
        <PageHeader
          title={kind === "student" ? "Students" : "Teachers"}
          description={members ? `${members.length} ${kind}${members.length === 1 ? "" : "s"}` : "\u00a0"}
        >
          {isAdmin && (
            <button type="button" className="btn-primary" onClick={() => setDialog({ type: "form" })}>
              Add {kind}
            </button>
          )}
        </PageHeader>

        <div className="panel">
          {!members ? (
            <LoadState error={error} onRetry={load} />
          ) : members.length === 0 ? (
            <p className="p-10 text-center text-ink-soft">
              No {kind}s yet.{isAdmin && ` Use “Add ${kind}” to create the first one.`}
            </p>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-3 border-b border-mat-line p-4">
                <input
                  type="search"
                  className="input max-w-sm"
                  placeholder={showPayment ? "Search name, email or payment ID" : "Search by name or email"}
                  aria-label={`Search ${kind}s`}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {waiting > 0 && (
                  <button
                    type="button"
                    aria-pressed={filterWaiting}
                    className={`btn border ${
                      filterWaiting ? "border-ink bg-ink text-white" : "border-mat-line bg-white hover:border-ink"
                    }`}
                    onClick={() => setWaitingOnly(!filterWaiting)}
                  >
                    Waiting for approval ({waiting})
                  </button>
                )}
              </div>
              {isWide ? (
                <MembersTable columns={columns} members={visible} sort={sort} onSort={handleSort} renderActions={renderActions} />
              ) : (
                <MembersCards columns={columns} members={visible} renderActions={renderActions} />
              )}
              {visible.length === 0 && (
                <p className="p-8 text-center text-ink-soft">
                  No {kind}s match “{search.trim()}”.
                </p>
              )}
            </>
          )}
        </div>
      </div>

      {dialog?.type === "form" && (
        <MemberForm kind={kind} path={path} member={dialog.member} onClose={closeDialog} onSaved={handleSaved} />
      )}
      {dialog?.type === "delete" && (
        <DeleteMember kind={kind} path={path} member={dialog.member} onClose={closeDialog} onDeleted={handleDeleted} />
      )}
    </div>
  );
};

export default MembersPage;
