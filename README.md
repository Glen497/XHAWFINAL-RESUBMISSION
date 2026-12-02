# Pawsitive Pet Academy

## Purpose
An assignment website for Pawsitive Pet Academy, a Durban pet care and animal training academy founded by Sarah Smith. The site introduces the academy, presents its courses, calculates course fees and demonstrates client-side enquiry validation.

## Pages and features
- `index.html`: photo-led home page, academy benefits, featured courses and sample testimonials.
- `about.html`: academy background, founder, mission, vision, values and animal-welfare approach.
- `courses.html`: seven detailed courses with duration, price, course content, search and duration filters.
- `fees.html`: multiple-course dropdown selection, duplicate prevention, live subtotal/discount/VAT calculations, customer validation, invoice generation and printing.
- `contact.html`: contact information, business hours, map, social links and validated enquiry form.
- `style.css` and `site-enhancements.css`: shared responsive presentation and print styles.
- `script.js`: mobile navigation, course filtering, calculator, invoice and form validation.

## Technologies
HTML5, CSS3 and vanilla JavaScript. No build step or package installation is required. Images and web fonts are loaded from external services and therefore require an internet connection.

## Run locally
Open `index.html` directly in a modern browser, or serve this folder with any static web server. The site is suitable for GitHub Pages because it uses relative page links and has no server-side dependencies.

## Fee calculation
The calculator applies a discount to the course subtotal, then calculates 15% VAT on the discounted amount:
- One course: 0%
- Two courses: 5%
- Three courses: 10%
- Four or more courses: 15%

The VAT rate is configurable in `script.js` (`vatRate`) and is included for the assignment scenario only. Confirm actual VAT registration and tax treatment before using an invoice commercially.


