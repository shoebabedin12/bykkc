const Footer = () => (
  <footer className="border-t border-mat-line bg-white">
    <div className="container flex flex-col gap-2 py-6 text-sm text-ink-soft md:flex-row md:justify-between">
      <p>
        &copy; {new Date().getFullYear()} Bangladesh Young King Karate Center. All rights reserved.
      </p>
      <p>
        Website developed by{" "}
        <a
          href="https://shoebabedin.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-ink underline underline-offset-4 hover:text-brand"
        >
          MD. Shoeb Abedin
        </a>
      </p>
    </div>
  </footer>
);

export default Footer;
