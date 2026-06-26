import React, { useEffect, useState, useContext } from "react";
import axios from "../axios";
import { useNavigate } from "react-router-dom";
import AppContext from "../Context/Context";
import { extractUsernameFromToken } from "../utils/jwtUtils";

const Navbar = ({ onSelectCategory, onSearch }) => {
  const { isAuthenticated, token, logout, totalItems } = useContext(AppContext);
  const navigate = useNavigate();
  const username = extractUsernameFromToken(token);

  const getInitialTheme = () => {
    const storedTheme = localStorage.getItem("theme");
    return storedTheme ? storedTheme : "light-theme";
  };
  const [selectedCategory, setSelectedCategory] = useState("");
  const [theme, setTheme] = useState(getInitialTheme());
  const [input, setInput] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [noResults, setNoResults] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [showSearchResults,setShowSearchResults] = useState(false)
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async (value) => {
    try {
      const response = await axios.get("/products");
      setSearchResults(response.data);
      console.log(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleChange = async (value) => {
    setInput(value);
    if (value.length >= 1) {
      setShowSearchResults(true)
    try {
      const response = await axios.get(
        `/products/search?keyword=${value}`
      );
      setSearchResults(response.data);
      setNoResults(response.data.length === 0);
      console.log(response.data);
    } catch (error) {
      console.error("Error searching:", error);
    }
    } else {
      setShowSearchResults(false);
      setSearchResults([]);
      setNoResults(false);
    }
  };

  
  // const handleChange = async (value) => {
  //   setInput(value);
  //   if (value.length >= 1) {
  //     setShowSearchResults(true);
  //     try {
  //       let response;
  //       if (!isNaN(value)) {
  //         // Input is a number, search by ID
  //         response = await axios.get(`http://localhost:8080/api/products/search?id=${value}`);
  //       } else {
  //         // Input is not a number, search by keyword
  //         response = await axios.get(`http://localhost:8080/api/products/search?keyword=${value}`);
  //       }

  //       const results = response.data;
  //       setSearchResults(results);
  //       setNoResults(results.length === 0);
  //       console.log(results);
  //     } catch (error) {
  //       console.error("Error searching:", error.response ? error.response.data : error.message);
  //     }
  //   } else {
  //     setShowSearchResults(false);
  //     setSearchResults([]);
  //     setNoResults(false);
  //   }
  // };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    onSelectCategory(category);
  };
  const toggleTheme = () => {
    const newTheme = theme === "dark-theme" ? "light-theme" : "dark-theme";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const categories = [
    "Laptop",
    "Headphone",
    "Mobile",
    "Electronics",
    "Toys",
    "Fashion",
  ];
  return (
    <>
      <header>
        <nav className="navbar navbar-expand-lg fixed-top shadow-sm">
          <div className="container px-3">
            <a className="navbar-brand d-flex align-items-center gap-2" href="/">
              <span className="fw-bold tracking-tight">SpringMart</span>
            </a>
            <button
              className="navbar-toggler border-0 p-2 shadow-none"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-1">
                <li className="nav-item">
                  <a className="nav-link active" aria-current="page" href="/">
                    Home
                  </a>
                </li>
                {/* Add Product - Show only when authenticated */}
                {isAuthenticated && (
                  <li className="nav-item">
                    <a className="nav-link" href="/add_product">
                      Add Product
                    </a>
                  </li>
                )}

                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle"
                    href="/"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Categories
                  </a>

                  <ul className="dropdown-menu border-0 shadow">
                    {categories.map((category) => (
                      <li key={category}>
                        <button
                          className="dropdown-item"
                          onClick={() => handleCategorySelect(category)}
                        >
                          {category}
                        </button>
                      </li>
                    ))}
                  </ul>
                </li>
              </ul>

              <div className="d-flex align-items-center gap-3 ms-auto mt-2 mt-lg-0">
                <div className="d-flex align-items-center cart position-relative">
                  <input
                    className="form-control me-2 py-1 px-3"
                    type="search"
                    placeholder="Search products..."
                    aria-label="Search"
                    value={input}
                    onChange={(e) => handleChange(e.target.value)}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
                  />
                  {showSearchResults && (
                    <ul className="list-group border-0 shadow-lg position-absolute top-100 start-0 w-100 mt-2 rounded-3">
                      {searchResults.length > 0 ? (  
                          searchResults.map((result) => (
                            <li key={result.id} className="list-group-item border-0">
                              <a href={`/product/${result.id}`} className="search-result-link d-block py-1">
                                <span>{result.name}</span>
                              </a>
                            </li>
                          ))
                      ) : (
                        noResults && (
                          <p className="no-results-message py-2 text-center text-muted fs-7">
                            No product found
                          </p>
                        )
                      )}
                    </ul>
                  )}
                </div>

                <a href="/cart" className="nav-link d-flex align-items-center gap-1 py-1.5 px-3 rounded-pill bg-light-subtle border border-light-subtle text-dark">
                  <i className="bi bi-cart3"></i>
                  <span className="fw-semibold">Cart ({totalItems})</span>
                </a>

                <button className="theme-btn" onClick={() => toggleTheme()} aria-label="Toggle theme">
                  {theme === "dark-theme" ? (
                    <i className="bi bi-moon-fill"></i>
                  ) : (
                    <i className="bi bi-sun-fill"></i>
                  )}
                </button>

                {/* Authentication Section */}
                {!isAuthenticated ? (
                  <div className="d-flex align-items-center gap-2">
                    <a href="/login" className="btn btn-link nav-link text-decoration-none py-1.5 px-3">
                      Login
                    </a>
                    <a href="/register" className="btn btn-dark btn-sm rounded-pill py-1.5 px-3 fw-medium">
                      Register
                    </a>
                  </div>
                ) : (
                  <div className="d-flex align-items-center gap-2">
                    <span className="navbar-text me-2 fs-7 text-secondary">
                      Hello, <strong className="text-dark-theme-white">{username}</strong>
                    </span>
                    <button className="btn btn-outline-danger btn-sm rounded-pill py-1.5 px-3 fw-medium" onClick={handleLogout}>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Navbar;
