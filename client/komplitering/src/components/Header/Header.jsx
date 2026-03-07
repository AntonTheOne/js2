import "./Header.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";



function Header() {

  
  const [query, setQuery] = useState("");
   const navigate = useNavigate();


  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      navigate(`/search?q=${query}`);
    }
  };


  return (
    
    <>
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
            <input
              type="text"
              placeholder="Sök..."
              className="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
            />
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
    </>
    
  );
}

export default Header;