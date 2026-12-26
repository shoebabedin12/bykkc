import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const steps = [
  ["Pay by bKash", "Send your payment to 01686586914 and keep the payment ID."],
  ["Sign up", "Fill in your details, add a photo and enter the payment ID."],
  ["Verify your email", "We email you a 6-digit code. Enter it to confirm your address."],
  ["Start training", "We check the payment and email you when your account is ready."],
];

const JoinSteps = () => {
  const users = useSelector((state) => state.login.userLogin);
  // members have already done this
  if (users) return null;

  return (
    <section id="join" className="bg-mat py-16 md:py-24">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="heading">How to join</h2>
          <Link to="/signup" className="btn-primary">
            Join now
          </Link>
        </div>
        <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, text], index) => (
            <li key={title} className="border-t-[3px] border-ink pt-4">
              <h3 className="text-xl font-bold">
                {index + 1}. {title}
              </h3>
              <p className="mt-2 max-w-xs leading-relaxed text-ink-soft">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default JoinSteps;
