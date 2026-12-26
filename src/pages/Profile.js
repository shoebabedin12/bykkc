import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import Avatar from "../components/common/Avatar";
import PageHeader from "../components/common/PageHeader";
import ChangePassword from "../components/profile/ChangePassword";
import EditProfile from "../components/profile/EditProfile";
import api, { errorMessage } from "../helpers/api";
import { formatDate } from "../helpers/date";
import saveLogin from "../helpers/saveLogin";

const Profile = () => {
  const user = useSelector((state) => state.login.userLogin)?.user;
  const [loaded, setLoaded] = useState(false);
  const [dialog, setDialog] = useState(null); // "edit" or "password"

  // the saved login can be days old, so get the current details
  useEffect(() => {
    let active = true;
    api
      .get("/user/me")
      .then(({ data }) => {
        if (!active) return;
        saveLogin({ user: data });
        setLoaded(true);
      })
      .catch((error) => active && toast.error(errorMessage(error)));
    return () => {
      active = false;
    };
  }, []);

  // logging out clears the user just before this page closes
  if (!user) return null;

  const isStudent = user.role === "student";
  const details = [
    ["Email", user.email],
    ["Gender", user.gender && user.gender[0].toUpperCase() + user.gender.slice(1)],
    ["Date of birth", user.dob && formatDate(user.dob)],
    ["Belt", user.belt],
    [isStudent ? "Admission date" : "Joining date", user.admissionDate && formatDate(user.admissionDate)],
    ...(isStudent ? [["bKash payment ID", user.paymentID]] : []),
  ];
  const closeDialog = () => setDialog(null);

  return (
    <div className="flex-1 bg-mat">
      <div className="container max-w-3xl py-10">
        <PageHeader title="Your profile">
          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn-outline" onClick={() => setDialog("password")}>
              Change password
            </button>
            <button type="button" className="btn-primary" onClick={() => setDialog("edit")} disabled={!loaded}>
              Edit profile
            </button>
          </div>
        </PageHeader>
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
                <dd className="break-words font-medium">{value || "–"}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="mt-4 text-sm text-ink-soft">
          {isStudent
            ? "Ask an admin to change your email, belt, admission date or payment ID."
            : "Ask an admin to change your email, belt or joining date."}
        </p>
      </div>

      {dialog === "edit" && <EditProfile user={user} onClose={closeDialog} />}
      {dialog === "password" && <ChangePassword onClose={closeDialog} />}
    </div>
  );
};

export default Profile;
