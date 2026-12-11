import "bootstrap/dist/css/bootstrap.rtl.min.css";
import { Link } from "react-router-dom";
import "./navbar.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartShopping,
  faClose,
  faUser,
  faCircleUser,
  faRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSearchInput } from "../../Redux-tolkit/slice/sharedataSlice";
import { LogOut } from "../../Redux-tolkit/slice/cartSlice";
export default function MYNavbar() {
  const [overlayvis, setOverlayvis] = useState(false);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const isLoggedUser = useSelector((state) => state.cart.isLoggedUser);
  const [isOpen, setIsOpen] = useState(false);
  const showcaption = totalQuantity ? false : true;
  const loggedUser = localStorage.getItem("loggedUser");

  const [searchinput, setInput] = useState("");
  const dispatch = useDispatch();

  const handlechange = (e) => {
    setInput(e.target.value);
    
  
  };
 const handleClick=()=>{
     dispatch(setSearchInput(searchinput));
 }
  const showoverlay = () => {
    setOverlayvis(true);
  };

  const closebox = () => {
    setOverlayvis(false);
  };

  return (
    <div className="navbar">
      <ul className="navbar-list">
        <li className="navbar-item">
          <Link className="navbar-link" to="/">
            صفحه اصلی
          </Link>{" "}
        </li>

        <li className="navbar-item">
          <Link className="navbar-link" to="/men">
            مردانه
          </Link>{" "}
        </li>
        <li className="navbar-item">
          <Link className="navbar-link" to="/women">
            زنانه{" "}
          </Link>{" "}
        </li>
      </ul>

      <div className="navbar-header">
        <h1>فروشگاه انلاین</h1>
      </div>
      <div className="navbar-login">
        <input
          onClick={showoverlay}
          className="navbar-login-search"
          type="text"
          placeholder="جستجو در سایت..."
        />
        <div
          style={
            overlayvis ? { visibility: "visible" } : { visibility: "hidden" }
          }
          className="overlay-search"
        >
          {/*search input box */}
          <div style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
            {" "}
            <input
              className="navbar-login-search-overlay"
              type="text"
              placeholder="جستجو در سایت..."
              onChange={handlechange}
              value={searchinput}
            />{" "}
            <FontAwesomeIcon
              onClick={closebox}
              className="overlay-search-closeIcon"
              icon={faClose}
            />
          </div>
          <div>
            {" "}
            <button  className="searchBtn" onClick={handleClick}>جستجو</button>
          </div>
        </div>
        <Link className="navbar-login-link" to="/shop">
          <FontAwesomeIcon className="fa-2x" icon={faCartShopping} />
          <span
            style={{ visibility: showcaption ? "hidden" : "visible" }}
            className="navbar-cart-text"
          >
            {totalQuantity}
          </span>
        </Link>

        <div className="loginsignup-links">
          {isLoggedUser ? (
            <div className="userInfoLink">
              <FontAwesomeIcon
                onClick={() => setIsOpen(!isOpen)}
                icon={faUser}
                size="2x"
              />
              {isOpen && (
                <div className="popUpBoxUserInfo">
                  <div className="userDetails" style={{}}>
                    <FontAwesomeIcon icon={faCircleUser} />
                    <span>{loggedUser}</span>
                  </div>
                  <div className="userDetails">
                    <FontAwesomeIcon
                      onClick={() => dispatch(LogOut())}
                      icon={faRightFromBracket}
                    />
                    <span>خروج</span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                style={{ textDecoration: "none" }}
                className="navbar-login-link"
                to="/login"
              >
                ورود
              </Link>
              {" / "}
              <Link
                style={{ textDecoration: "none" }}
                className="navbar-login-link"
                to="/signup"
              >
                ثبت نام
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
