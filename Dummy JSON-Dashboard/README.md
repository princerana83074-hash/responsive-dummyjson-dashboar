# DummyJSON Dashboard

A responsive multi-page dashboard built with HTML, CSS, and JavaScript. It fetches and displays real-time data from the DummyJSON API.

## Features

- Multi-page website: Home, Users, Products, Carts, and Quotes
- Fetches live data using the Fetch API and async/await
- User search, gender filtering, and name sorting
- Product search, category filtering, and price sorting
- Cart search and total-price sorting
- Quote search and author sorting
- Responsive sticky navigation bar with mobile hamburger menu
- Dark mode toggle
- Loading spinner, error handling, and no-data messages
- Responsive design for mobile, tablet, laptop, and desktop

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Fetch API
- DummyJSON API

## APIs Used

- [Users API](https://dummyjson.com/users)
- [Products API](https://dummyjson.com/products)
- [Carts API](https://dummyjson.com/carts)
- [Quotes API](https://dummyjson.com/quotes)

## Project Structure

```text
dummyjson-dashboard/
├── index.html
├── users.html
├── products.html
├── carts.html
├── quotes.html
├── css/
│   ├── style.css
│   ├── navbar.css
│   ├── footer.css
│   ├── cards.css
│   └── responsive.css
├── js/
│   ├── index.js
│   ├── users.js
│   ├── products.js
│   ├── carts.js
│   └── quotes.js
└── README.md