## 2025-01-30 - Improving Sign-In Form Accessibility
**Learning:** For a11y, `visuallyHidden` is a essential utility for forms that rely on placeholders. Also, `role="alert"` should be used for dynamic error containers. Non-semantic elements like `<span>` used as buttons must be converted to `<button>` with a reset CSS style.
**Action:** Always check for missing `<label>`s and non-semantic buttons in form components. Use a standard `.visuallyHidden` class for better a11y without affecting the visual design.

## 2025-01-30 - SPA Verification Constraints
**Learning:** When using `http.server` to verify a production build of an SPA, direct deep-linking (e.g., `/signIn`) will fail with 404 because the server doesn't know to redirect to `index.html`.
**Action:** Start Playwright tests at the root `/` and use UI interactions to navigate to the target page, or configure the server for SPA routing.
