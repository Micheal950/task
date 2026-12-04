import React from 'react';
import { PlanMiniBadge } from './Icons';

export function PlanSection({ plans, selectedPlanId, onSelectPlan, onNext }) {
  return (
    <div className="step-content-wrapper">
      <div className="plan-grid">
        {plans.map((plan) => {
          const isSelected = plan.id === selectedPlanId;
          const hasDiscount = plan.regularPrice > plan.price;

          return (
            <button
              key={plan.id}
              type="button"
              className={`plan-card ${isSelected ? 'plan-card--selected' : ''}`}
              onClick={() => onSelectPlan(plan.id)}
              aria-pressed={isSelected}
            >
              {plan.badge && <span className="product-badge">{plan.badge}</span>}
              <div className="plan-card-header">
                <div className="plan-name-row">
                  <PlanMiniBadge />
                  <span className="plan-name">{plan.name}</span>
                </div>
                <div className="plan-price-col">
                  {hasDiscount && (
                    <span className="price-regular">
                      ${plan.regularPrice.toFixed(2)}
                      {plan.billing}
                    </span>
                  )}
                  <span className={`plan-price ${isSelected ? 'plan-price--active' : ''}`}>
                    {plan.price === 0 ? 'FREE' : `$${plan.price.toFixed(2)}${plan.billing}`}
                  </span>
                </div>
              </div>
              <p className="plan-subtitle">{plan.subtitle}</p>
              <ul className="plan-features">
                {plan.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
              <span className={`plan-select-indicator ${isSelected ? 'is-selected' : ''}`}>
                {isSelected ? 'Selected' : 'Select Plan'}
              </span>
            </button>
          );
        })}
      </div>

      <div className="step-next-row">
        <button type="button" className="next-step-btn" onClick={onNext}>
          Next: Choose your sensors
        </button>
      </div>
    </div>
  );
}

