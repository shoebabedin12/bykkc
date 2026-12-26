import { useFormik } from "formik";
import React from "react";
import { toast } from "react-toastify";
import api, { errorMessage } from "../../helpers/api";
import saveLogin from "../../helpers/saveLogin";
import { profileSchema } from "../../validation";
import Field from "../common/Field";
import FormFooter from "../common/FormFooter";
import GenderField from "../common/GenderField";
import Modal from "../common/Modal";
import PhotoField from "../common/PhotoField";

const EditProfile = ({ user, onClose }) => {
  const formik = useFormik({
    initialValues: {
      fullName: user.fullName,
      gender: user.gender || "",
      dob: user.dob || "",
      image: user.image || "",
    },
    validationSchema: profileSchema,
    onSubmit: async (values, { setStatus }) => {
      setStatus(undefined);
      // send the photo only when it is a new one
      const image = values.image === user.image ? "" : values.image;
      try {
        const { data } = await api.put("/user/me", { ...values, image });
        saveLogin({ user: data });
        toast.success("Profile saved");
        onClose();
      } catch (error) {
        setStatus(errorMessage(error));
      }
    },
  });

  return (
    <Modal title="Edit profile" onClose={onClose}>
      <form onSubmit={formik.handleSubmit} noValidate>
        <div className="space-y-5">
          <Field formik={formik} name="fullName" label="Full name" type="text" autoComplete="name" />
          <PhotoField formik={formik} />
          <div className="grid gap-5 sm:grid-cols-2">
            <GenderField formik={formik} />
            <Field formik={formik} name="dob" label="Date of birth" type="date" autoComplete="bday" />
          </div>
        </div>
        <FormFooter formik={formik} submitLabel="Save changes" onCancel={onClose} />
      </form>
    </Modal>
  );
};

export default EditProfile;
