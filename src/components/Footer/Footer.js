import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Logo from "../common/Logo";

const linkClass = "underline-offset-4 hover:text-brand hover:underline";

const Footer = () => {
  const users = useSelector((state) => state.login.userLogin);

  return (
    <footer className="border-t border-mat-line bg-white">
      <div className="container flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <Logo />
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-7 gap-y-2 font-medium">
            <li>
              <Link to="/" className={linkClass}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/class" className={linkClass}>
                Classes
              </Link>
            </li>
            <li>
              <Link to={users ? "/profile" : "/signup"} className={linkClass}>
                {users ? "Your profile" : "Sign up"}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="container flex flex-col gap-2 border-t border-mat-line py-5 text-sm text-ink-soft md:flex-row md:justify-between">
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
};

export default Footer;
