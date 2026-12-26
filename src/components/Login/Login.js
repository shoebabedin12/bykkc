import axios from "axios";
import { useFormik } from "formik";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { LoginUser } from "../../features/users/userSlice";
import { login } from "../../validation";
import AuthLayout from "../common/AuthLayout";
import Field from "../common/Field";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const apiKey = process.env.REACT_APP_API_KEY;

  const [notice, setNotice] = useState("");

  const signin = async (values) => {
    setNotice("");
    try {
      const { data } = await axios.post(`${apiKey}/auth/login`, values);

      if (data.otp) {
        toast.info(data.otp);
        localStorage.setItem("User Email", JSON.stringify(data.email));
        navigate("/verify");
      } else if (data.pending) {
        setNotice(data.pending);
      } else if (data.success) {
        toast.success("You are logged in");
        localStorage.setItem("User", JSON.stringify(data));
        dispatch(LoginUser(data));
        navigate(location.state?.from || "/");
      } else {
        toast.error(data.error);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.error || "Could not log in. Check your connection and try again."
      );
    }
  };

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: login,
    onSubmit: signin,
  });

  return (
    <AuthLayout title="Log in" description="Use the email and password you signed up with.">
      <form onSubmit={formik.handleSubmit} noValidate className="space-y-5">
        <Field formik={formik} name="email" label="Email" type="email" autoComplete="email" />
        <Field
          formik={formik}
          name="password"
          label="Password"
          type="password"
          autoComplete="current-password"
        />
        {notice && (
          <p role="status" className="rounded-md border border-[#e6cf8f] bg-[#fff8e4] px-4 py-3 text-[#5c4708]">
            {notice}
          </p>
        )}
        <button type="submit" className="btn-primary w-full" disabled={formik.isSubmitting}>
          {formik.isSubmitting ? "Logging in..." : "Log in"}
        </button>
      </form>
      <p className="mt-6">
        <Link to="/forgot-password" className="font-semibold text-brand underline underline-offset-4">
          Forgot password?
        </Link>
      </p>
      <p className="mt-3 text-ink-soft">
        New to BYKKC?{" "}
        <Link to="/signup" className="font-semibold text-brand underline underline-offset-4">
          Sign up
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Login;
