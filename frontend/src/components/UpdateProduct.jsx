import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import API from "../axios";
import { uploadToCloudinary } from "../utils/cloudinary";

const UpdateProduct = () => {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [image, setImage] = useState();
  const [updateProduct, setUpdateProduct] = useState({
    id: null,
    name: "",
    description: "",
    brand: "",
    price: "",
    category: "",
    releaseDate: "",
    productAvailable: false,
    stockQuantity: "",
  });

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await API.get(`/product/${id}`);

        setProduct(response.data);
      
        setUpdateProduct(response.data);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    fetchProduct();
  }, [id]);

  useEffect(() => {
    console.log("image Updated", image);
  }, [image]);
  const handleSubmit = async(e) => {
    e.preventDefault();
    let imageUrl = updateProduct.imageUrl || "";
    if (image) {
      const uploadResult = await uploadToCloudinary(image);
      imageUrl = uploadResult.secure_url;
    }

    const updatedProduct = { ...updateProduct, imageUrl };

    API.put(`/product/${id}`, updatedProduct)
      .then((response) => {
        console.log("Product updated successfully:", updatedProduct);
        alert("Product updated successfully!");
      })
      .catch((error) => {
        console.error("Error updating product:", error);
        console.log("product unsuccessfull update",updateProduct)
        alert("Failed to update product. Please try again.");
      });
  };
 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdateProduct({
      ...updateProduct,
      [name]: value,
    });
  };
  
  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };
  

  return (
    <div className="update-product-container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh", marginTop: "60px" }}>
      <div className="center-container w-100 my-4" style={{ maxWidth: "700px" }}>
        <h3 className="fw-bold mb-3 border-bottom pb-2">Update Product</h3>
        <form className="row g-3" onSubmit={handleSubmit}>
          <div className="col-md-6">
            <label className="form-label">Product Name</label>
            <input
              type="text"
              className="form-control"
              placeholder={product.name}
              value={updateProduct.name}
              onChange={handleChange}
              name="name"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Brand</label>
            <input
              type="text"
              name="brand"
              className="form-control"
              placeholder={product.brand}
              value={updateProduct.brand}
              onChange={handleChange}
              id="brand"
            />
          </div>
          <div className="col-12">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              rows="3"
              placeholder={product.description}
              name="description"
              onChange={handleChange}
              value={updateProduct.description}
              id="description"
            ></textarea>
          </div>
          <div className="col-md-6">
            <label className="form-label">Price ($)</label>
            <input
              type="number"
              className="form-control"
              onChange={handleChange}
              value={updateProduct.price}
              placeholder={product.price}
              name="price"
              id="price"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Category</label>
            <select
              className="form-select"
              value={updateProduct.category}
              onChange={handleChange}
              name="category"
              id="category"
            >
              <option value="">Select category</option>
              <option value="laptop">Laptop</option>
              <option value="headphone">Headphone</option>
              <option value="mobile">Mobile</option>
              <option value="electronics">Electronics</option>
              <option value="toys">Toys</option>
              <option value="fashion">Fashion</option>
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label">Stock Quantity</label>
            <input
              type="number"
              className="form-control"
              onChange={handleChange}
              placeholder={product.stockQuantity}
              value={updateProduct.stockQuantity}
              name="stockQuantity"
              id="stockQuantity"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Release Date</label>
            <input
              type="date"
              className="form-control"
              value={updateProduct.releaseDate ? updateProduct.releaseDate.substring(0, 10) : ""}
              name="releaseDate"
              onChange={handleChange}
              id="releaseDate"
            />
          </div>
          <div className="col-12">
            <label className="form-label d-block">Product Image</label>
            {(image || updateProduct.imageUrl) && (
              <div className="mb-2 text-center">
                <img
                  src={image ? URL.createObjectURL(image) : updateProduct.imageUrl}
                  alt={product.name}
                  className="img-fluid rounded border p-2"
                  style={{
                    maxHeight: "180px",
                    objectFit: "contain",
                    backgroundColor: "var(--bg-secondary)"
                  }}
                />
              </div>
            )}
            <input
              className="form-control"
              type="file"
              onChange={handleImageChange}
              placeholder="Upload image"
              name="imageUrl"
              id="imageUrl"
            />
          </div>
          <div className="col-12 my-3">
            <div className="form-check d-flex align-items-center">
              <input
                className="form-check-input"
                type="checkbox"
                name="productAvailable"
                id="gridCheck"
                checked={updateProduct.productAvailable || false}
                onChange={(e) =>
                  setUpdateProduct({ ...updateProduct, productAvailable: e.target.checked })
                }
              />
              <label className="form-check-label" htmlFor="gridCheck">
                Product Available
              </label>
            </div>
          </div>
          <div className="col-12">
            <button type="submit" className="btn btn-primary px-4 py-2">
              Update Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateProduct;