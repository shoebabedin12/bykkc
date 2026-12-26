import React, { useEffect, useRef, useState } from "react";
import { branches, mapSize, outline } from "../../data/branches";

const headOffice = branches.find((branch) => branch.headOffice);

const Branches = () => {
  const [active, setActive] = useState(headOffice.name);
  const [seen, setSeen] = useState(false);
  const map = useRef(null);
  const current = branches.find(({ name }) => name === active);
  // keep the label inside the map for cities near the right edge
  const labelLeft = current.x > mapSize.width * 0.6;

  // the pins drop in when the map first scrolls into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold: 0.25 }
    );
    observer.observe(map.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="branches" className="bg-ink py-16 text-white md:py-24">
      <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="heading">Branches across Bangladesh</h2>
          <p className="mt-4 max-w-prose text-lg leading-relaxed text-[#dcdde0]">
            Train with us in {branches.length} locations. Our head office is in {headOffice.name}.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 sm:grid-cols-3">
            {branches.map(({ name, headOffice: isHead }) => (
              <li key={name}>
                <button
                  type="button"
                  aria-pressed={name === active}
                  onMouseEnter={() => setActive(name)}
                  onFocus={() => setActive(name)}
                  onClick={() => setActive(name)}
                  className={`w-full border-b-2 py-3 text-left text-lg font-medium transition-colors focus-visible:outline-white ${
                    name === active ? "border-brand text-white" : "border-white/15 text-[#c4c5ca]"
                  }`}
                >
                  {name}
                  {isHead && <span className="block text-sm font-normal text-[#c4c5ca]">Head office</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <svg
          ref={map}
          viewBox={`0 0 ${mapSize.width} ${mapSize.height}`}
          role="img"
          aria-label={`Map of Bangladesh with ${branches.length} branches. ${active} is highlighted.`}
          className="mx-auto h-auto w-full max-w-md"
        >
          <path d={outline} fill="#26272b" stroke="#5b5c63" strokeWidth="1" strokeLinejoin="round" />
          {branches.map(({ name, x, y }, index) => (
            <g
              key={name}
              onMouseEnter={() => setActive(name)}
              onClick={() => setActive(name)}
              className={`cursor-pointer ${seen ? "animate-pin" : "opacity-0"}`}
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <circle cx={x} cy={y} r="16" fill="transparent" />
              <circle
                cx={x}
                cy={y}
                r="6"
                className={`transition-all duration-200 ${name === active ? "fill-brand stroke-white" : "fill-white"}`}
                strokeWidth="3"
                style={{ transformOrigin: `${x}px ${y}px`, transform: name === active ? "scale(1.5)" : "none" }}
              />
            </g>
          ))}
          {seen && (
            <text
              key={active}
              x={current.x + (labelLeft ? -18 : 18)}
              y={current.y + 6}
              textAnchor={labelLeft ? "end" : "start"}
              className="pointer-events-none animate-appear fill-white text-[19px] font-bold"
              stroke="#141416"
              strokeWidth="6"
              paintOrder="stroke"
            >
              {active}
            </text>
          )}
        </svg>
      </div>
    </section>
  );
};

export default Branches;
