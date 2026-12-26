import React from "react";

const Contact = () => (
  <section id="contact" className="bg-brand py-16 text-white">
    <div className="container grid items-center gap-8 md:grid-cols-2">
      <div>
        <h2 className="heading">Contact us</h2>
        <p className="mt-4 max-w-prose text-lg leading-relaxed">
          If you have any questions or would like to inquire about our classes, call or email us.
        </p>
      </div>
      <div className="flex flex-col gap-3 text-xl font-bold md:items-end md:text-2xl">
        <a href="tel:+11234567890" className="underline-offset-4 hover:underline focus-visible:outline-white">
          (123) 456-7890
        </a>
        <a
          href="mailto:info@karateschool.com"
          className="break-all underline-offset-4 hover:underline focus-visible:outline-white"
        >
          info@karateschool.com
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
