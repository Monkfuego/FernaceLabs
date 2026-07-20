import React from 'react';
import { motion } from 'framer-motion';
import { XCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const PaymentCancel = () => {
  return (
    <div className="page-payment">
      <div className="container">
        <motion.div
          className="payment-result-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          data-testid="payment-cancel-card"
        >
          <XCircle className="payment-icon error" />
          <h1 className="payment-title">Payment Cancelled</h1>
          <p className="payment-description">
            No worries — your booking was not completed and you haven't been charged. You can try again whenever you're ready.
          </p>
          <div className="payment-actions">
            <Link to="/pricing" className="payment-button-primary">
              <ArrowLeft className="w-5 h-5 mr-2" /> Back to Pricing
            </Link>
            <Link to="/contact" className="payment-button-secondary">Contact Me Instead</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PaymentCancel;
