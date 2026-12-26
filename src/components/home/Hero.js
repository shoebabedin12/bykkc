import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import banner from "../../assets/images/karate_banner.png";

const Hero = () => {
  const users = useSelector((state) => state.login.userLogin);

  return (
    <section id="hero" className="relative flex min-h-[32rem] items-center overflow-hidden bg-black md:min-h-[36rem]">
      <img className="absolute inset-0 h-full w-full object-cover object-left opacity-50 md:object-center md:opacity-100" src={banner} alt="" />
      <div className="container relative py-16 text-center text-white">
        <h1 className="mx-auto max-w-2xl text-4xl font-extrabold leading-[1.08] md:text-5xl lg:text-6xl">
          Bangladesh Young King Karate Center
        </h1>
        <p className="mx-auto mt-6 max-w-md text-lg [text-wrap:balance] text-[#dcdde0]">
          Learn discipline, self-defense, and achieve physical fitness.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {users === null && (
            <Link to="/signup" className="btn-primary px-6 py-3">
              Join now
            </Link>
          )}
          <Link to="/class" className="btn border border-white/60 px-6 py-3 text-white hover:bg-white hover:text-ink">
            See class times
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
