import React, { useEffect, useState } from 'react';
import {
  ACCESSORIES,
  CAMERAS,
  INITIAL_PLAN_ID,
  PLANS,
  SENSORS,
  STEPS,
} from './data/products';
import {
  CameraStepIcon,
  PlanStepIcon,
  ProtectionStepIcon,
  SensorStepIcon,
} from './components/Icons';
import { AccordionStep } from './components/AccordionStep';
import { ProductCard } from './components/ProductCard';
import { PlanSection } from './components/PlanSection';
import { SecuritySummary } from './components/SecuritySummary';
import { CheckoutModal, LearnMoreModal } from './components/Modals';

const STORAGE_KEY = 'wyze_security_system_v2';

function buildInitialVariantQuantities() {
  const initial = {};
  [...CAMERAS, ...SENSORS, ...ACCESSORIES].forEach((item) => {
    initial[item.id] = { ...(item.defaultQuantities || {}) };
  });
  return initial;
}

function buildInitialColors() {
  const initial = {};
  [...CAMERAS, ...SENSORS, ...ACCESSORIES].forEach((item) => {
    initial[item.id] = item.defaultColor || 'White';
  });
  return initial;
}

function countDistinctSelected(products, variantQuantities) {
  return products.filter((product) => {
    const productVariants = variantQuantities[product.id] || {};
    return Object.values(productVariants).some((qty) => qty > 0);
  }).length;
}

const STEP_ICONS = {
  cameras: <CameraStepIcon />,
  plan: <PlanStepIcon />,
  sensors: <SensorStepIcon />,
  accessories: <ProtectionStepIcon />,
};

export default function App() {
  const [openStep, setOpenStep] = useState(1);
  const [variantQuantities, setVariantQuantities] = useState(buildInitialVariantQuantities);
  const [colors, setColors] = useState(buildInitialColors);
  const [selectedPlanId, setSelectedPlanId] = useState(INITIAL_PLAN_ID);

  const [learnMoreProduct, setLearnMoreProduct] = useState(null);
  const [checkoutSummary, setCheckoutSummary] = useState(null);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.variantQuantities) {
          setVariantQuantities((prev) => ({ ...prev, ...parsed.variantQuantities }));
        }
        if (parsed.colors) setColors((prev) => ({ ...prev, ...parsed.colors }));
        if (parsed.selectedPlanId) setSelectedPlanId(parsed.selectedPlanId);
      }
    } catch {
    }
  }, []);

  const handleQuantityChange = (productId, variant, nextQty) => {
    setVariantQuantities((prev) => ({
      ...prev,
      [productId]: {
        ...(prev[productId] || {}),
        [variant]: Math.max(0, nextQty),
      },
    }));
  };

  const handleColorChange = (productId, color) => {
    setColors((prev) => ({
      ...prev,
      [productId]: color,
    }));
  };

  const handleSaveConfiguration = () => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ variantQuantities, colors, selectedPlanId })
      );
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 4000);
    } catch {
    }
  };

  const toggleStep = (stepNum) => {
    setOpenStep((current) => (current === stepNum ? null : stepNum));
  };

  const stepCounts = {
    cameras: countDistinctSelected(CAMERAS, variantQuantities),
    plan: selectedPlanId && selectedPlanId !== 'no-plan' ? 1 : 0,
    sensors: countDistinctSelected(SENSORS, variantQuantities),
    accessories: countDistinctSelected(ACCESSORIES, variantQuantities),
  };

  const stepProducts = {
    cameras: CAMERAS,
    sensors: SENSORS,
    accessories: ACCESSORIES,
  };

  const selectedPlan = PLANS.find((p) => p.id === selectedPlanId) || PLANS[0];

  const scrollToSummary = () => {
    setOpenStep(null);
    const el = document.getElementById('security-summary');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeLearnMoreColor = learnMoreProduct
    ? colors[learnMoreProduct.id] || learnMoreProduct.defaultColor || 'White'
    : 'White';
  const activeLearnMoreQty = learnMoreProduct
    ? (variantQuantities[learnMoreProduct.id] || {})[activeLearnMoreColor] || 0
    : 0;

  return (
    <div className="page-shell">
      <main className="configurator-container">
        <h1 className="mobile-hero-title">Let&apos;s get started!</h1>

        <div className="configurator-layout">
          <div className="steps-column">
            {STEPS.map((step) => (
              <AccordionStep
                key={step.key}
                stepNumber={step.number}
                totalSteps={STEPS.length}
                title={step.title}
                icon={STEP_ICONS[step.key]}
                selectedCount={stepCounts[step.key]}
                isOpen={openStep === step.number}
                onToggle={() => toggleStep(step.number)}
              >
                {step.key === 'plan' ? (
                  <PlanSection
                    plans={PLANS}
                    selectedPlanId={selectedPlanId}
                    onSelectPlan={setSelectedPlanId}
                    onNext={() => setOpenStep(3)}
                  />
                ) : (
                  <div className="step-content-wrapper">
                    <div
                      className={`product-grid ${
                        step.key === 'cameras' ? 'product-grid--cameras' : 'product-grid--four'
                      }`}
                    >
                      {stepProducts[step.key].map((product, index, arr) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          variantQuantities={variantQuantities[product.id] || {}}
                          selectedColor={colors[product.id]}
                          onQuantityChange={handleQuantityChange}
                          onColorChange={handleColorChange}
                          onLearnMore={setLearnMoreProduct}
                          isCenteredTablet={
                            step.key === 'cameras' && index === arr.length - 1
                          }
                        />
                      ))}
                    </div>
                    <div className="step-next-row">
                      <button
                        type="button"
                        className="next-step-btn"
                        onClick={() =>
                          step.number < STEPS.length
                            ? setOpenStep(step.number + 1)
                            : scrollToSummary()
                        }
                      >
                        {step.nextLabel}
                      </button>
                    </div>
                  </div>
                )}
              </AccordionStep>
            ))}
          </div>

          <SecuritySummary
            cameras={CAMERAS}
            sensors={SENSORS}
            accessories={ACCESSORIES}
            variantQuantities={variantQuantities}
            selectedPlan={selectedPlan}
            onQuantityChange={handleQuantityChange}
            onCheckout={setCheckoutSummary}
            onSaveForLater={handleSaveConfiguration}
            onChangePlanClick={() => setOpenStep(2)}
            savedNotice={savedNotice}
          />
        </div>
      </main>

      {learnMoreProduct && (
        <LearnMoreModal
          product={learnMoreProduct}
          color={activeLearnMoreColor}
          quantity={activeLearnMoreQty}
          onAdd={handleQuantityChange}
          onClose={() => setLearnMoreProduct(null)}
        />
      )}

      {checkoutSummary && (
        <CheckoutModal
          summary={checkoutSummary}
          onClose={() => setCheckoutSummary(null)}
        />
      )}
    </div>
  );
}
