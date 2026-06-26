import React, { useContext } from "react";
import AppContext from "../Context/Context";

const Cart = () => {
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart, totalPrice } = useContext(AppContext);

  return (
    <div className="cart-container">
      <div className="shopping-cart">
        <div className="title">Shopping Bag</div>
        {cart.length === 0 ? (
          <div className="empty py-5 text-center">
            <i className="bi bi-bag text-muted mb-3 d-block" style={{ fontSize: '3rem' }}></i>
            <h4 className="fw-semibold mb-2">Your shopping bag is empty</h4>
            <p className="text-secondary mb-4 mx-auto" style={{ maxWidth: '300px' }}>Items you add to your bag will appear here.</p>
            <a href="/" className="btn btn-dark rounded-pill px-4 py-2 text-white">
              Continue Shopping
            </a>
          </div>
        ) : (
          <>
            <ul className="cart-items">
              {cart.map((item) => (
                <li key={item.product.id} className="cart-item">
                  <div className="item">
                    <img
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      className="cart-item-image"
                    />
                    <div className="description">
                      <span>{item.product.brand}</span>
                      <span>{item.product.name}</span>
                      <span>${item.product.price}</span>
                    </div>
                    <div className="quantity">
                      <button className="minus-btn" type="button" onClick={() => decreaseQuantity(item.product.id)}>
                        <i className="bi bi-dash"></i>
                      </button>
                      <input type="text" value={item.quantity} readOnly />
                      <button className="plus-btn" type="button" onClick={() => increaseQuantity(item.product.id)}>
                        <i className="bi bi-plus"></i>
                      </button>
                    </div>
                    <div className="total-price">
                      ${Number(item.product.price) * item.quantity}
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(item.product.id)}>
                      <i className="bi bi-trash3"></i>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="total">Total: ${totalPrice}</div>
            <button className="btn btn-primary" onClick={() => { alert("Order placed successfully"); clearCart(); }}>
              Checkout
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
