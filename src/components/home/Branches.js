import React from "react";
import image from "../../assets/images/branches.jpg";

const headOffice = "Narayanganj";
const branches = [
  "Chittagong",
  "Rajshahi",
  "Khulna",
  "Sylhet",
  "Barisal",
  "Rangpur",
  "Mymensingh",
  "Cox's Bazar",
  "Jessore",
  "Comilla",
  "Gazipur",
  "Bogra",
  "Tangail",
];

const Branches = () => (
  <section id="branches" className="relative overflow-hidden bg-black py-16 text-white md:py-24">
    <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
    <div className="container relative grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
      <div>
        <h2 className="heading">Branches across Bangladesh</h2>
        <p className="mt-4 max-w-prose text-lg leading-relaxed text-[#dcdde0]">
          Train with us in {branches.length + 1} locations. Our head office is in {headOffice}.
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3">
        <li className="col-span-full border-b-[3px] border-brand pb-4 text-2xl font-bold">
          {headOffice} <span className="ml-1 text-base font-medium text-[#dcdde0]">Head office</span>
        </li>
        {branches.map((branch) => (
          <li key={branch} className="border-b border-white/25 py-4 text-lg font-medium">
            {branch}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Branches;
