import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../axios";
import AppContext from "../Context/Context";
import unplugged from "../assets/unplugged.png"

const Home = ({ selectedCategory }) => {
  const { data, isError, addToCart, refreshData } = useContext(AppContext);
  const [isDataFetched, setIsDataFetched] = useState(false);

  useEffect(() => {
    if (!isDataFetched) {
      refreshData();
      setIsDataFetched(true);
    }
  }, [refreshData, isDataFetched]);

  const filteredProducts = selectedCategory
    ? data.filter((product) => product.category === selectedCategory)
    : data;

  if (isError) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center text-center p-5" style={{ minHeight: "80vh", marginTop: "60px" }}>
        <img src={unplugged} alt="Error" className="mb-4 opacity-75" style={{ width: '120px', height: '120px', objectFit: 'contain' }}/>
        <h3 className="fw-bold tracking-tight mb-2">Connection Error</h3>
        <p className="text-secondary mx-auto" style={{ maxWidth: '400px' }}>We're having trouble connecting to the server. Please verify your connection or try again later.</p>
      </div>
    );
  }
  return (
    <>
      <div className="grid container">
        {filteredProducts.length === 0 ? (
          <div className="d-flex flex-column align-items-center justify-content-center text-center py-5" style={{ gridColumn: "1 / -1", minHeight: "350px" }}>
            <i className="bi bi-search text-muted mb-3" style={{ fontSize: '3rem' }}></i>
            <h3 className="fw-bold mb-2">No Products Found</h3>
            <p className="text-secondary mx-auto" style={{ maxWidth: '360px' }}>We couldn't find any products in the selected category. Check back later or browse other categories!</p>
          </div>
        ) : (
          filteredProducts.map((product) => {
            const { id, brand, name, price, productAvailable, imageUrl } =
              product;
            return (
              <div
                className={`card mb-3 border-0`}
                key={id}
              >
                <Link
                  to={`/product/${id}`}
                  style={{ textDecoration: "none", color: "inherit", display: "flex", flexDirection: "column", height: "100%" }}
                >
                  <div className="position-relative">
                    <img
                      src={imageUrl || "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500&auto=format&fit=crop"}
                      alt={name}
                    />
                    {!productAvailable && (
                      <span className="position-absolute top-3 end-3 badge bg-dark text-white rounded-pill px-2.5 py-1.5" style={{ fontSize: '0.7rem', top: '12px', right: '12px' }}>
                        Out of Stock
                      </span>
                    )}
                  </div>
                  <div className="card-body">
                    <div>
                      <div className="mb-1">
                        <span className="card-brand">{brand}</span>
                      </div>
                      <h5 className="card-title">
                        {name}
                      </h5>
                    </div>
                    <div>
                      <hr className="hr-line" />
                      <div className="home-cart-price">
                        <h5 className="card-text">
                          <i className="bi bi-currency-rupee"></i>
                          {price}
                        </h5>
                      </div>
                      <button
                        className="btn-hover color-9"
                        onClick={(e) => {
                          e.preventDefault();
                          addToCart(product);
                        }}
                        disabled={!productAvailable}
                      >
                        {productAvailable ? "Add to Cart" : "Out of Stock"}
                      </button> 
                    </div>
                  </div>
                </Link>
              </div>
            );
          })
        )}
      </div>
    </>
  );
};

export default Home;
