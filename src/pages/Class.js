import React from "react";
import PageHeader from "../components/common/PageHeader";

const classes = [
  {
    title: "Beginner's Class",
    days: "Every Monday and Wednesday",
    time: "6:00 PM - 7:00 PM",
    description:
      "Suitable for beginners with no prior experience. Learn the basics of karate and foundational techniques.",
  },
  {
    title: "Intermediate Class",
    days: "Every Tuesday and Thursday",
    time: "7:00 PM - 8:00 PM",
    description:
      "For students who have completed the beginner's class or have previous karate experience. Build upon your skills and learn more advanced techniques.",
  },
  {
    title: "Advanced Class",
    days: "Every Saturday",
    time: "10:00 AM - 12:00 PM",
    description:
      "An intensive class for experienced karate practitioners. Focus on refining techniques, sparring, and advanced kata.",
  },
];

const Class = () => (
  <div className="container flex-1 py-10 md:py-16">
    <PageHeader title="Karate classes" description="Pick the class that matches your experience." />
    <ul className="border-t border-mat-line">
      {classes.map(({ title, days, time, description }) => (
        <li
          key={title}
          className="grid gap-3 border-b border-mat-line py-8 md:grid-cols-[2fr_3fr] md:gap-10"
        >
          <div>
            <h2 className="text-2xl font-bold">{title}</h2>
            <p className="mt-2 font-medium">{days}</p>
            <p className="font-medium text-brand">{time}</p>
          </div>
          <p className="max-w-prose text-lg leading-relaxed text-ink-soft">{description}</p>
        </li>
      ))}
    </ul>
  </div>
);

export default Class;
