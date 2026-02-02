## 2025-05-14 - Mandatory Onboarding Flow

### Learning
Implemented a mandatory onboarding flow requiring age verification and category selection. Fixed a critical UX issue where the 30-minute minor restriction could be bypassed by refreshing the page. Switching from localStorage to sessionStorage ensures the "per-visit" requirement is met and enhances privacy.

### Action
- Created `Onboarding` component with multi-step logic.
- Updated `App.js` to enforce onboarding using `sessionStorage`.
- Fixed session end logic to clear all onboarding state on timeout.
- Corrected grammar typo "You're age" to "Your age" in user-facing disclaimer.
- Cleaned up development artifacts from the repository.
