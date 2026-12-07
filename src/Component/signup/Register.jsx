import React, { useState } from "react";
import "./style.scss";
import { Link } from "react-router-dom";
export default function Register() {


  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.some((user) => user.email === form.email)) {
      setMessage("این نام کاربری از قبل وجود دارد");
      return;
    }

    localStorage.setItem("users", JSON.stringify([...users, form]));
    setForm({ name: "", email: "", password: "" });
    setMessage("اکانت با موفقیت ساخته شد");
   

  }

  return (
    <div className="form-container"> 
      {" "}
      <form className="signup-form" onSubmit={handleSubmit}>
        <div></div>
        <h2>ساخت حساب کاربری</h2>
        <label>
          نام کاربری
          <input
            type="text"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            required
          />
        </label>
        <label>
          ایمیل
          <input
            type="email"
            value={form.email}
            onChange={(event) =>
              setForm({ ...form, email: event.target.value })
            }
            required
          />
        </label>
        <label>
          رمز عبور
          <input
            type="password"
            value={form.password}
            onChange={(event) =>
              setForm({ ...form, password: event.target.value })
            }
            required
          />
        </label>
        <div className="loginlink">
          <button type="submit">ساخت حساب کاربری</button>
          {message && <p role="status">{message}</p>}
          <Link to="/login">حساب کاربری دارید؟ وارد شوید</Link>
        </div>
        <div className="signup-form-footer">
          <p>© 2026 فروشگاه آنلاین. همه حقوق محفوظ است.</p>
        </div>
      </form>
    </div>
  );
}
