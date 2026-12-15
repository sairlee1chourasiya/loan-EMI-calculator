# Loan EMI Calculator

A small loan EMI calculator built with React and Vite. Enter a loan amount, interest rate and tenure to see the monthly EMI, total interest, total payment and a year-by-year balance chart.



## Features

- Inputs for loan amount, annual interest rate and tenure (number box and slider, kept in sync)
- Input validation with a clear error message under each field
- Monthly EMI, total interest and total payment
- Donut chart showing the interest share, and a principal vs interest bar
- Year-by-year remaining balance chart
- Indian currency formatting (for example ₹50,00,000)
- Responsive layout for desktop and mobile

## Validation rules

| Field         | Allowed range      |
| ------------- | ------------------ |
| Loan amount   | ₹10,000 to ₹2 crore |
| Interest rate | 0% to 40% per year |
| Tenure        | 1 to 30 years      |

If any value is outside its range, an error message is shown under that field and the results are hidden.

## EMI formula

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

- `P` = loan amount
- `r` = monthly interest rate (annual rate ÷ 12 ÷ 100)
- `n` = number of months (years × 12)

If the interest rate is 0%, EMI is simply `P ÷ n`.

Total payment = EMI × n, and total interest = total payment − P.

Example: ₹50,00,000 at 8.7% for 20 years gives an EMI of about ₹44,026.

## Tech stack

React 18, Vite, plain CSS, Lucide icons

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Project structure

```
.
├── index.html
├── package.json
├── vite.config.js
└── src
    ├── main.jsx
    ├── App.jsx                     arranges all page components
    ├── components
    │   ├── Header.jsx              page heading
    │   ├── LoanCalculator.jsx      inputs, validation, EMI calculation, donut chart
    │   ├── RepaymentOverview.jsx   repayment details and yearly balance chart
    │   └── Footer.jsx              footer
    └── styles
        ├── screen.css              global styles, imports the other stylesheets
        ├── Header.css
        ├── LoanCalculator.css
        ├── RepaymentOverview.css
        └── Footer.css
```

## Note

EMI figures are estimates. A lender's final EMI may differ.