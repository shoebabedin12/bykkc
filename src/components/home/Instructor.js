import React from "react";
import Avatar from "../common/Avatar";

const instructors = [
  { name: "John Smith", rank: "5th Dan Black Belt" },
  { name: "Jane Doe", rank: "4th Dan Black Belt" },
  { name: "Mike Johnson", rank: "3rd Dan Black Belt" },
];

const Instructor = () => (
  <section id="instructors" className="py-16 md:py-24">
    <div className="container">
      <h2 className="heading">Instructors</h2>
      <p className="lead">
        Our instructors are highly trained and dedicated to helping students reach their full
        potential. They have years of experience and are passionate about teaching martial arts.
      </p>
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {instructors.map(({ name, rank }) => (
          <li key={name} className="panel flex items-center gap-4 p-5">
            <Avatar name={name} className="h-14 w-14 text-lg" />
            <div>
              <p className="text-lg font-semibold">{name}</p>
              <p className="text-ink-soft">{rank}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Instructor;
