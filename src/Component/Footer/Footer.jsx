import { Link } from "react-router-dom";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer" dir="rtl">
      <div className="footer-content">
        <div className="footer-list">
          <h3>لینک های مفید</h3>
          <Link className="footer-link" to="/showcase">
            صفحه اصلی
          </Link>
          <Link className="footer-link" to="/men">
            مردانه
          </Link>
          <Link className="footer-link" to="/women">
            زنانه
          </Link>
          <Link className="footer-link" to="/login">
            ثبت نام در سایت
          </Link>
        </div>

        <div className="footer-contact">
          <h3>ارتباط با ما</h3>
          <p>
            <a href="tel:09357693431">09357693431</a>
          </p>
          <p>
            <a href="mailto:farshid1.god@gmail.com">farshid1.god@gmail.com</a>
          </p>
        </div>

        <div className="footer-aboutus">
          <h3>درباره ی ما</h3>
          <p>اینجا متن درباره ی فروشگاه شما قرار می‌گیرد.</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© تمامی حقوق محفوظ است</p>
      </div>
    </footer>
  );
}