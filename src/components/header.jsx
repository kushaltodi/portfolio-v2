import { useState } from "react";
import menuIcon from "../assets/svg/ham-menu.svg";
import menuCloseIcon from "../assets/svg/ham-menu-close.svg";
import profilePic from "../assets/kushal-todi.png";

const sections = ["Home", "About", "Projects", "Contact"];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="header__content">
        <a className="header__logo-container" href="#home" onClick={close}>
          <div className="header__logo-img-cont">
            <img src={profilePic} alt="" className="header__logo-img" />
          </div>
          <span className="header__logo-sub">Kushal Todi</span>
        </a>
        <nav className="header__links" aria-label="Main">
          {sections.map(label => (
            <a key={label} href={"#" + label.toLowerCase()} className="header__link">{label}</a>
          ))}
        </nav>
        <button className="header__main-ham-menu-cont" onClick={() => setOpen(!open)}
          aria-expanded={open} aria-controls="mobile-menu" aria-label="Navigation menu">
          <img src={open ? menuCloseIcon : menuIcon} alt="" className="header__main-ham-menu" />
        </button>
      </div>
      <nav id="mobile-menu" hidden={!open} aria-label="Mobile" className={open ? "header__sm-menu header__sm-menu--active" : "header__sm-menu"}>
        {sections.map(label => (
          <div key={label} className="header__sm-menu-link">
            <a href={"#" + label.toLowerCase()} onClick={close}>{label}</a>
          </div>
        ))}
      </nav>
    </header>
  );
}
