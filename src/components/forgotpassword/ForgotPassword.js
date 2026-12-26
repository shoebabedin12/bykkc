import axios from "axios";
import { useFormik } from "formik";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import useCountdown from "../../helpers/useCountdown";
import { forgotPassword, resetPassword } from "../../validation";
import AuthLayout from "../common/AuthLayout";
import Field from "../common/Field";

const apiKey = process.env.REACT_APP_API_KEY;
const connectionError = "Something went wrong. Check your connection and try again.";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState(""); // set once a code was requested
  const [wait, startWait] = useCountdown();

  const requestCode = async (address) => {
    try {
      const { data } = await axios.post(`${apiKey}/auth/forgot-password`, { email: address });
      if (data.success) {
        setEmail(address);
        startWait(60);
      } else {
        toast.error(data.error);
      }
    } catch (error) {
      toast.error(connectionError);
    }
  };

  const emailForm = useFormik({
    initialValues: { email: "" },
    validationSchema: forgotPassword,
    onSubmit: (values) => requestCode(values.email.trim()),
  });

  const resetForm = useFormik({
    initialValues: { code: "", password: "" },
    validationSchema: resetPassword,
    onSubmit: async ({ code, password }) => {
      try {
        const { data } = await axios.post(`${apiKey}/auth/reset-password`, { email, code, password });
        if (data.success) {
          toast.success("Password changed. Log in with your new password.");
          navigate("/login");
        } else {
          toast.error(data.error);
        }
      } catch (error) {
        toast.error(connectionError);
      }
    },
  });

  if (!email) {
    return (
      <AuthLayout title="Forgot password" description="We will email you a code to set a new password.">
        <form key="email" onSubmit={emailForm.handleSubmit} noValidate className="space-y-5">
          <Field formik={emailForm} name="email" label="Email" type="email" autoComplete="email" />
          <button type="submit" className="btn-primary w-full" disabled={emailForm.isSubmitting}>
            {emailForm.isSubmitting ? "Sending..." : "Send code"}
          </button>
        </form>
        <p className="mt-6">
          <Link to="/login" className="font-semibold text-brand underline underline-offset-4">
            Back to log in
          </Link>
        </p>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Set a new password"
      description={
        <>
          If <strong className="break-all font-semibold text-ink">{email}</strong> has an account, we
          sent a code to it.
        </>
      }
    >
      <form key="reset" onSubmit={resetForm.handleSubmit} noValidate className="space-y-5">
        <Field
          formik={resetForm}
          name="code"
          label="Code from the email"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          hint="The code works for 10 minutes. You can get up to 5 codes a day."
        />
        <Field
          formik={resetForm}
          name="password"
          label="New password"
          type="password"
          autoComplete="new-password"
          hint="At least 8 characters"
        />
        <button type="submit" className="btn-primary w-full" disabled={resetForm.isSubmitting}>
          {resetForm.isSubmitting ? "Saving..." : "Change password"}
        </button>
      </form>
      <button
        type="button"
        className="btn-outline mt-3 w-full"
        onClick={() => requestCode(email)}
        disabled={wait > 0}
      >
        {wait > 0 ? `Send a new code in ${wait}s` : "Send a new code"}
      </button>
      <button
        type="button"
        className="mt-6 font-semibold text-brand underline underline-offset-4"
        onClick={() => setEmail("")}
      >
        Use another email
      </button>
    </AuthLayout>
  );
};

export default ForgotPassword;
