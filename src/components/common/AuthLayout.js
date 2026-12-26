import React from "react";
import { Helmet } from "react-helmet-async";
import photo from "../../assets/images/branches.jpg";

const AuthLayout = ({ title, description, children }) => (
  <div className="grid flex-1 lg:grid-cols-2">
    <Helmet>
      <title>{`${title} | BYKKC`}</title>
    </Helmet>
    <div className="relative hidden overflow-hidden bg-black lg:block">
      <img src={photo} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <p className="absolute bottom-12 left-12 right-12 text-3xl font-bold leading-tight text-white [font-stretch:112%]">
        Bangladesh Young King Karate Center
      </p>
    </div>
    <div className="flex items-center justify-center px-4 py-12 sm:px-8">
      <div className="w-full max-w-md">
        <h1 className="heading">{title}</h1>
        <p className="mb-8 mt-2 text-ink-soft">{description}</p>
        {children}
      </div>
    </div>
  </div>
);

export default AuthLayout;
