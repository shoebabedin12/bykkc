import { useFormik } from "formik";
import React from "react";
import { toast } from "react-toastify";
import api, { errorMessage } from "../../helpers/api";
import saveLogin from "../../helpers/saveLogin";
import { changePasswordSchema } from "../../validation";
import Field from "../common/Field";
import FormFooter from "../common/FormFooter";
import Modal from "../common/Modal";

const ChangePassword = ({ onClose }) => {
  const formik = useFormik({
    initialValues: { currentPassword: "", newPassword: "" },
    validationSchema: changePasswordSchema,
    onSubmit: async (values, { setStatus }) => {
      setStatus(undefined);
      try {
        const { data } = await api.put("/user/me/password", values);
        saveLogin({ token: data.token });
        toast.success("Password changed. Other devices are logged out.");
        onClose();
      } catch (error) {
        setStatus(errorMessage(error));
      }
    },
  });

  return (
    <Modal title="Change password" onClose={onClose}>
      <form onSubmit={formik.handleSubmit} noValidate>
        <div className="space-y-5">
          <Field
            formik={formik}
            name="currentPassword"
            label="Current password"
            type="password"
            autoComplete="current-password"
          />
          <Field
            formik={formik}
            name="newPassword"
            label="New password"
            type="password"
            autoComplete="new-password"
            hint="At least 8 characters"
          />
        </div>
        <FormFooter formik={formik} submitLabel="Change password" onCancel={onClose} />
      </form>
    </Modal>
  );
};

export default ChangePassword;
