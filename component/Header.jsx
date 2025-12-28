import React from "react";
import css from "../styles/Header.module.css";
import Image from "next/image";
import Logo from "../assets/Logo.png";
import Link from "next/link";

const Header = () => {
  return (
    <div className={css.header}>
      {/* Logo Section */}
      <div className={css.logo}>
        <Image src={Logo} alt="Logo" width={50} height={50} />
        <span>FUDO</span>
      </div>

      {/* Menu Section */}
      <ul className={css.menu}>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/menu">Menu</Link>
        </li>
        <li>
          <Link href="/products">Products</Link>
        </li>
        <li>
          <Link href="/contact">Contact</Link>
        </li>
      </ul>

      {/* Right Side Icons */}
      <div className={css.rightSide}>
        <div className={css.cart}>
          <span>3</span> {/* Show cart items count */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={css.cartIcon}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m5-9l2 9m4-9l2 9m-6-9V6m0 0L9 4m6 2l2-2"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Header;
