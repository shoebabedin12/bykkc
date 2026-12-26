import React from "react";
import { Link } from "react-router-dom";
import image from "../../assets/images/classes.jpg";

const groups = ["Kids Karate", "Teen Karate", "Adult Karate"];

const Classes = () => (
  <section id="classes" className="bg-mat py-16 md:py-24">
    <div className="container grid items-center gap-10 md:grid-cols-2 lg:gap-16">
      <img
        src={image}
        alt="Shito Ryu karate poster with a fighter in a high side kick"
        width="750"
        height="1000"
        className="mx-auto aspect-[4/5] w-full max-w-md rounded-lg object-cover"
      />
      <div>
        <h2 className="heading">Classes for every age</h2>
        <p className="lead">
          We offer a variety of karate classes for different age groups and skill levels. Whether you
          are a beginner or an advanced practitioner, our experienced instructors will guide you on
          your martial arts journey.
        </p>
        <ul className="mt-8 border-t border-[#c9cace]">
          {groups.map((group) => (
            <li key={group} className="border-b border-[#c9cace] py-4 text-xl font-semibold">
              {group}
            </li>
          ))}
        </ul>
        <Link to="/class" className="btn-primary mt-8">
          See class times
        </Link>
      </div>
    </div>
  </section>
);

export default Classes;
