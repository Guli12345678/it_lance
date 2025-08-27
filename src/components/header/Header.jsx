import React from "react";
import "./Header.scss";
import { LINKS } from "../../static";
import logo from "../../../assets/logo.png";
export const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <nav className="navbar">
          <img src={logo} alt="" />
          <ul className="navbar__collection">
            {LINKS?.map((item, index) => {
              return (
                <li key={index}>
                  <a href="#">{item}</a>
                </li>
              );
              <button>Отправить заявку</button>;
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
