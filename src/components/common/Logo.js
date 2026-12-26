import React from "react";
import { Link } from "react-router-dom";

const Logo = ({ onClick }) => (
  <Link to="/" onClick={onClick} className="flex items-center gap-2.5 text-xl font-extrabold">
    <img src="/android-chrome-192x192.png" alt="" width="40" height="40" className="h-10 w-10 rounded-full" />
    BYKKC
  </Link>
);

export default Logo;
