import axios from "axios";
import { useFormik } from "formik";
import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { emailVerify } from "../../validation";
import AuthLayout from "../common/AuthLayout";
import Field from "../common/Field";

const VerifyOtp = () => {
  const navigate = useNavigate();
  const apiKey = process.env.REACT_APP_API_KEY;
  // read once, because it is removed from storage after a successful check
  const [email] = useState(() => JSON.parse(localStorage.getItem("User Email")));

  const verify = async ({ randomOtp }) => {
    try {
      const { data } = await axios.post(`${apiKey}/auth/email-verification`, {
        email,
        randomOtp: randomOtp.trim(),
      });

      if (data.success) {
        toast.success("Email verified. You can log in now.");
        localStorage.removeItem("User Email");
        navigate("/login");
      } else {
        toast.error("That code is not correct. Check the email and try again.");
      }
    } catch (error) {
      toast.error("Could not verify the code. Check your connection and try again.");
    }
  };

  const formik = useFormik({
    initialValues: { randomOtp: "" },
    validationSchema: emailVerify,
    onSubmit: verify,
  });

  if (!email) {
    return <Navigate to="/login" replace />;
  }

  return (
    <AuthLayout
      title="Verify your email"
      description={
        <>
          We sent a code to <strong className="break-all font-semibold text-ink">{email}</strong>.
        </>
      }
    >
      <form onSubmit={formik.handleSubmit} noValidate className="space-y-5">
        <Field
          formik={formik}
          name="randomOtp"
          label="Verification code"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          hint="If you can’t find the email, check your spam folder."
        />
        <button type="submit" className="btn-primary w-full" disabled={formik.isSubmitting}>
          {formik.isSubmitting ? "Verifying..." : "Verify account"}
        </button>
      </form>
    </AuthLayout>
  );
};

export default VerifyOtp;
