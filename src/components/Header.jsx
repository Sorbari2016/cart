import searchIcon from "../assets/icons/search.png";
import shoppintCart from "../assets/icons/shopping-cart.png";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header id="main-header">
      <Link to={"/"} className="btn home-btn">
        <svg
          width="132"
          height="42"
          viewBox="0 0 132 42"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Claremall"
        >
          <rect width="132" height="42" rx="21" fill="#C8202F" />
          <g
            transform="translate(12, 9) scale(0.8)"
            fill="none"
            stroke="#FFFFFF"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="M13 22C13 19 9.5 17.5 9.5 13a7.5 7.5 0 0 1 15 0C24.5 17.5 21 19 21 22Z"
              fill="#FFFFFF"
              strokeWidth="1.8"
            />
            <path
              d="M12.5 13c0-2.4 1.7-4.2 3.8-4.5"
              stroke="#C8202F"
              strokeWidth="1.4"
            />
            <path d="M13.5 25h7M14.8 28h4.4" strokeWidth="2" />
            <path
              d="M17 1v2M7.5 3.8l1.8 1.8M26.5 3.8l-1.8 1.8M3.5 13h3M27.5 13h3M5.5 21l2.4-1.3M28.5 21l-2.4-1.3"
              strokeWidth="2"
            />
          </g>
          <text
            x="44"
            y="26"
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="15"
            fontWeight="600"
            fill="#FFFFFF"
          >
            Claremall
          </text>
        </svg>
      </Link>
      <form role="search" className="search-tab" onSubmit={"#"}>
        <img src={searchIcon} alt="" aria-hidden="true" />
        <input
          type="search"
          id="search"
          name="query"
          placeholder="Search products, brands and categories"
        />
        <button type="submit" className="btn search-btn">
          Search
        </button>
      </form>

      <nav className="header-nav" aria-label="Main Navigation">
        <ul>
          <li>
            <Link to="/shop" className="btn shop-btn" aria-label="Shop">
              Shop
            </Link>
          </li>
          <li>
            <Link
              to="/cart"
              className="btn cart-btn"
              aria-label="Shopping Cart"
            >
              <img src={shoppintCart} alt="shopping cart icon" />
              <span className="total-cart-items"></span>
              Cart
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
