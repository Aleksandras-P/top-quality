import "../Navigation/Navigation.css";
import img from "./imgs/logo.png";
import { Link } from "react-router-dom";

function Navigation() {
  return (
    <nav className="navigation">
      <Link to="/">
        <div className="logo">
          <img src={img} alt="logo img" />
          <h1>- Quality</h1>
        </div>
      </Link>
    </nav>
  );
}

export default Navigation;
