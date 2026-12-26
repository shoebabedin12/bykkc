import { useFormik } from "formik";
import React from "react";
import { toast } from "react-toastify";
import api, { errorMessage } from "../../helpers/api";
import { memberSchema } from "../../validation";
import Field from "../common/Field";
import Modal from "../common/Modal";

// Adds a member, or edits one when `member` is given.
const MemberForm = ({ kind, path, member, onClose, onSaved }) => {
  const formik = useFormik({
    initialValues: {
      fullName: member?.fullName || "",
      email: member?.email || "",
      password: "",
      gender: member?.gender || "",
      belt: member?.belt || "",
      dob: member?.dob || "",
      admissionDate: member?.admissionDate || "",
      paymentID: member?.paymentID || "",
    },
    validationSchema: memberSchema(!member),
    onSubmit: async (values, { setStatus }) => {
      setStatus(undefined);
      try {
        const { data } = member
          ? await api.put(`${path}/${member.id}`, values)
          : await api.post(path, values);
        toast.success(member ? "Changes saved" : `${data.fullName} added`);
        onSaved(data);
      } catch (error) {
        setStatus(errorMessage(error)); // a toast would be hidden behind the dialog
      }
    },
  });

  return (
    <Modal title={member ? `Edit ${member.fullName}` : `Add ${kind}`} onClose={onClose}>
      <form onSubmit={formik.handleSubmit} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field formik={formik} name="fullName" label="Full name" type="text" autoComplete="off" />
          <Field formik={formik} name="email" label="Email" type="email" autoComplete="off" />
          <Field
            formik={formik}
            name="password"
            label={member ? "New password" : "Password"}
            type="password"
            autoComplete="new-password"
            hint={member ? "Leave empty to keep the current one" : "At least 8 characters"}
          />
          <div>
            <label htmlFor="gender" className="mb-1.5 block text-sm font-semibold">
              Gender
            </label>
            <select id="gender" className="input" {...formik.getFieldProps("gender")}>
              <option value="">Not set</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other</option>
            </select>
          </div>
          <Field formik={formik} name="belt" label="Belt" type="text" autoComplete="off" />
          <Field formik={formik} name="dob" label="Date of birth" type="date" />
          <Field
            formik={formik}
            name="admissionDate"
            label={kind === "teacher" ? "Joining date" : "Admission date"}
            type="date"
            hint={member ? undefined : "Leave empty for today"}
          />
          {kind === "student" && (
            <Field formik={formik} name="paymentID" label="bKash payment ID" type="text" autoComplete="off" />
          )}
        </div>
        {formik.status && (
          <p role="alert" className="mt-5 font-medium text-brand">
            {formik.status}
          </p>
        )}
        <div className="mt-7 flex justify-end gap-3">
          <button type="button" className="btn-outline" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn-primary" disabled={formik.isSubmitting}>
            {formik.isSubmitting ? "Saving..." : member ? "Save changes" : `Add ${kind}`}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default MemberForm;
