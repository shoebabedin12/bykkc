import React from "react";

// Error message and buttons at the bottom of a form in a Modal.
// The error comes from formik.setStatus, because a toast would be hidden behind the dialog.
const FormFooter = ({ formik, submitLabel, onCancel }) => (
  <>
    {formik.status && (
      <p role="alert" className="mt-5 font-medium text-brand">
        {formik.status}
      </p>
    )}
    <div className="mt-7 flex justify-end gap-3">
      <button type="button" className="btn-outline" onClick={onCancel}>
        Cancel
      </button>
      <button type="submit" className="btn-primary" disabled={formik.isSubmitting}>
        {formik.isSubmitting ? "Saving..." : submitLabel}
      </button>
    </div>
  </>
);

export default FormFooter;
