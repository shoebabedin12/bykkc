import React from "react";
import { useSelector } from "react-redux";
import { Link, Navigate, Outlet, useLocation } from "react-router-dom";

// Hides pages from people who should not see them. The backend must still
// check every request, because anything in the browser can be changed.
const RequireAuth = ({ roles }) => {
  const location = useLocation();
  const user = useSelector((state) => state.login.userLogin)?.user;

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (roles && !roles.includes(user.role)) {
    return (
      <div className="container flex flex-1 flex-col items-center justify-center py-24 text-center">
        <h1 className="heading">You don’t have access to this page</h1>
        <p className="mt-3 text-lg text-ink-soft">
          Your account is a {user.role} account. Ask an admin if you need access.
        </p>
        <Link to="/" className="btn-primary mt-8">
          Go to home page
        </Link>
      </div>
    );
  }

  return <Outlet />;
};

export default RequireAuth;
