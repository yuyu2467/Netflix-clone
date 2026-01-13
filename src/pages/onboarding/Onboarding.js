import React, { useState } from 'react';
import AgeGate from '../../components/agegate/AgeGate';
import CategoryPicker from '../../components/categorypicker/CategoryPicker';
import { categories } from '../../data/categories';

function Onboarding({ onOnboardingComplete }) {
  const [step, setStep] = useState('age'); // 'age' or 'categories'

  const handleAgeVerified = () => {
    setStep('categories');
  };

  const handleCategoriesSelected = () => {
    onOnboardingComplete();
  };

  return (
    <div>
      {step === 'age' && <AgeGate onAgeVerified={handleAgeVerified} />}
      {step === 'categories' && <CategoryPicker categories={categories} onCategoriesSelected={handleCategoriesSelected} />}
    </div>
  );
}

export default Onboarding;
