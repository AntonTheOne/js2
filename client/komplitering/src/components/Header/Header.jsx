import "./Header.css"
import { BrowserRouter, Routes, Route, Link } from "react-router";


function Header() {
  return (
    <>
      <header>
        <BrowserRouter>
          <div className="logo-and-search">
            <img
              src="https://placehold.co/250x150"
              className="logo"
              alt="Header logo"
            />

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
            <a href="/">Nyheter</a>
            <a href="/">Topplistan</a>
            <a href="/">Rea</a>
            <a href="/">Kampanjer</a>
          </nav>
        </BrowserRouter>
      </header>

    </>
  )
}

export default Header