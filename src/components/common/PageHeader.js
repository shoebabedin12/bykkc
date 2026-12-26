import React from "react";
import { Helmet } from "react-helmet-async";

const PageHeader = ({ title, description, children }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
    <Helmet>
      <title>{`${title} | BYKKC`}</title>
    </Helmet>
    <div>
      <h1 className="heading">{title}</h1>
      {description && <p className="mt-2 max-w-prose text-ink-soft">{description}</p>}
    </div>
    {children}
  </div>
);

export default PageHeader;
