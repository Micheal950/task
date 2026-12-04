import React, { useState } from 'react';
import { ProductIllustration } from './ProductIllustration';

export function LearnMoreModal({ product, color, quantity, onAdd, onClose }) {
  if (!product) return null;
  const activeColor = color || product.defaultColor || 'White';

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal-panel"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="learn-more-title"
      >
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          ×
        </button>

        <div className="modal-product-header">
          <div className="modal-product-image">
            <ProductIllustration productId={product.id} color={activeColor} size="card" />
          </div>
          <div>
            {product.badge && <span className="product-badge">{product.badge}</span>}
            <h3 id="learn-more-title" className="modal-title">
              {product.name}
            </h3>
            <p className="modal-subtitle">{product.description}</p>
            <div className="modal-price-row">
              {product.regularPrice > product.price && (
                <span className="price-regular">${product.regularPrice.toFixed(2)}</span>
              )}
              <span className="price-current price-current--sale">
                {product.price === 0 ? 'FREE' : `$${product.price.toFixed(2)}`}
              </span>
            </div>
          </div>
        </div>

        {product.specs && (
          <ul className="modal-specs-list">
            {product.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
        )}

        <div className="modal-actions">
          <button
            type="button"
            className="checkout-btn"
            onClick={() => {
              onAdd(product.id, activeColor, quantity + 1);
              onClose();
            }}
          >
            {quantity > 0 ? `Add Another (${quantity} in system)` : 'Add to System'}
          </button>
        </div>
      </div>
    </div>
  );
}

export function CheckoutModal({ summary, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!summary) return null;

  const totalUnits = summary.hardwareLines.reduce((sum, line) => sum + line.qty, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal-panel"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-modal-title"
      >
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          ×
        </button>

        {!submitted ? (
          <>
            <h3 id="checkout-modal-title" className="modal-title">
              Complete your order
            </h3>
            <p className="modal-subtitle">
              {totalUnits} hardware item(s)
              {summary.selectedPlan && summary.selectedPlan.price > 0
                ? ` + ${summary.selectedPlan.name}`
                : ''}{' '}
              — Total: <strong>${summary.currentTotal.toFixed(2)}</strong>
              {summary.savings > 0 && (
                <span className="modal-savings-inline">
                  {' '}
                  (Saving ${summary.savings.toFixed(2)})
                </span>
              )}
            </p>

            <form className="modal-form" onSubmit={handleSubmit}>
              <label className="form-field">
                <span>Full name</span>
                <input
                  type="text"
                  required
                  placeholder="Alex Rivera"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>

              <label className="form-field">
                <span>Email address</span>
                <input
                  type="email"
                  required
                  placeholder="alex@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>

              <label className="form-field">
                <span>Shipping address</span>
                <input
                  type="text"
                  required
                  placeholder="123 Maple Street, Seattle, WA 98101"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </label>

              <button type="submit" className="checkout-btn">
                Place Order (${summary.currentTotal.toFixed(2)})
              </button>
            </form>
          </>
        ) : (
          <div className="modal-success-state">
            <div className="modal-success-check">✓</div>
            <h3 className="modal-title">Order confirmed!</h3>
            <p className="modal-subtitle">
              Thank you, {name}. A confirmation for your ${summary.currentTotal.toFixed(2)}{' '}
              security bundle has been sent to {email}.
            </p>
            <button type="button" className="checkout-btn" onClick={onClose}>
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
