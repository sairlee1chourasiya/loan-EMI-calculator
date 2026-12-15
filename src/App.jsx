
import React, { useState } from 'react'


import Header from './components/Header'
import LoanCalculator from './components/LoanCalculator'
import RepaymentOverview from './components/RepaymentOverview'
import Footer from './components/Footer'


import './styles/screen.css'

const App = () => {

  const [loan, setLoan] = useState(null)

  return (
    <div className="app-container">

      <Header />

      <LoanCalculator onLoanChange={setLoan} />

      <RepaymentOverview loan={loan} />

      <Footer />

    </div>
  )
}

export default App
