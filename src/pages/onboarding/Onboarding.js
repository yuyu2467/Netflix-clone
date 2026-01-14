import React, { useState, useEffect } from 'react';
import AgeGate from '../../components/agegate/AgeGate';
import CategoryPicker from '../../components/categorypicker/CategoryPicker';

const Onboarding = (props) => {
  const [step, setStep] = useState('age');

  useEffect(() => {
    const ageVerified = localStorage.getItem('ageVerified');
    const selectedCategories = localStorage.getItem('selectedCategories');

    if (ageVerified !== 'true') {
      setStep('age');
    } else if (!selectedCategories) {
      setStep('categories');
    } else {
      props.history.push('/signIn');
    }
  }, [props.history]);

  const handleAgeVerified = () => {
    setStep('categories');
  };

  const handleCategoriesSelected = () => {
    props.history.push('/signIn');
  };

  if (step === 'age') {
    return <AgeGate onAgeVerified={handleAgeVerified} />;
  }

  if (step === 'categories') {
    return <CategoryPicker onCategoriesSelected={handleCategoriesSelected} />;
  }

  return null;
};

export default Onboarding;
