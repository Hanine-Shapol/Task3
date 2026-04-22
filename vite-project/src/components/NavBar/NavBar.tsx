import { useState } from "react";
import { HiBars3BottomRight } from "react-icons/hi2";
import { IoClose } from "react-icons/io5";
import styles from "./NavBar.module.css";
import { NavLink } from "react-router-dom";
import type { NavBarProps } from "../../Interfaces";

function NavBar({ logo, list }: NavBarProps) {
  const [show, setShow] = useState<boolean>(false);

  return (
    <>
      <div className={styles.NavGroup}>
        <div className={styles.banner}>
          <img
            src="/assets/imgs/TopBanner.png"
            alt="background"
            className={styles.background}
          />
        </div>

        <nav className={styles.nav}>
          <div className={styles.logoContainer}>
            <img src={logo} alt="logo" className={styles.logo} />
          </div>

          <ul className={styles.ul}>
            {list.map((item, index) => (
              <li key={index} className={styles.liWrapper}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `${styles.li} ${isActive ? styles.ActiveLi : ""}`
                  }
                >
                  {item.content}
                </NavLink>
              </li>
            ))}
          </ul>

          <button className={styles.bars} onClick={() => setShow(true)}>
            <HiBars3BottomRight />
          </button>
        </nav>
      </div>

      {/* Mobile Menu Full Screen */}
      <div className={`${styles.ulMenu} ${show ? styles.showLiMenu : ""}`}>
        <div className={styles.closeBtnWrapper}>
          <button className={styles.bars} onClick={() => setShow(false)}>
            <IoClose />
          </button>
        </div>
        <ul>
          {list.map((item, index) => (
            <li key={index}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `${styles.li} ${isActive ? styles.ActiveLi : ""}`
                }
                onClick={() => setShow(false)}
              >
                {item.content}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default NavBar;