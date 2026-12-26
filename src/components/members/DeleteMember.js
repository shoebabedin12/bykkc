import React, { useState } from "react";
import { toast } from "react-toastify";
import api, { errorMessage } from "../../helpers/api";
import Modal from "../common/Modal";

const DeleteMember = ({ kind, path, member, onClose, onDeleted }) => {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    setDeleting(true);
    setError("");
    try {
      await api.delete(`${path}/${member.id}`);
      toast.success(`${member.fullName} deleted`);
      onDeleted(member.id);
    } catch (err) {
      setError(errorMessage(err));
      setDeleting(false);
    }
  };

  return (
    <Modal title={`Delete ${member.fullName}?`} onClose={onClose}>
      <p className="text-ink-soft">
        This permanently deletes the account{kind === "student" && " and all attendance records"}. It
        can’t be undone.
      </p>
      {error && (
        <p role="alert" className="mt-5 font-medium text-brand">
          {error}
        </p>
      )}
      <div className="mt-7 flex justify-end gap-3">
        <button type="button" className="btn-outline" onClick={onClose}>
          Cancel
        </button>
        <button type="button" className="btn-primary" onClick={handleDelete} disabled={deleting}>
          {deleting ? "Deleting..." : `Delete ${kind}`}
        </button>
      </div>
    </Modal>
  );
};

export default DeleteMember;
