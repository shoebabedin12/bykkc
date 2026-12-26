import React from "react";
import image from "../../assets/images/about.jpg";

const About = () => (
  <section id="about" className="py-16 md:py-24">
    <div className="container grid items-center gap-10 md:grid-cols-2">
      <div>
        <h2 className="heading">About us</h2>
        <p className="lead">
          Bangladesh Young King Karate Center is dedicated to providing high-quality martial arts
          training for students of all ages. We offer a supportive and disciplined environment where
          individuals can learn and grow both physically and mentally.
        </p>
      </div>
      <img
        src={image}
        alt="Drawing of two karate students sparring, one landing a high kick"
        width="450"
        height="300"
        className="mx-auto h-auto w-full max-w-[450px]"
      />
    </div>
  </section>
);

export default About;
