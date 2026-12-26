import React from "react";

// Labelled text input wired to a formik instance.
const Field = ({ formik, name, label, hint, ...props }) => {
  const error = formik.touched[name] && formik.errors[name];
  const describedBy = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ");

  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      <input
        id={name}
        className={`input ${error ? "border-brand" : ""}`}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy || undefined}
        {...formik.getFieldProps(name)}
        {...props}
      />
      {hint && (
        <p id={`${name}-hint`} className="mt-1.5 text-sm text-ink-soft">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm font-medium text-brand">
          {error}
        </p>
      )}
    </div>
  );
};

export default Field;
