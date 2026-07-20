import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Loader2, Home, Calendar } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { getPaymentStatus } from '../utils/api';

const POLL_INTERVAL = 2000;
const MAX_ATTEMPTS = 8;

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [status, setStatus] = useState('checking'); // checking | paid | timeout | error
  const [service, setService] = useState('');

  useEffect(() => {
    if (!sessionId) {
      setStatus('error');
      return;
    }
    let attempts = 0;
    let timer;

    const poll = async () => {
      try {
        const data = await getPaymentStatus(sessionId);
        if (data.service) setService(data.service);
        if (data.payment_status === 'paid') {
          setStatus('paid');
          return;
        }
        if (data.status === 'expired' || data.payment_status === 'failed') {
          setStatus('error');
          return;
        }
        attempts += 1;
        if (attempts >= MAX_ATTEMPTS) {
          setStatus('timeout');
          return;
        }
        timer = setTimeout(poll, POLL_INTERVAL);
      } catch (e) {
        attempts += 1;
        if (attempts >= MAX_ATTEMPTS) {
          setStatus('error');
          return;
        }
        timer = setTimeout(poll, POLL_INTERVAL);
      }
    };

    poll();
    return () => clearTimeout(timer);
  }, [sessionId]);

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
          {status === 'checking' && (
            <>
              <Loader2 className="payment-icon spin" />
              <h1 className="payment-title">Confirming your payment...</h1>
              <p className="payment-description">Please wait a moment while we verify your booking.</p>
            </>
          )}

          {status === 'paid' && (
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
          )}

          {status === 'timeout' && (
            <>
              <Loader2 className="payment-icon" />
              <h1 className="payment-title">Still processing</h1>
              <p className="payment-description">
                Your payment is taking a little longer than usual. If you completed checkout, you'll receive a confirmation email shortly.
              </p>
              <div className="payment-actions">
                <Link to="/" className="payment-button-primary">
                  <Home className="w-5 h-5 mr-2" /> Back to Home
                </Link>
              </div>
            </>
          )}

          {status === 'error' && (
            <>
              <XCircle className="payment-icon error" />
              <h1 className="payment-title">Something went wrong</h1>
              <p className="payment-description">
                We couldn't confirm your payment. If you were charged, please contact me and I'll sort it out right away.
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
