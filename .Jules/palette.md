## 2025-05-15 - Improving Form Accessibility in SignIn Component

**Learning:** This application sometimes relies on placeholders instead of visible labels for a minimalist look. Using a `.visuallyHidden` utility class allows us to add semantic `<label>` elements that are accessible to screen readers without changing the visual layout. Additionally, interactive elements like error dismissals should be semantic `<button>` elements rather than `<span>` to ensure keyboard focusability and ARIA support.

**Action:** Use the `.visuallyHidden` class in `src/App.css` for any future form inputs that lack visible labels, and always prefer `<button>` for interactive controls.
