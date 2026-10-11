import { useState } from "react";
import { NavLink } from "react-router-dom";
import Logo from "../assets/Logo.jpg";
import { IoMdClose } from "react-icons/io";
import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from '../store/store'
import { logout } from "../slices/Auth";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { token, user } = useSelector((state: RootState) => state.auth);
  const isAuthenticated=!!user && !!token;
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function logoutHandler() {
    navigate("/home")
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    dispatch(logout());
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-richblack-900/95 shadow-lg shadow-black/10 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <NavLink
          to={`${isAuthenticated? `/home/${user.firstName}-${user.lastName}`:"/home"}`}
          className="flex shrink-0 items-center gap-3 transition-opacity hover:opacity-90"
        >
          <img
            src={Logo}
            alt="CodeForge logo"
            className="h-9 w-9 rounded-lg object-cover ring-1 ring-white/10"
          />

          <span className="text-lg font-bold tracking-tight text-white">
            Code<span className="text-violet-500">Forge</span>
          </span>
        </NavLink>

        {/* when a user goes to problem it should show run and submit button */}

        {/* Desktop Authenticated / Guest */}
        {
          isAuthenticated && token ?
            (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-richblack-800/70 px-2 py-1.5">
                  <img
                    src={user?.image}
                    width={40}
                    height={40}
                    className="h-9 w-9 rounded-full border border-violet-500/30 object-cover"
                  />

                  <div
                    onClick={logoutHandler}
                    className="cursor-pointer rounded-lg px-2.5 py-2 text-sm font-medium text-richblack-300 transition hover:bg-red-500/10 hover:text-red-400"
                  >
                    LogOut
                  </div>
                </div>
              </div>
            )
            :
            (
              <div className="hidden items-center gap-2 md:flex">
                <NavLink
                  to="/login"
                  className="rounded-xl border border-transparent px-4 py-2 text-sm font-medium text-richblack-200 transition-all hover:border-white/10 hover:bg-white/5 hover:text-white"
                >
                  Login
                </NavLink>

                <NavLink
                  to="/sign-in"
                  className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-900/20 transition-all hover:bg-violet-500 hover:shadow-violet-900/30 active:scale-[0.98]"
                >
                  Sign up
                </NavLink>
              </div>
            )
        }

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="rounded-xl border border-white/10 bg-richblack-800/70 p-2.5 text-richblack-300 transition-all hover:border-violet-500/30 hover:bg-richblack-800 hover:text-white md:hidden"
          aria-label="Toggle navigation menu"
        >
          {
            !isMenuOpen ? (
              <div className="flex w-5 flex-col gap-1.5">
                <span className="h-0.5 w-full bg-current" />
                <span className="h-0.5 w-full bg-current" />
                <span className="h-0.5 w-full bg-current" />
              </div>
            ) : (
              <IoMdClose className="h-5 w-5" />
            )
          }
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-white/10 bg-richblack-900 px-4 py-4 shadow-xl shadow-black/20 md:hidden">

          <input
            type="text"
            placeholder="Search problems..."
            className="mb-4 w-full rounded-xl border border-white/10 bg-richblack-800 px-4 py-3 text-sm text-white outline-none transition placeholder:text-richblack-500 focus:border-violet-500/70 focus:ring-2 focus:ring-violet-500/10"
          />

          <div className="flex flex-col gap-2">
            <NavLink
              to="/login"
              onClick={() => setIsMenuOpen(false)}
              className="rounded-xl border border-white/10 px-4 py-2.5 text-center text-sm font-medium text-richblack-200 transition hover:bg-white/5 hover:text-white"
            >
              Login
            </NavLink>

            <NavLink
              to="/sign-in"
              onClick={() => setIsMenuOpen(false)}
              className="rounded-xl bg-violet-600 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-violet-500"
            >
              Sign up
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;