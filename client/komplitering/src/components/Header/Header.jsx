import "./Header.css";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <div className="logo-and-search">
        <Link to="/">
          <img
            src="https://placehold.co/250x150"
            className="logo"
            alt="Header logo"
          />
        </Link>


        <div className="search-and-icons">
          <div className="search-container">
            <input type="text" placeholder="Sök..." className="search" />
          </div>

          <div className="icons">
            <Link to="/">
              <img
                src="https://placehold.co/50x50"
                className="heart"
                alt="Heart icon"
              />
            </Link>
            <Link to="/">
              <img
                src="https://placehold.co/50x50"
                className="cart"
                alt="Cart icon"
              />
            </Link>
          </div>
        </div>
      </div>

      <nav>
        <Link to="/">Nyheter</Link>
        <Link to="/">Topplistan</Link>
        <Link to="/">Rea</Link>
        <Link to="/">Kampanjer</Link>
      </nav>
    </header>
  );
}

export default Header;