import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const NoPage = () => (
  <div className="container flex flex-1 flex-col items-center justify-center py-24 text-center">
    <Helmet>
      <title>Page not found | BYKKC</title>
    </Helmet>
    <h1 className="heading">Page not found</h1>
    <p className="mt-3 text-lg text-ink-soft">This address doesn’t match any page on our site.</p>
    <Link to="/" className="btn-primary mt-8">
      Go to home page
    </Link>
  </div>
);

export default NoPage;
