import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, MessageCircle, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const BookingModal = ({ isOpen, onClose, service }) => {
  const whatsappText = encodeURIComponent(
    `Hi Fernace Labs, I'd like a free consultation regarding: ${service || 'a new project'}.`
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop-noir"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-card-noir"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            data-testid="booking-modal"
          >
            <button
              type="button"
              className="modal-close-noir"
              onClick={onClose}
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="noir-eyebrow">Free 30-Min Consultation</span>
            <h2 className="modal-title-noir">{service || 'Discovery Call'}</h2>
            <p className="modal-sub-noir">
              No consultation fee—call or message us directly on WhatsApp and we’ll walk through
              your scope, timeline, and pricing.
            </p>

            <div className="modal-number-box">
              <span className="modal-number-label">Direct Phone &amp; WhatsApp</span>
              <strong className="modal-number-val">+91 7877306409</strong>
            </div>

            <div className="modal-actions-noir">
              <a href="tel:+917877306409" className="kelder-v2-btn-primary modal-btn-full">
                <Phone className="w-4 h-4" />
                <span>Call +91 7877306409</span>
              </a>

              <a
                href={`https://wa.me/917877306409?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="aistudio-btn-emerald modal-btn-full"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <Link
                to={`/contact?service=${encodeURIComponent(service || '')}`}
                onClick={onClose}
                className="noir-btn-ghost modal-btn-full"
              >
                <Mail className="w-4 h-4" />
                <span>Send Written Project Brief</span>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;
