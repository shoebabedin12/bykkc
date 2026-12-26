import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import banner from "../../assets/images/karate_banner.png";
import { describeDay, formatTime, nextClass } from "../../helpers/schedule";

const Hero = () => {
  const users = useSelector((state) => state.login.userLogin);
  const [next] = useState(() => nextClass());

  return (
    // the header is see-through here, so the photo starts behind it
    <section
      id="hero"
      className="relative -mt-16 flex min-h-[38rem] flex-col overflow-hidden bg-black pt-16 md:min-h-[44rem]"
    >
      {/* Wide screens get two halves, so a fighter stands on each side of the title.
          Smaller ones have no room for that and get one darker photo behind the text. */}
      <div className="absolute inset-0 flex animate-settle opacity-50 xl:-inset-x-[120px] xl:opacity-100 2xl:inset-x-0">
        <img className="h-full w-full object-cover object-left xl:w-1/2" src={banner} alt="" />
        <img className="hidden h-full w-1/2 object-cover object-right xl:block" src={banner} alt="" />
      </div>
      <div className="container relative flex flex-1 flex-col items-center justify-center py-16 text-center text-white">
        <h1 className="max-w-2xl animate-rise text-4xl font-extrabold leading-[1.08] md:text-5xl lg:text-6xl">
          Bangladesh Young King Karate Center
        </h1>
        <p className="mt-6 max-w-md animate-rise text-lg text-[#dcdde0] [animation-delay:120ms] [text-wrap:balance]">
          Learn discipline, self-defense, and achieve physical fitness.
        </p>
        <div className="mt-8 flex animate-rise flex-wrap justify-center gap-3 [animation-delay:240ms]">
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
      {next && (
        <Link
          to="/class"
          className="group relative border-t border-white/20 bg-black/60 text-white transition-colors hover:bg-brand focus-visible:-outline-offset-4 focus-visible:outline-white"
        >
          <p className="container flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 py-4 text-center">
            <span className="text-[#dcdde0] group-hover:text-white">
              {next.running ? "On now" : "Next class"}
            </span>
            <span className="text-lg font-semibold">{next.title}</span>
            <span className="tabular-nums">
              {next.running ? `until ${formatTime(next.end)}` : `${describeDay(next)} at ${formatTime(next.start)}`}
            </span>
          </p>
        </Link>
      )}
    </section>
  );
};

export default Hero;
