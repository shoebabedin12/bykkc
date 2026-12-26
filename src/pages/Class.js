import React from "react";
import ClassWeek from "../components/common/ClassWeek";
import PageHeader from "../components/common/PageHeader";
import classes from "../data/classes";
import { dayNames, formatTime } from "../helpers/schedule";

const Class = () => (
  <div className="container flex-1 py-10 md:py-16">
    <PageHeader title="Karate classes" description="Pick a day to see what’s on, or compare the classes below." />
    <ClassWeek />
    <h2 className="mb-4 mt-14 text-2xl font-bold">All classes</h2>
    <ul className="border-t border-mat-line">
      {classes.map(({ title, days, start, end, description }) => (
        <li
          key={title}
          className="grid gap-3 border-b border-mat-line py-8 md:grid-cols-[2fr_3fr] md:gap-10"
        >
          <div>
            <h3 className="text-2xl font-bold">{title}</h3>
            <p className="mt-2 font-medium">Every {days.map((day) => dayNames[day]).join(" and ")}</p>
            <p className="font-medium text-brand">
              {formatTime(start)} – {formatTime(end)}
            </p>
          </div>
          <p className="max-w-prose text-lg leading-relaxed text-ink-soft">{description}</p>
        </li>
      ))}
    </ul>
  </div>
);

export default Class;
