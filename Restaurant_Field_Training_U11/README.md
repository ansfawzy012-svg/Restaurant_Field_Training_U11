# Basil & Stone — Unit 11 Field Training Project

A responsive restaurant website built to cover the practical tasks in **Unit 11: Introduction to JavaScript**.

## Project features
- HTML page structure and navigation links (Home, About, Menu, Gallery, Contact)
- Quicksand Google Font and Font Awesome icons
- CSS reset, smooth scrolling, hero overlay, responsive layouts
- About Us, Special Offers, two-column menu with prices, schedule banner, gallery, and contact form
- JavaScript mobile navigation toggle using `classList.toggle()`
- Menu filtering using `data-category` attributes
- Gallery lightbox image preview
- Contact form validation for required fields and email format
- ES6 modules split into `utils.js`, `ui.js`, and `main.js`

## Folder structure
```text
Restaurant_Field_Training_U11/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── utils.js
│   ├── ui.js
│   └── main.js
└── assets/
```

## How to run
1. Extract the ZIP file.
2. Open the extracted folder in VS Code.
3. Run `index.html` using the **Live Server** extension (recommended).
4. Make sure you have an internet connection for Google Fonts, Font Awesome, and the sample Unsplash photos.

> Note: The contact form is a front-end demonstration. It validates the fields but does not send email because no backend service is connected.

## Suggested practical demonstration
1. Resize the browser to show the responsive mobile navigation.
2. Open Menu and click Starters / Main dishes / Desserts to demonstrate filtering.
3. Open a gallery photo to demonstrate the lightbox, then close it with X or Escape.
4. Submit the contact form empty, with an invalid email, and then with valid sample data.
