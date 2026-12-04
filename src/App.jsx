import React, { useEffect, useState } from 'react';
import { ACCESSORIES, CAMERAS, PLANS, SENSORS } from './data/products';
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
import {
  CheckoutModal,
  LearnMoreModal,
  SaveSystemModal,
} from './components/Modals';

const STORAGE_KEY = 'wyze_security_system_v1';

function buildInitialQuantities() {
  const initial = {};
  [...CAMERAS, ...SENSORS, ...ACCESSORIES].forEach((item) => {
    initial[item.id] = item.defaultQty || 0;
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

export default function App() {
  const [openStep, setOpenStep] = useState(1);
  const [quantities, setQuantities] = useState(buildInitialQuantities);
  const [colors, setColors] = useState(buildInitialColors);
  const [selectedPlanId, setSelectedPlanId] = useState('cam-unlimited');

  const [learnMoreProduct, setLearnMoreProduct] = useState(null);
  const [checkoutSummary, setCheckoutSummary] = useState(null);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.quantities) setQuantities((prev) => ({ ...prev, ...parsed.quantities }));
        if (parsed.colors) setColors((prev) => ({ ...prev, ...parsed.colors }));
        if (parsed.selectedPlanId) setSelectedPlanId(parsed.selectedPlanId);
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const handleQuantityChange = (productId, nextQty) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(0, nextQty),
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
        JSON.stringify({ quantities, colors, selectedPlanId })
      );
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 4000);
    } catch {
      // Ignore storage write errors
    }
  };

  const toggleStep = (stepNum) => {
    setOpenStep((current) => (current === stepNum ? null : stepNum));
  };

  const cameraSelectedCount = CAMERAS.filter((c) => (quantities[c.id] || 0) > 0).length;
  const planSelectedCount = selectedPlanId && selectedPlanId !== 'no-plan' ? 1 : 0;
  const sensorSelectedCount = SENSORS.filter((s) => (quantities[s.id] || 0) > 0).length;
  const accessorySelectedCount = ACCESSORIES.filter((a) => (quantities[a.id] || 0) > 0).length;

  const selectedPlan = PLANS.find((p) => p.id === selectedPlanId) || PLANS[0];

  const scrollToSummary = () => {
    setOpenStep(null);
    const el = document.getElementById('security-summary');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="page-shell">
      <main className="configurator-container">
        <h1 className="mobile-hero-title">Let&apos;s get started!</h1>

        <div className="configurator-layout">
          <div className="steps-column">
            <AccordionStep
              stepNumber={1}
              title="Choose your cameras"
              icon={<CameraStepIcon />}
              selectedCount={cameraSelectedCount}
              isOpen={openStep === 1}
              onToggle={() => toggleStep(1)}
            >
              <div className="step-content-wrapper">
                <div className="product-grid product-grid--cameras">
                  {CAMERAS.map((camera, index) => (
                    <ProductCard
                      key={camera.id}
                      product={camera}
                      quantity={quantities[camera.id] || 0}
                      selectedColor={colors[camera.id]}
                      onQuantityChange={handleQuantityChange}
                      onColorChange={handleColorChange}
                      onLearnMore={setLearnMoreProduct}
                      isCenteredTablet={index === CAMERAS.length - 1}
                    />
                  ))}
                </div>
                <div className="step-next-row">
                  <button
                    type="button"
                    className="next-step-btn"
                    onClick={() => setOpenStep(2)}
                  >
                    Next: Choose your plan
                  </button>
                </div>
              </div>
            </AccordionStep>

            <AccordionStep
              stepNumber={2}
              title="Choose your plan"
              icon={<PlanStepIcon />}
              selectedCount={planSelectedCount}
              isOpen={openStep === 2}
              onToggle={() => toggleStep(2)}
            >
              <PlanSection
                plans={PLANS}
                selectedPlanId={selectedPlanId}
                onSelectPlan={setSelectedPlanId}
                onNext={() => setOpenStep(3)}
              />
            </AccordionStep>

            <AccordionStep
              stepNumber={3}
              title="Choose your sensors"
              icon={<SensorStepIcon />}
              selectedCount={sensorSelectedCount}
              isOpen={openStep === 3}
              onToggle={() => toggleStep(3)}
            >
              <div className="step-content-wrapper">
                <div className="product-grid product-grid--four">
                  {SENSORS.map((sensor) => (
                    <ProductCard
                      key={sensor.id}
                      product={sensor}
                      quantity={quantities[sensor.id] || 0}
                      selectedColor={colors[sensor.id]}
                      onQuantityChange={handleQuantityChange}
                      onColorChange={handleColorChange}
                      onLearnMore={setLearnMoreProduct}
                    />
                  ))}
                </div>
                <div className="step-next-row">
                  <button
                    type="button"
                    className="next-step-btn"
                    onClick={() => setOpenStep(4)}
                  >
                    Next: Add extra protection
                  </button>
                </div>
              </div>
            </AccordionStep>

            <AccordionStep
              stepNumber={4}
              title="Add extra protection"
              icon={<ProtectionStepIcon />}
              selectedCount={accessorySelectedCount}
              isOpen={openStep === 4}
              onToggle={() => toggleStep(4)}
            >
              <div className="step-content-wrapper">
                <div className="product-grid product-grid--four">
                  {ACCESSORIES.map((item) => (
                    <ProductCard
                      key={item.id}
                      product={item}
                      quantity={quantities[item.id] || 0}
                      selectedColor={colors[item.id]}
                      onQuantityChange={handleQuantityChange}
                      onColorChange={handleColorChange}
                      onLearnMore={setLearnMoreProduct}
                    />
                  ))}
                </div>
                <div className="step-next-row">
                  <button
                    type="button"
                    className="next-step-btn"
                    onClick={scrollToSummary}
                  >
                    Review your security system
                  </button>
                </div>
              </div>
            </AccordionStep>
          </div>

          <SecuritySummary
            cameras={CAMERAS}
            sensors={SENSORS}
            accessories={ACCESSORIES}
            quantities={quantities}
            colors={colors}
            selectedPlan={selectedPlan}
            onQuantityChange={handleQuantityChange}
            onCheckout={setCheckoutSummary}
            onSaveForLater={() => setIsSaveModalOpen(true)}
            onChangePlanClick={() => setOpenStep(2)}
            savedNotice={savedNotice}
          />
        </div>
      </main>

      {learnMoreProduct && (
        <LearnMoreModal
          product={learnMoreProduct}
          color={colors[learnMoreProduct.id]}
          quantity={quantities[learnMoreProduct.id] || 0}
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

      {isSaveModalOpen && (
        <SaveSystemModal
          isOpen={isSaveModalOpen}
          onSaveEmail={handleSaveConfiguration}
          onClose={() => setIsSaveModalOpen(false)}
        />
      )}
    </div>
  );
}

