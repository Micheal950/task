import React from 'react';
import { SwatchIcon } from './Icons';
import { ProductIllustration } from './ProductIllustration';

export function ProductCard({
  product,
  quantity,
  selectedColor,
  onQuantityChange,
  onColorChange,
  onLearnMore,
  isCenteredTablet = false,
}) {
  const isSelected = quantity > 0;
  const activeColor = selectedColor || product.defaultColor || 'White';
  const hasDiscount = product.regularPrice > product.price;

  return (
    <article
      className={`product-card ${isSelected ? 'product-card--selected' : ''} ${
        isCenteredTablet ? 'product-card--tablet-centered' : ''
      }`}
    >
      {product.badge && <span className="product-badge">{product.badge}</span>}

      <div className="product-card-media">
        <ProductIllustration productId={product.id} color={activeColor} size="card" />
      </div>

      <div className="product-card-content">
        <div className="product-card-copy">
          <h3 className="product-title">{product.name}</h3>
          <p className="product-description">
            {product.description}{' '}
            <button
              type="button"
              className="learn-more-link"
              onClick={() => onLearnMore(product)}
            >
              Learn More
            </button>
          </p>
        </div>

        {product.colors && product.colors.length > 0 && (
          <div className="color-swatches" role="radiogroup" aria-label={`${product.name} color`}>
            {product.colors.map((color) => {
              const isColorActive = activeColor === color;
              return (
                <button
                  key={color}
                  type="button"
                  role="radio"
                  aria-checked={isColorActive}
                  className={`color-pill ${isColorActive ? 'color-pill--active' : ''}`}
                  onClick={() => onColorChange(product.id, color)}
                >
                  <SwatchIcon color={color} />
                  <span>{color}</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="product-card-footer">
          <div className="qty-stepper" aria-label={`${product.name} quantity`}>
            <button
              type="button"
              className="qty-btn"
              onClick={() => onQuantityChange(product.id, Math.max(0, quantity - 1))}
              disabled={quantity <= 0}
              aria-label={`Decrease ${product.name} quantity`}
            >
              −
            </button>
            <span className="qty-value">{quantity}</span>
            <button
              type="button"
              className="qty-btn"
              onClick={() => onQuantityChange(product.id, quantity + 1)}
              aria-label={`Increase ${product.name} quantity`}
            >
              +
            </button>
          </div>

          <div className="product-price-group">
            {hasDiscount && (
              <span className="price-regular">${product.regularPrice.toFixed(2)}</span>
            )}
            <span className={`price-current ${hasDiscount ? 'price-current--sale' : ''}`}>
              {product.price === 0 ? 'FREE' : `$${product.price.toFixed(2)}`}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

