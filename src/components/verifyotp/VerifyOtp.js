import axios from "axios";
import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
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

  const [wait, setWait] = useState(0);
  const [resending, setResending] = useState(false);

  useEffect(() => {
    if (wait === 0) return undefined;
    const timer = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  const resend = async () => {
    setResending(true);
    try {
      const { data } = await axios.post(`${apiKey}/auth/resend-otp`, { email });
      if (data.success) {
        toast.success(data.message);
        setWait(60);
      } else {
        toast.error(data.error);
      }
    } catch (error) {
      toast.error("Could not send a new code. Check your connection and try again.");
    }
    setResending(false);
  };

  const verify = async ({ randomOtp }) => {
    try {
      const { data } = await axios.post(`${apiKey}/auth/email-verification`, {
        email,
        randomOtp: randomOtp.trim(),
      });

      if (data.success) {
        toast.success("Email verified. We will email you when your payment is approved.");
        localStorage.removeItem("User Email");
        navigate("/login");
      } else {
        toast.error(data.error);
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
          hint="The code has 6 digits and works for 10 minutes. Check your spam folder if you can’t find it."
        />
        <button type="submit" className="btn-primary w-full" disabled={formik.isSubmitting}>
          {formik.isSubmitting ? "Verifying..." : "Verify account"}
        </button>
      </form>
      <button
        type="button"
        className="btn-outline mt-3 w-full"
        onClick={resend}
        disabled={resending || wait > 0}
      >
        {wait > 0 ? `Send a new code in ${wait}s` : "Send a new code"}
      </button>
    </AuthLayout>
  );
};

export default VerifyOtp;
