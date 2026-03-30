import { Link } from "react-router-dom";
import "../Footer/Footer.css";

function Footer() {
  return (
    <footer>
      <p>
        © 2026 <Link to="https://fakestoreapi.com/">FakeStore API</Link>
      </p>
    </footer>
  );
}

export default Footer;
