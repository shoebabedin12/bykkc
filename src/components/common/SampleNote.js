import React from "react";

// Shown on pages that still use hard-coded rows instead of the database.
const SampleNote = ({ children }) => (
  <p className="mb-6 rounded-md border border-[#e6cf8f] bg-[#fff8e4] px-4 py-3 text-sm text-[#5c4708]">
    <strong className="font-semibold">Sample data.</strong> {children}
  </p>
);

export default SampleNote;
