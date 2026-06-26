import { useNavigate, useParams } from "react-router-dom";
import { useContext, useEffect } from "react";
import { useState } from "react";
import AppContext from "../Context/Context";
import axios from "../axios";
const Product = () => {
  const { id } = useParams();
  const { data, addToCart, removeFromCart, cart, refreshData } =
    useContext(AppContext);
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `/product/${id}`
        );
        setProduct(response.data);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    fetchProduct();
  }, [id]);

  const deleteProduct = async () => {
    try {
      await axios.delete(`/product/${id}`);
      removeFromCart(id);
      console.log("Product deleted successfully");
      alert("Product deleted successfully");
      refreshData();
      navigate("/");
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  const handleEditClick = () => {
    navigate(`/product/update/${id}`);
  };

  const handlAddToCart = () => {
    addToCart(product);
    alert("Product added to cart");
  };
  if (!product) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center text-center" style={{ minHeight: "80vh", marginTop: "60px" }}>
        <div className="spinner-apple mb-3"></div>
        <h5 className="text-secondary fw-medium">Loading details...</h5>
      </div>
    );
  }
  return (
    <>
      <div className="containers">
        <img
          className="left-column-img img-fluid"
          src={product.imageUrl || "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500&auto=format&fit=crop"}
          alt={product.imageName}
        />

        <div className="right-column">
          <div className="product-description">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <span className="badge bg-secondary-subtle text-secondary px-2.5 py-1.5 rounded-pill" style={{ letterSpacing: '0.05em' }}>
                {product.category}
              </span>
              <div className="release-date">
                <h6>Listed: <span>{new Date(product.releaseDate).toLocaleDateString()}</span></h6>
              </div>
            </div>
            
            <h1>{product.name}</h1>
            <i>{product.brand}</i>
            <p className="fw-semibold text-secondary mb-1 mt-4" style={{ fontSize: '0.8rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Product Description</p>
            <p>{product.description}</p>
          </div>

          <div className="product-price">
            <span className="fw-bold">
              {"$" + product.price}
            </span>
            <button
              className={`cart-btn ${
                !product.productAvailable ? "disabled-btn" : ""
              }`}
              onClick={handlAddToCart}
              disabled={!product.productAvailable}
            >
              {product.productAvailable ? "Add to cart" : "Out of Stock"}
            </button>
            <h6>
              Stock Available :{" "}
              <span className={product.stockQuantity > 0 ? "text-success fw-bold" : "text-danger fw-bold"}>
                {product.stockQuantity}
              </span>
            </h6>
          </div>
          <div className="update-button">
            <button
              className="btn btn-primary"
              type="button"
              onClick={handleEditClick}
            >
              Update
            </button>
            <button
              className="btn btn-danger"
              type="button"
              onClick={deleteProduct}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Product;