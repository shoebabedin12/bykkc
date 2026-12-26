import { useFormik } from "formik";
import React from "react";
import { toast } from "react-toastify";
import api, { errorMessage } from "../../helpers/api";
import { memberSchema } from "../../validation";
import Field from "../common/Field";
import FormFooter from "../common/FormFooter";
import GenderField from "../common/GenderField";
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
        setStatus(errorMessage(error));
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
          <GenderField formik={formik} />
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
        <FormFooter
          formik={formik}
          submitLabel={member ? "Save changes" : `Add ${kind}`}
          onCancel={onClose}
        />
      </form>
    </Modal>
  );
};

export default MemberForm;
