## 2024-07-29 - Form Inputs Rely on Placeholders Instead of Labels
**Learning:** I've discovered a recurring accessibility issue where form inputs use `placeholder` text instead of a proper `<label>` element. This is inaccessible to screen reader users and creates a confusing user experience once the user starts typing.
**Action:** In the future, I will specifically audit forms for this anti-pattern and, when implementing new forms, will ensure every input has a corresponding, programmatically-linked `<label>`. If a visible label is not desired, I will use a visually-hidden label.
