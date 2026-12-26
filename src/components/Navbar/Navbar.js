import { useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { LoginUser } from "../../features/users/userSlice";
import Avatar from "../common/Avatar";
import Logo from "../common/Logo";

const links = [
  { to: "/", label: "Home" },
  { to: "/class", label: "Classes" },
  { to: "/total-students", label: "Students", roles: ["admin", "teacher"] },
  { to: "/total-teachers", label: "Teachers", roles: ["admin"] },
  { to: "/attendance", label: "Attendance", roles: ["admin", "teacher"] },
  { to: "/my-attendance", label: "Attendance", roles: ["student"] },
];

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [menu, setMenu] = useState(false);
  const user = useSelector((state) => state.login.userLogin)?.user;

  const visibleLinks = links.filter(({ roles }) => !roles || roles.includes(user?.role));
  const closeMenu = () => setMenu(false);

  const handleLogout = () => {
    localStorage.removeItem("User");
    dispatch(LoginUser(null));
    closeMenu();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-20 border-b border-mat-line bg-white">
      <div className="container flex h-16 items-center justify-between gap-6">
        <Logo onClick={closeMenu} />

        <nav aria-label="Main" className="hidden h-full lg:block">
          <ul className="flex h-full items-center gap-8">
            {visibleLinks.map(({ to, label }) => (
              <li key={to} className="h-full">
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `flex h-full items-center border-b-[3px] pt-[3px] font-medium transition-colors ${
                      isActive ? "border-brand text-ink" : "border-transparent text-ink-soft hover:text-ink"
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <>
              <Link to="/profile" className="flex items-center gap-2.5 font-medium hover:text-brand">
                <Avatar name={user.fullName} src={user.image} className="h-9 w-9 text-sm" />
                <span className="max-w-[12rem] truncate">{user.fullName}</span>
              </Link>
              <button type="button" className="btn-outline px-4 py-2" onClick={handleLogout}>
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-2 font-semibold hover:text-brand">
                Log in
              </Link>
              <Link to="/signup" className="btn-primary px-4 py-2">
                Sign up
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="-mr-2 p-2 lg:hidden"
          onClick={() => setMenu(!menu)}
          aria-expanded={menu}
          aria-controls="mobile-menu"
          aria-label={menu ? "Close menu" : "Open menu"}
        >
          {menu ? <HiOutlineX className="h-7 w-7" /> : <HiOutlineMenu className="h-7 w-7" />}
        </button>
      </div>

      {menu && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute left-0 top-full h-[calc(100vh-4rem)] w-full overflow-y-auto bg-white lg:hidden"
        >
          <div className="container flex flex-col py-4">
            {visibleLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `border-b border-mat-line py-4 text-lg font-semibold ${isActive ? "text-brand" : ""}`
                }
              >
                {label}
              </NavLink>
            ))}
            {user ? (
              <>
                <Link
                  to="/profile"
                  onClick={closeMenu}
                  className="flex items-center gap-3 border-b border-mat-line py-4 text-lg font-semibold"
                >
                  <Avatar name={user.fullName} src={user.image} className="h-9 w-9 text-sm" />
                  <span className="truncate">{user.fullName}</span>
                </Link>
                <button type="button" className="btn-outline mt-6" onClick={handleLogout}>
                  Log out
                </button>
              </>
            ) : (
              <div className="mt-6 grid grid-cols-2 gap-3">
                <Link to="/login" onClick={closeMenu} className="btn-outline">
                  Log in
                </Link>
                <Link to="/signup" onClick={closeMenu} className="btn-primary">
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
