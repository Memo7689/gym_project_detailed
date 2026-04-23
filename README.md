# IronBeast Gym — Static Website

A complete multi-page gym website built with **plain HTML, CSS, and JavaScript**. Uses LocalStorage for users, cart, and contact messages. No frameworks, no build step.

## Structure

```
gym/
├── index.html          + css/index.css      + js/index.js
├── signup.html         + css/signup.css     + js/signup.js
├── signin.html         + css/signin.css     + js/signin.js
├── about.html          + css/about.css      + js/about.js
├── contact.html        + css/contact.css    + js/contact.js
├── shop.html           + css/shop.css       + js/shop.js
├── product.html        + css/product.css    + js/product.js
├── checkout.html       + css/checkout.css   + js/checkout.js
├── css/base.css        ← shared design system (nav, footer, buttons, colors)
├── js/base.js          ← shared logic (products list, auth, cart, navbar render)
└── images/             ← all product + hero images
```

Each page has its **own** dedicated CSS and JS file, plus the shared `base.css` / `base.js` for the navbar, footer, and helper functions.

## How to run

Just open `index.html` in your browser — no server required.

## Features

- **Signup**: name + email + password validation, stored in LocalStorage
- **Signin**: validates against stored users, error message on wrong credentials
- **Home**: hero, why-us features, services, featured products
- **About**: story, animated stats, mission, services list
- **Contact**: validated form (messages saved to LocalStorage)
- **Shop**: 6 products with category filter (All / Supplements / Equipment / Apparel / Accessories)
- **Product Details**: dedicated page per product with image, name, price, description, Buy + Add to Cart
- **Checkout**: full cart with quantity, remove, free shipping over $50, confirm purchase (requires login)
- **Bonus**: cart system, product filter, form validation, mobile menu, dark UI, toasts

## Tech

- HTML5, CSS3, vanilla JavaScript
- LocalStorage for persistence
- DOM manipulation for all dynamic content
