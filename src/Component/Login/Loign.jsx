import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { LoginOk } from "../../Redux-tolkit/slice/cartSlice";

import "./login.css";

export default function Login() {
  //////////////////////////////////variable
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const isloggeduser = useSelector((state) => state.cart.isLoggedUser);
  const dispatch = useDispatch();

  const navigate = useNavigate();
  /////////////////////////////////////function
  const handleSubmit = (event) => {
    event.preventDefault();
    const StordedUSers = getUsersList();
    const existingUser = StordedUSers.find(
      (user) => user.name === username && user.password === password,
    );

    if (existingUser) {
      console.log("login succefull");
      dispatch(LoginOk());
      console.log(isloggeduser);
      const userToken = {
        username,
        expTime: Date.now() + 1000 * 60 * 60 * 24 * 7,
      };

      navigate("/");
      const token = btoa(JSON.stringify(userToken));
      localStorage.setItem("token", token);
      localStorage.setItem("loggedUser", username);
    } else {
      console.log("username or apssword incorrect ");
    }
  };
  function getUsersList() {
    const storedusers = JSON.parse(localStorage.getItem("users") || []);
    return storedusers;
  }

  return (
    <div className="login-container">
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-group ">
          <label htmlFor="username">نام کاربری:</label>{" "}
          <input
            type="text"
            placeholder="نام کاربری"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="form-group ">
          <label htmlFor="password">پسورد</label>
          <input
            placeholder="رمز..."
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
       
        <button className="submit-btn" type="submite">ورود به سایت</button>
      </form>
    </div>
  );
}
