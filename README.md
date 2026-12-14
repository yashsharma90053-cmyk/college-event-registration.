# Campus Connect — Event Registration Form

An accessible, responsive college event registration form built with HTML, CSS and vanilla JavaScript.

## Features

- Required name, email, phone, study year, workshop and terms fields.
- Validates email format and exactly 10 phone digits.
- Shows all validation errors together on an empty submission.
- Clears each error as the related field is corrected.
- Uses labels, fieldsets, `aria-describedby`, `aria-invalid` and live error regions.
- Keyboard-friendly controls with a visible focus outline.
- Displays a registration summary without reloading the page.
- Responsive layout for mobile and desktop.

## Run locally

Download or clone this repository, then open `index.html` in a browser. No build tools or dependencies are required.

## Publish with GitHub Pages

1. Create a **public** repository on GitHub (for example, `college-event-registration`).
2. Upload `index.html`, `style.css`, `script.js` and this `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then click **Save**.
6. Wait for the deployment to finish. Your site URL will look like:

   `https://YOUR-GITHUB-USERNAME.github.io/college-event-registration/`

7. Add that published URL to this README under the **Live demo** heading.

## Live demo

_Add your GitHub Pages URL here after deployment._

## Accessibility and validation test checklist

- [ ] Submit the empty form: all six required field errors appear at once.
- [ ] Enter an invalid email, then correct it: its error disappears.
- [ ] Enter fewer or more than 10 phone digits, then correct it: its error disappears.
- [ ] Leave the workshop unselected and terms unchecked: both errors appear.
- [ ] Use only Tab, Shift+Tab, Space, arrow keys and Enter to complete the form.
- [ ] Confirm focus is visibly outlined.
- [ ] Confirm screen readers announce error text and the confirmation heading.
- [ ] Submit valid details: a summary appears without a page reload.
