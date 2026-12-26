import React, { useState } from "react";
import { toast } from "react-toastify";
import api, { errorMessage } from "../../helpers/api";

// Shows a student's payment ID and lets an admin approve it or undo that.
const PaymentCell = ({ student, usedBy, onSaved }) => {
  const [saving, setSaving] = useState(false);
  const { id, fullName, paymentID, paymentApproved } = student;

  const setApproved = async (approved) => {
    setSaving(true);
    try {
      const { data } = await api.put(`/students/${id}/payment`, { approved });
      toast.success(approved ? `${fullName} approved` : `Approval removed for ${fullName}`);
      setSaving(false);
      onSaved(data);
    } catch (error) {
      setSaving(false);
      toast.error(errorMessage(error));
    }
  };

  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="font-medium">{paymentID || "–"}</p>
        {usedBy && <p className="text-sm font-medium text-brand">Also used by {usedBy}</p>}
        {paymentApproved && (
          <p className="text-sm text-ink-soft">
            Approved{" "}
            <button
              type="button"
              className="ml-1 underline underline-offset-4 hover:text-brand"
              aria-label={`Undo approval for ${fullName}`}
              onClick={() => setApproved(false)}
              disabled={saving}
            >
              Undo
            </button>
          </p>
        )}
      </div>
      {!paymentApproved && (
        <button
          type="button"
          className="btn-primary px-3 py-1.5 text-sm"
          aria-label={`Approve payment for ${fullName}`}
          onClick={() => setApproved(true)}
          disabled={saving}
        >
          {saving ? "Approving..." : "Approve"}
        </button>
      )}
    </div>
  );
};

export default PaymentCell;
