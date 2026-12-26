import React from "react";
import { Helmet } from "react-helmet-async";
import About from "../components/home/About";
import Branches from "../components/home/Branches";
import Classes from "../components/home/Classes";
import Contact from "../components/home/Contact";
import Hero from "../components/home/Hero";
import Instructor from "../components/home/Instructor";
import JoinSteps from "../components/home/JoinSteps";

const Home = () => (
  <>
    <Helmet>
      <title>BYKKC</title>
    </Helmet>
    <Hero />
    <About />
    <Classes />
    <Branches />
    <Instructor />
    <JoinSteps />
    <Contact />
  </>
);

export default Home;
