import { NavLink } from "react-router";
import style from "./pages.module.scss";

export function Navagation() {
  return (
    <nav className={style.nav}>
      <ul>
        <li>
          <NavLink to="/" end className={({ isActive }) => (isActive ? style.active : undefined)}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/concepts" className={({ isActive }) => (isActive ? style.active : undefined)}>
            Koncepter
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={({ isActive }) => (isActive ? style.active : undefined)}>
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/contactsus" className={({ isActive }) => (isActive ? style.active : undefined)}>
            Kontakt os
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
