import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import Avatar from "../components/common/Avatar";
import PageHeader from "../components/common/PageHeader";

const Profile = () => {
  const user = useSelector((state) => state.login.userLogin)?.user;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const details = [
    ["Email", user.email],
    ["Email status", user.emailVerified ? "Verified" : "Not verified"],
    ["bKash payment ID", user.paymentID],
  ];

  return (
    <div className="flex-1 bg-mat">
      <div className="container max-w-3xl py-10">
        <PageHeader title="Your profile" />
        <div className="panel">
          <div className="flex flex-col items-start gap-5 border-b border-mat-line p-6 sm:flex-row sm:items-center">
            <Avatar name={user.fullName} src={user.image} className="h-24 w-24 text-3xl" />
            <div className="min-w-0">
              <h2 className="break-words text-2xl font-bold">{user.fullName}</h2>
              <p className="mt-1 capitalize text-ink-soft">{user.role}</p>
            </div>
          </div>
          <dl className="divide-y divide-mat-line px-6">
            {details.map(([label, value]) => (
              <div key={label} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
                <dt className="text-ink-soft">{label}</dt>
                <dd className="break-words font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
};

export default Profile;
