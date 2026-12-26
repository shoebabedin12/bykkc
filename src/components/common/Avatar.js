import React from "react";

const Avatar = ({ name = "", src, className = "h-10 w-10 text-sm" }) => {
  if (src) {
    return <img src={src} alt="" className={`shrink-0 rounded-full object-cover ${className}`} />;
  }
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-ink font-semibold text-white ${className}`}
    >
      {initials}
    </span>
  );
};

export default Avatar;
