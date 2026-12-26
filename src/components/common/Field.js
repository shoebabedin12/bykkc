import React, { useState } from "react";
import { HiOutlineEye, HiOutlineEyeOff } from "react-icons/hi";

// Labelled text input wired to a formik instance.
const Field = ({ formik, name, label, hint, type, ...props }) => {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";
  const error = formik.touched[name] && formik.errors[name];
  const describedBy = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ");

  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      <div className="relative">
        <input
          id={name}
          type={isPassword && visible ? "text" : type}
          className={`input ${error ? "border-brand" : ""} ${isPassword ? "pr-12" : ""}`}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          {...formik.getFieldProps(name)}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-ink-soft hover:text-ink"
            aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
            onClick={() => setVisible(!visible)}
          >
            {visible ? <HiOutlineEyeOff className="h-5 w-5" /> : <HiOutlineEye className="h-5 w-5" />}
          </button>
        )}
      </div>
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
