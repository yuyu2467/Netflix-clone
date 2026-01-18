## 2024-07-25 - Replace System Alerts with In-App Notifications

**Learning:** System-level `alert()`s are disruptive and break the flow of the user experience. They are not easily styleable and can feel disconnected from the application's design. For critical session-related events like timeouts, a modal or notification component integrated within the app provides a much smoother, more professional, and accessible experience.

**Action:** Avoid using `alert()` for user notifications. Instead, create and use in-app components (e.g., modals, banners, toasts) that can be styled to match the UI and given appropriate ARIA roles (`alert`, `dialog`) to ensure they are accessible to all users.
