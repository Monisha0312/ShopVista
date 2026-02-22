import React from "react";
import { BsSearch } from "react-icons/bs";
import { BiCart } from "react-icons/bi";
import { SlLocationPin } from "react-icons/sl";
import classes from "./Header.module.css";
import LowerHeader from "./LowerHeader";
function Header() {
  return (
    <>
      <section className={classes.fixed}>
        <section>
          <div className={classes.header_container}>
            <div className={classes.logo_container}>
              {/* logo */}
              <a href="/">
                {" "}
                <img
                  src="https://freelogopng.com/images/all_img/1688364329amazon-logo-png-white.png"
                  alt="amazon logo"
                />
              </a>

              {/* delivery */}
              <div className={classes.delivery}>
                <span>
                  {/* Location icon */}
                  <SlLocationPin />
                </span>
                <div>
                  <p>Deliver to</p>
                  <span>America</span>
                </div>
              </div>
            </div>

            <div className={classes.search}>
              {/* search */}
              <select name="" id="">
                <option value="">All</option>
              </select>
              <input type="text" name="" id="" placeholder="Search Product" />
              <BsSearch size={24} />
              {/* icon */}
            </div>

            {/* ridgt side link */}

            <div className={classes.order_container}>
              <a href="/" className={classes.language}>
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Flag_of_the_United_States.svg/1200px-Flag_of_the_United_States.svg.png?20240524035322"
                  alt=""
                />
                <select name="" id="">
                  <option value="">EN</option>
                </select>
              </a>

              {/* three components */}
              <a href="/">
                <div>
                  <p>Hello, Sign In</p>
                  <span>Account & Lists</span>
                </div>
              </a>
              {/* order */}
              <a href="/">
                <p>Returns</p>
                <span>& Orders</span>
              </a>
              {/* cart */}
              <a href="/" className={classes.cart}>
                <span className={classes.cartIcon}>
                  <BiCart size={35} />
                  <span className={classes.cartCount}>0</span>
                </span>
                <span className={classes.cartText}>Cart</span>
              </a>
            </div>
          </div>
        </section>
      </section>
      <LowerHeader />
    </>
  );
}

export default Header;
