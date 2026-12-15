
import React from 'react'

const RepaymentOverview = ({ loan }) => {

  if (!loan) {
    return (
      <section className="repayment-card">
        <h2>Your repayment overview</h2>
        <p>Please enter valid loan details.</p>
      </section>
    )
  }

  const formatMoney = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value)
  }

  const interestPercentage =
    (loan.totalInterest / loan.totalPayment) * 100

  let balance = loan.principal
  const yearlyBalance = []

  for (let year = 1; year <= Math.ceil(loan.months / 12); year++) {

    for (let month = 1; month <= 12 && (year - 1) * 12 + month <= loan.months; month++) {
      const interest = balance * loan.monthlyRate
      balance = Math.max(0, balance - (loan.emi - interest))
    }

    yearlyBalance.push({
      year: year,
      balance: balance
    })
  }

  return (
    <section className="repayment-card">

      <h2>Your repayment overview</h2>

      <h3>{formatMoney(loan.emi)}</h3>

      <div className="repayment-bar">
        <div
          className="repayment-principal"
          style={{ width: `${100 - interestPercentage}%` }}
        ></div>

        <div
          className="repayment-interest"
          style={{ width: `${interestPercentage}%` }}
        ></div>
      </div>

      <div className="repayment-breakdown">

        <div className="repayment-line">
          <span>Principal Amount</span>
          <strong>{formatMoney(loan.principal)}</strong>
        </div>

        <div className="repayment-line">
          <span>Total Interest</span>
          <strong>{formatMoney(loan.totalInterest)}</strong>
        </div>

        <div className="repayment-line grand-total">
          <span>Total Payment</span>
          <strong>{formatMoney(loan.totalPayment)}</strong>
        </div>

      </div>

      <div className="balance-chart-section">

        <h3>Balance left, year by year</h3>

        <p>Each bar shows your remaining loan balance.</p>

        <div className="balance-bars">

          {yearlyBalance.map((item) => (

            <div className="balance-bar-item" key={item.year}>

              <div className="balance-bar-track">
                <div
                  className="balance-bar-fill"
                  style={{
                    height: `${item.balance / loan.principal * 100}%`
                  }}
                ></div>
              </div>

              <span>Year {item.year}</span>

              <small>{formatMoney(item.balance)}</small>

            </div>

          ))}

        </div>

      </div>

      <p className="formula-disclaimer">
        EMI is calculated using the standard monthly reducing balance formula.
        Figures are estimates and your lender's final EMI may differ.
      </p>

    </section>
  )
}

export default RepaymentOverview
