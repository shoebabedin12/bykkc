import axios from "axios";
import { useFormik } from "formik";
import React from "react";
import { HiOutlineCamera } from "react-icons/hi";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import resizePhoto from "../../helpers/resizePhoto";
import { signup } from "../../validation";
import AuthLayout from "../common/AuthLayout";
import Field from "../common/Field";

const Signup = () => {
  const navigate = useNavigate();
  const apiKey = process.env.REACT_APP_API_KEY;

  const registration = async (values) => {
    try {
      const { data } = await axios.post(`${apiKey}/auth/registration`, values);

      if (data.success) {
        toast.success(data.message);
        localStorage.setItem("User Email", JSON.stringify(data.email));
        navigate("/verify");
      } else {
        toast.error(data.error);
      }
    } catch (error) {
      toast.error("Could not sign up. Check your connection and try again.");
    }
  };

  const formik = useFormik({
    initialValues: { fullName: "", email: "", password: "", image: "", paymentID: "" },
    validationSchema: signup,
    onSubmit: registration,
  });

  const handlePhoto = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const input = e.target;
    try {
      formik.setFieldValue("image", await resizePhoto(file));
    } catch (error) {
      input.value = "";
      toast.error("This photo could not be opened. Please choose a JPG or PNG photo.");
    }
  };

  const { image } = formik.values;
  const imageError = formik.touched.image && formik.errors.image;

  return (
    <AuthLayout title="Sign up" description="We will email you a code, then check your payment before you can log in.">
      <form onSubmit={formik.handleSubmit} noValidate className="space-y-5">
        <Field formik={formik} name="fullName" label="Full name" type="text" autoComplete="name" />
        <Field formik={formik} name="email" label="Email" type="email" autoComplete="email" />
        <Field
          formik={formik}
          name="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          hint="At least 8 characters"
        />

        <div>
          <p className="mb-1.5 text-sm font-semibold">Profile photo</p>
          <label className="flex cursor-pointer items-center gap-4 rounded-md border border-dashed border-[#8b8c93] p-3 focus-within:border-brand focus-within:ring-1 focus-within:ring-brand hover:border-ink">
            {image ? (
              <img src={image} alt="Your selected profile" className="h-14 w-14 rounded-full object-cover" />
            ) : (
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-mat">
                <HiOutlineCamera className="h-6 w-6" aria-hidden="true" />
              </span>
            )}
            <span>
              <span className="block font-semibold">{image ? "Change photo" : "Choose a photo"}</span>
              <span className="block text-sm text-ink-soft">JPG or PNG</span>
            </span>
            <input
              type="file"
              name="image"
              accept="image/*"
              className="sr-only"
              onChange={handlePhoto}
              aria-describedby={imageError ? "image-error" : undefined}
            />
          </label>
          {imageError && (
            <p id="image-error" className="mt-1.5 text-sm font-medium text-brand">
              {imageError}
            </p>
          )}
        </div>

        <Field
          formik={formik}
          name="paymentID"
          label="bKash payment ID"
          type="text"
          autoComplete="off"
          hint="Send your payment to bKash number 01686586914, then enter the payment ID here."
        />

        <button type="submit" className="btn-primary w-full" disabled={formik.isSubmitting}>
          {formik.isSubmitting ? "Signing up..." : "Sign up"}
        </button>
      </form>
      <p className="mt-6 text-ink-soft">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-brand underline underline-offset-4">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Signup;
