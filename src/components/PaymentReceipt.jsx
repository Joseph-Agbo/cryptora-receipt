import React from "react";
import "./PaymentReceipt.css";

function PaymentReceipt() {
  return (
    <div className="receipt-page">
      <div className="receipt">

        <header className="header">
          <h1>Cryptora<span>HQ</span></h1>
          <p>Invest • Earn • Grow</p>
        </header>

        <div className="demo-label">
          CRYPTORA PAYMENT RECEIPT
        </div>

        <div className="success-icon">✓</div>

        <h2>
          Payment <span>Successful!</span>
        </h2>

        <p className="message">
          Payment confirmation interface.
          <br />
          1000 USDT amount.
        </p>

        <div className="amount-box">
          <div>
            <p>Amount</p>
            <h3>1000 USDT</h3>
            <span>Value: $1,000 USD</span>
          </div>

          <div>
            <p>Status</p>
            <strong>PAYMENT STATUS</strong>
            <p>Date & Time</p>
            <span>Dec 2, 2026 | 14:30 pm</span>
          </div>
        </div>

        <h3 className="details-title">
          Transaction Details
        </h3>

        <div className="details">
          <p>Transaction ID:</p>
          <span>8f3a9c2d7b1e4f6a5c0d8e2b9a7f1c3d6e4b8a0f2c5d9e1b7a3f6c8d0e2b4a5f</span>

          <p>Network:</p>
          <span>TRC20</span>

          <p>From:</p>
          <span>CryptoraHQ Platform</span>

          <p>To:</p>
          <span>TQ8Yx7mKp3Nw4Zf6Hj9Vb2Rc5Ld8Aa1XqP</span>

          <p>Amount:</p>
          <span>1000 USDT</span>

          <p>Fee:</p>
          <span>6.8 TRX</span>
        </div>

        <button type="button" className="download-btn"
          >
          Your Best Crypto Platform
        </button>

        <footer>
          CryptoraHQ Payment Receipt
        </footer>

      </div>
    </div>
  );
}

export default PaymentReceipt;