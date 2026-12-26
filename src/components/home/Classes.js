import React from "react";
import image from "../../assets/images/classes.jpg";
import ClassWeek from "../common/ClassWeek";

const Classes = () => (
  <section id="classes" className="bg-mat py-16 md:py-24">
    <div className="container grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
      <img
        src={image}
        alt="Shito Ryu karate poster with a fighter in a high side kick"
        width="750"
        height="1000"
        className="mx-auto hidden aspect-[4/5] w-full max-w-md rounded-lg object-cover lg:block"
      />
      <div>
        <h2 className="heading">Classes for kids, teens and adults</h2>
        <p className="lead mb-8">
          We offer a variety of karate classes for different age groups and skill levels. Whether you
          are a beginner or an advanced practitioner, our experienced instructors will guide you on
          your martial arts journey.
        </p>
        <ClassWeek />
      </div>
    </div>
  </section>
);

export default Classes;
