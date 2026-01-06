## 2024-06-25 - Interactive `<span>` Anti-Pattern

**Learning:** The codebase has a recurring accessibility issue where `<span>` elements are used with `onClick` handlers for interactive controls, like close buttons. This makes them inaccessible to keyboard users and screen readers. The `SignIn.js` error message's close icon is a prime example.

**Action:** When encountering icon-only interactive elements, always implement them as a proper `<button>` with `type="button"` and a descriptive `aria-label`. This ensures they are keyboard focusable, announced correctly by assistive technologies, and don't unintentionally submit forms.
