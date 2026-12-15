import React, { useState, useEffect } from 'react'

const LoanCalculator = ({ onLoanChange }) => {

  const [amount, setAmount] = useState(5000000)
  const [rate, setRate] = useState(8.7)
  const [tenure, setTenure] = useState(20)

  const months = tenure * 12
  const monthlyRate = rate / 12 / 100

  let emi = 0

  if (amount > 0 && months > 0) {
    if (monthlyRate === 0) {
      emi = amount / months
    } else {
      emi = amount * monthlyRate *
        Math.pow(1 + monthlyRate, months) /
        (Math.pow(1 + monthlyRate, months) - 1)
    }
  }

  const totalPayment = emi * months
  const totalInterest = totalPayment - amount

  const formatMoney = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value)
  }

  useEffect(() => {
    if (amount >= 10000 && rate >= 0 && rate <= 40 && tenure >= 1 && tenure <= 30) {
      onLoanChange({
        principal: amount,
        emi: emi,
        totalInterest: totalInterest,
        totalPayment: totalPayment,
        months: months,
        monthlyRate: monthlyRate
      })
    } else {
      onLoanChange(null)
    }
  }, [amount, rate, tenure])

  return (
    <section className="hero-grid">

      <div className="hero-input-card">

        {/* Loan Amount */}

        <div className="form-field">

          <div className="field-heading">
            <label>Loan Amount</label>

            <div className="number-input">
              ₹
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
              />
            </div>
          </div>

          <input
            className="range-input"
            type="range"
            min="10000"
            max="20000000"
            step="10000"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
          />

          <div className="range-labels">
            <span>₹10,000</span>
            <span>₹2 crore</span>
          </div>

        </div>

        {/* Interest Rate */}

        <div className="form-field">

          <div className="field-heading">
            <label>Interest Rate (per year)</label>

            <div className="number-input">
              <input
                type="number"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
              />
              %
            </div>
          </div>

          <input
            className="range-input"
            type="range"
            min="0"
            max="40"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
          />

          <div className="range-labels">
            <span>0%</span>
            <span>40%</span>
          </div>

        </div>

        {/* Loan Tenure */}

        <div className="form-field last-field">

          <div className="field-heading">
            <label>Loan Tenure</label>

            <div className="number-input">
              <input
                type="number"
                min="1"
                max="30"
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
              />
              <span>Years</span>
            </div>
          </div>

          <input
            className="range-input"
            type="range"
            min="1"
            max="30"
            value={tenure}
            onChange={(e) => setTenure(Number(e.target.value))}
          />

          <div className="range-labels">
            <span>1 Year</span>
            <span>30 Years</span>
          </div>

        </div>

      </div>

      {/* EMI Result */}

      <div className="hero-result-card">

        <p className="result-caption">Your monthly EMI</p>

        <div className="hero-emi">
          {amount >= 10000 && rate <= 40 && rate >= 0 && tenure >= 1 && tenure <= 30
            ? formatMoney(emi)
            : 'Invalid Input'}
        </div>

        {amount >= 10000 && rate <= 40 && rate >= 0 && tenure >= 1 && tenure <= 30 && (
          <>
            <div
              className="donut-chart"
              style={{
                background: `conic-gradient(#659bec 0% ${amount / totalPayment * 100}%, #f3a63c ${amount / totalPayment * 100}% 100%)`
              }}
            >
              <div className="donut-center">
                <strong>{Math.round(totalInterest / totalPayment * 100)}%</strong>
                <span>Interest Share</span>
              </div>
            </div>

            <div className="hero-summary-row">
              <span>Principal Amount</span>
              <strong>{formatMoney(amount)}</strong>
            </div>

            <div className="hero-summary-row">
              <span>Total Interest</span>
              <strong>{formatMoney(totalInterest)}</strong>
            </div>

            <div className="hero-total-row">
              <span>Total Payment</span>
              <strong>{formatMoney(totalPayment)}</strong>
            </div>
          </>
        )}

      </div>

    </section>
  )
}

export default LoanCalculator