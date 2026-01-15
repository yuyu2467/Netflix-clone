import React, { useState } from 'react';
import AgeGate from '../../components/agegate/AgeGate';
import CategoryPicker from '../../components/categorypicker/CategoryPicker';

const Onboarding = ({ history }) => {
  const [step, setStep] = useState(localStorage.getItem('ageVerified') ? 'categoryPicker' : 'ageGate');

  const handleAgeVerified = () => {
    setStep('categoryPicker');
  };

  const handleCategoriesSelected = () => {
    history.push('/');
  };

  if (step === 'ageGate') {
    return <AgeGate onAgeVerified={handleAgeVerified} />;
  }

  if (step === 'categoryPicker') {
    return <CategoryPicker onCategoriesSelected={handleCategoriesSelected} />;
  }

  return null;
};

export default Onboarding;
