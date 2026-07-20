import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Home, Calendar } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const status = searchParams.get('status');
  const service = searchParams.get('service');
  const isPaid = status === 'paid';

  return (
    <div className="page-payment">
      <div className="container">
        <motion.div
          className="payment-result-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          data-testid="payment-success-card"
        >
          {isPaid ? (
            <>
              <CheckCircle2 className="payment-icon success" />
              <h1 className="payment-title">Booking Confirmed!</h1>
              <p className="payment-description">
                Thank you for booking a call{service ? ` about ${service}` : ''}. A confirmation email is on its way — I'll reach out within 24 hours to schedule your consultation.
              </p>
              <div className="payment-actions">
                <Link to="/" className="payment-button-primary">
                  <Home className="w-5 h-5 mr-2" /> Back to Home
                </Link>
                <Link to="/demo" className="payment-button-secondary">
                  <Calendar className="w-5 h-5 mr-2" /> Explore Demos
                </Link>
              </div>
            </>
          ) : (
            <>
              <XCircle className="payment-icon error" />
              <h1 className="payment-title">Payment could not be confirmed</h1>
              <p className="payment-description">
                We couldn't verify your payment. If you were charged, please contact me and I'll sort it out right away.
              </p>
              <div className="payment-actions">
                <Link to="/pricing" className="payment-button-primary">Try Again</Link>
                <Link to="/contact" className="payment-button-secondary">Contact Me</Link>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
