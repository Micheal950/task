import React from 'react';

export function AccordionStep({
  stepNumber,
  totalSteps = 4,
  title,
  icon,
  selectedCount,
  isOpen,
  onToggle,
  children,
}) {
  return (
    <section className={`step-section ${isOpen ? 'step-section--open' : ''}`}>
      <button
        type="button"
        className="step-header"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <div className="step-header-left">
          <span className="step-eyebrow">
            STEP {stepNumber} OF {totalSteps}
          </span>
          <div className="step-title-row">
            <span className="step-icon">{icon}</span>
            <h2 className="step-title">{title}</h2>
          </div>
        </div>
        <div className="step-header-right">
          {isOpen && selectedCount > 0 && (
            <span className="step-selected-count">{selectedCount} selected</span>
          )}
          <span className="step-chevron" aria-hidden="true">
            {isOpen ? '▲' : '▼'}
          </span>
        </div>
      </button>

      {isOpen && <div className="step-body">{children}</div>}
    </section>
  );
}
