import React from 'react';
import { Modal, Button } from 'react-bootstrap';

const CheckoutPopup = ({ show, handleClose, cartItems, totalPrice, handleCheckout }) => {
  return (
    <div className="checkoutPopup">
      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="fw-bold fs-4">Checkout</Modal.Title>
        </Modal.Header>
        <Modal.Body className="py-4">
          <div className="checkout-items">
            {cartItems.map((item) => (
              <div key={item.id} className="checkout-item d-flex align-items-center mb-3">
                <img src={item.imageUrl} alt={item.name} className="cart-item-image me-3" style={{ width: '70px', height: '70px', objectFit: 'contain' }} />
                <div className="flex-grow-1">
                  <p className="fw-semibold mb-0" style={{ color: 'var(--text-primary)' }}>{item.name}</p>
                  <p className="text-secondary mb-0" style={{ fontSize: '0.8rem' }}>Qty: {item.quantity}</p>
                </div>
                <div className="text-end">
                  <p className="fw-semibold mb-0" style={{ color: 'var(--text-primary)' }}>${item.price * item.quantity}</p>
                </div>
              </div>
            ))}
            <div className="border-top pt-3 mt-3 d-flex justify-content-between align-items-center">
              <span className="fw-medium text-secondary">Grand Total</span>
              <h5 className="fw-bold mb-0">${totalPrice}</h5>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer className="border-0 pt-0">
          <Button variant="outline-dark" className="rounded-pill px-4" onClick={handleClose}>
            Close
          </Button>
          <Button variant="dark" className="rounded-pill px-4" onClick={handleCheckout}>
            Confirm Purchase
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default CheckoutPopup;
