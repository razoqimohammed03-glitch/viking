'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CustomerDetails } from '@/components/checkout/customer-details';
import { DateTimePicker } from '@/components/checkout/date-time-picker';
import { PaymentMethod } from '@/components/checkout/payment-method';
import { Confirmation } from '@/components/checkout/confirmation';
import { StepIndicator } from '@/components/checkout/step-indicator';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/cart-context';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const steps = ['Dina uppgifter', 'Datum & tid', 'Betalning', 'Bekräftelse'];

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const { state, clearCart, total } = useCart();

  const next = () => setCurrentStep((p) => Math.min(p + 1, steps.length - 1));
  const prev = () => setCurrentStep((p) => Math.max(p - 1, 0));

  const handlePlaceOrder = () => {
    // Here you would submit to API
    clearCart();
    setCurrentStep(3);
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-32">
      <StepIndicator steps={steps} current={currentStep} />
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="mt-12"
        >
          {currentStep === 0 && <CustomerDetails />}
          {currentStep === 1 && <DateTimePicker />}
          {currentStep === 2 && <PaymentMethod />}
          {currentStep === 3 && <Confirmation />}
        </motion.div>
      </AnimatePresence>

      {currentStep < 3 && (
        <div className="flex justify-between mt-10">
          <Button variant="outline" onClick={prev} disabled={currentStep === 0}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Tillbaka
          </Button>
          {currentStep < 2 ? (
            <Button onClick={next}>
              Nästa <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button onClick={handlePlaceOrder} size="lg">
              Betala {total} kr
            </Button>
          )}
        </div>
      )}
    </div>
  );
}