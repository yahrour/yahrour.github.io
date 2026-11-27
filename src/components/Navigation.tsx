import { NavLink } from "react-router";
import ThemeToggle from "./ThemeToggle";

export default function Navigation() {
  return (
    <nav className="border-bcolor relative w-full border-b pb-4 max-sm:pb-3">
      <ul className="text-secondary mx-auto flex max-w-xl flex-wrap items-center justify-center gap-x-20 gap-y-2 max-md:gap-x-12 max-sm:gap-x-4 max-[360px]:flex-nowrap max-[360px]:gap-x-3">
        <li>
          <NavLink
            to={"/"}
            className={({ isActive }) =>
              `inline-block -mx-2 cursor-pointer px-2 py-1 font-medium transition-colors duration-300 ${
                isActive
                  ? "text-black dark:text-white"
                  : "text-secondary hover:text-black dark:hover:text-white"
              }`
            }
          >
            home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/projects"
            className={({ isActive }) =>
              `inline-block -mx-2 cursor-pointer px-2 py-1 font-medium transition-colors duration-300 ${
                isActive
                  ? "text-black dark:text-white"
                  : "text-secondary hover:text-black dark:hover:text-white"
              }`
            }
          >
            projects
          </NavLink>
        </li>
        <li>
          <NavLink
            to={"/skills"}
            className={({ isActive }) =>
              `inline-block -mx-2 cursor-pointer px-2 py-1 font-medium transition-colors duration-300 ${
                isActive
                  ? "text-black dark:text-white"
                  : "text-secondary hover:text-black dark:hover:text-white"
              }`
            }
          >
            skills
          </NavLink>
        </li>
        <li>
          <NavLink
            to={"/contact"}
            className={({ isActive }) =>
              `inline-block -mx-2 cursor-pointer px-2 py-1 font-medium transition-colors duration-300 ${
                isActive
                  ? "text-black dark:text-white"
                  : "text-secondary hover:text-black dark:hover:text-white"
              }`
            }
          >
            contact
          </NavLink>
        </li>
      </ul>
      <div className="absolute top-1/2 right-0 -translate-y-1/2 max-[360px]:static max-[360px]:mt-2 max-[360px]:flex max-[360px]:translate-y-0 max-[360px]:justify-center">
        <ThemeToggle />
      </div>
    </nav>
  );
}
