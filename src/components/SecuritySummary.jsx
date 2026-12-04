import React from 'react';
import { GuaranteeSeal, PlanMiniBadge, ShippingTruckIcon } from './Icons';
import { ProductIllustration } from './ProductIllustration';

export function SecuritySummary({
  cameras,
  sensors,
  accessories,
  quantities,
  colors,
  selectedPlan,
  onQuantityChange,
  onCheckout,
  onSaveForLater,
  onChangePlanClick,
  savedNotice,
}) {
  const activeCameras = cameras.filter((item) => (quantities[item.id] || 0) > 0);
  const activeSensors = sensors.filter((item) => (quantities[item.id] || 0) > 0);
  const activeAccessories = accessories.filter((item) => (quantities[item.id] || 0) > 0);

  const hardwareItems = [...activeCameras, ...activeSensors, ...activeAccessories];

  const hardwareRegular = hardwareItems.reduce(
    (sum, item) => sum + item.regularPrice * (quantities[item.id] || 0),
    0
  );
  const hardwareTotal = hardwareItems.reduce(
    (sum, item) => sum + item.price * (quantities[item.id] || 0),
    0
  );

  const planRegular = selectedPlan ? selectedPlan.regularPrice : 0;
  const planTotal = selectedPlan ? selectedPlan.price : 0;

  const hasItems = hardwareItems.length > 0;
  const qualifiesFreeShipping = hardwareTotal >= 50 || hasItems;
  const shippingRegular = hasItems ? 5.99 : 0;
  const shippingTotal = qualifiesFreeShipping ? 0 : shippingRegular;

  const regularTotal = hardwareRegular + planRegular + shippingRegular;
  const currentTotal = hardwareTotal + planTotal + shippingTotal;
  const savings = Math.max(0, regularTotal - currentTotal);
  const monthlyEstimate = currentTotal > 0 ? Math.max(1, Math.round(currentTotal / 10)) : 0;

  const renderGroup = (label, items) => {
    if (items.length === 0) return null;
    return (
      <div className="summary-group">
        <div className="summary-group-label">{label}</div>
        {items.map((item) => {
          const qty = quantities[item.id] || 0;
          const lineRegular = item.regularPrice * qty;
          const linePrice = item.price * qty;
          const hasDiscount = lineRegular > linePrice;
          const itemColor = colors[item.id] || item.defaultColor || 'White';

          return (
            <div key={item.id} className="summary-row">
              <div className="summary-item-info">
                <div className="summary-thumb">
                  <ProductIllustration productId={item.id} color={itemColor} size="thumb" />
                </div>
                <span className="summary-item-name">{item.name}</span>
              </div>

              <div className="summary-item-controls">
                <div className="qty-stepper qty-stepper--compact">
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => onQuantityChange(item.id, Math.max(0, qty - 1))}
                    aria-label={`Remove one ${item.name}`}
                  >
                    −
                  </button>
                  <span className="qty-value">{qty}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => onQuantityChange(item.id, qty + 1)}
                    aria-label={`Add one ${item.name}`}
                  >
                    +
                  </button>
                </div>

                <div className="summary-price-stack">
                  {hasDiscount && (
                    <span className="summary-price-regular">${lineRegular.toFixed(2)}</span>
                  )}
                  <span className="summary-price-current">
                    {linePrice === 0 ? 'FREE' : `$${linePrice.toFixed(2)}`}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <aside className="summary-card" id="security-summary" aria-label="Your security system">
      <div className="summary-eyebrow">REVIEW</div>

      <div className="summary-layout">
        <div className="summary-left-col">
          <h2 className="summary-heading">Your security system</h2>
          <p className="summary-subtitle">
            Review your personalized protection system designed to keep what matters most safe.
          </p>

          <div className="summary-items-list">
            {renderGroup('CAMERAS', activeCameras)}
            {renderGroup('SENSORS', activeSensors)}
            {renderGroup('ACCESSORIES', activeAccessories)}

            {selectedPlan && (
              <div className="summary-group">
                <div className="summary-group-label">PLAN</div>
                <div className="summary-row summary-row--plan">
                  <button
                    type="button"
                    className="summary-plan-btn"
                    onClick={onChangePlanClick}
                    title="Change plan"
                  >
                    <PlanMiniBadge />
                    <span className="summary-plan-name">
                      {selectedPlan.id === 'cam-unlimited' ? (
                        <>
                          Cam <span className="text-purple">Unlimited</span>
                        </>
                      ) : (
                        selectedPlan.name
                      )}
                    </span>
                  </button>

                  <div className="summary-price-stack">
                    {selectedPlan.regularPrice > selectedPlan.price && (
                      <span className="summary-price-regular">
                        ${selectedPlan.regularPrice.toFixed(2)}
                        {selectedPlan.billing}
                      </span>
                    )}
                    <span className="summary-price-current">
                      {selectedPlan.price === 0
                        ? 'FREE'
                        : `$${selectedPlan.price.toFixed(2)}${selectedPlan.billing}`}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {hasItems && (
              <div className="summary-group summary-group--shipping">
                <div className="summary-row">
                  <div className="summary-item-info">
                    <ShippingTruckIcon />
                    <span className="summary-item-name">Fast Shipping</span>
                  </div>
                  <div className="summary-price-stack">
                    <span className="summary-price-regular">${shippingRegular.toFixed(2)}</span>
                    <span className="summary-price-current">
                      {shippingTotal === 0 ? 'FREE' : `$${shippingTotal.toFixed(2)}`}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {!hasItems && (
              <p className="summary-empty-message">
                Select at least one camera, sensor, or accessory above to build your system.
              </p>
            )}
          </div>
        </div>

        <div className="summary-right-col">
          <div className="guarantee-block">
            <GuaranteeSeal />
            <div className="guarantee-copy">
              <h3 className="guarantee-title">30-day hassle-free returns</h3>
              <p className="guarantee-text">
                If you&apos;re not totally in love with the product, we will refund you 100%.
              </p>
            </div>
          </div>

          <div className="summary-totals-row">
            <div className="summary-guarantee-mobile">
              <GuaranteeSeal />
            </div>
            <div className="summary-totals-right">
              {monthlyEstimate > 0 && (
                <span className="financing-pill">as low as ${monthlyEstimate}/mo</span>
              )}
              <div className="total-price-line">
                {savings > 0 && (
                  <span className="total-regular">${regularTotal.toFixed(2)}</span>
                )}
                <span className="total-current">${currentTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {savings > 0 && (
            <p className="savings-message">
              Congrats! You&apos;re saving ${savings.toFixed(2)} on your security bundle!
            </p>
          )}

          <button
            type="button"
            className="checkout-btn"
            onClick={() => onCheckout({ currentTotal, savings, hardwareItems, selectedPlan })}
            disabled={!hasItems && (!selectedPlan || selectedPlan.price === 0)}
          >
            Checkout
          </button>

          <div className="save-later-wrap">
            <button type="button" className="save-later-link" onClick={onSaveForLater}>
              {savedNotice ? 'System saved!' : 'Save my system for later'}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

