import React from "react";

const GenderField = ({ formik }) => (
  <div>
    <label htmlFor="gender" className="mb-1.5 block text-sm font-semibold">
      Gender
    </label>
    <select id="gender" className="input" {...formik.getFieldProps("gender")}>
      <option value="">Not set</option>
      <option value="female">Female</option>
      <option value="male">Male</option>
      <option value="other">Other</option>
    </select>
  </div>
);

export default GenderField;
