import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams, useLocation } from 'react-router-dom';
import { Mail, MapPin, Clock, Send, Copy, Check, ArrowUpRight } from 'lucide-react';
import { toast } from 'sonner';
import { submitInquiry } from '../utils/api';
import { allExpertiseTags } from '../mockData';
import RagScopeAssistant from '../components/RagScopeAssistant';
import SeoHead from '../components/SeoHead';

const BUDGET_OPTIONS = [
  { value: '20k-50k', label: '₹20k–₹50k / $600–$1.5k' },
  { value: '2k-5k', label: '₹50k–₹1.5L / $1.5k–$5k' },
  { value: '5k-15k', label: '₹1.5L–₹4L / $5k–$15k' },
  { value: '15k-35k', label: '₹4L–₹10L / $15k–$35k' },
  { value: '35k+', label: '₹10L+ / $35k+' },
  { value: 'flexible', label: 'Let’s Scope' },
];

const NEXT_STEPS = [
  {
    step: '01',
    title: 'Plain-English Discovery',
    detail: 'No tech jargon required. We map out your goals, users, and must-have features.',
  },
  {
    step: '02',
    title: 'Transparent Proposal',
    detail: 'Within 24 hours you receive a clear scope, timeline, and India (INR) or Global (USD) quote.',
  },
  {
    step: '03',
    title: 'Sprint Delivery',
    detail: 'We ship in 2-week milestones with live staging previews and full training at handover.',
  },
];

const Contact = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const initialService = searchParams.get('service');
  const ragPrefill = location.state?.ragPrefill;

  const [selectedServices, setSelectedServices] = useState(() => {
    if (ragPrefill?.services?.length) return ragPrefill.services;
    return initialService ? [initialService] : [];
  });
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: ragPrefill?.budget || '',
    message: ragPrefill?.message || '',
  });

  useEffect(() => {
    if (initialService) {
      setSelectedServices((prev) =>
        prev.includes(initialService) ? prev : [...prev, initialService]
      );
    }
  }, [initialService]);

  const applyRagPrefill = (prefill) => {
    if (!prefill) return;
    setSelectedServices(prefill.services || []);
    setFormData((prev) => ({
      ...prev,
      budget: prefill.budget || prev.budget,
      message: prefill.message || prev.message,
    }));
    toast.success('Project brief auto-filled from your goal');
  };

  const toggleService = (label) => {
    setSelectedServices((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('info@fernace.tech');
    setCopied(true);
    toast.success('Email copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const serviceSummary =
      selectedServices.length > 0
        ? selectedServices.join(', ')
        : formData.company
        ? `General (${formData.company})`
        : 'General Inquiry';

    const budgetLabel =
      BUDGET_OPTIONS.find((b) => b.value === formData.budget)?.label || formData.budget;

    try {
      await submitInquiry({
        name: formData.name,
        email: formData.email,
        service: serviceSummary,
        message: formData.message,
        company: formData.company,
        budget: budgetLabel,
      });
      toast.success('Brief Received', {
        description: "Thank you. We'll respond within 24 hours with next steps.",
      });
      setFormData({ name: '', email: '', company: '', budget: '', message: '' });
      setSelectedServices([]);
    } catch (err) {
      toast.error('Could not send message', {
        description: 'Please try again in a moment or email us directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-contact-editorial">
      <SeoHead
        title="Contact & Start a Project — Fernace Labs"
        description="Start a project with Fernace Labs. Call or WhatsApp +91 7877306409 or email info@fernace.tech."
        path="/contact"
      />
      <section className="contact-hero-editorial">
        <div className="container">
          <motion.div
            className="contact-hero-inner"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span className="section-eyebrow">Start a Conversation</span>
            <h1 className="contact-editorial-title">
              Let’s build something <span className="italic-accent">remarkable.</span>
            </h1>
            <p className="contact-editorial-subtitle">
              Tell us what you’re launching or automating. Use our smart guide below if you’re
              unsure what to pick—it will recommend and fill your brief automatically.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="contact-main-editorial">
        <div className="container">
          <div style={{ marginBottom: '2.5rem' }}>
            <RagScopeAssistant compact onApplyPrefill={applyRagPrefill} />
          </div>

          <div className="contact-split-grid">
            <motion.aside
              className="contact-sidebar"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="contact-channel-card">
                <span className="contact-card-label">Direct Studio Line</span>
                <a href="mailto:info@fernace.tech" className="contact-email-display">
                  info@fernace.tech
                </a>
                <button type="button" onClick={handleCopyEmail} className="contact-copy-btn">
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>

                <div className="contact-meta-list">
                  <div className="contact-meta-row">
                    <Clock className="w-4 h-4" />
                    <div>
                      <span className="contact-meta-title">Response Time</span>
                      <span className="contact-meta-val">Within 24 business hours</span>
                    </div>
                  </div>
                  <div className="contact-meta-row">
                    <MapPin className="w-4 h-4" />
                    <div>
                      <span className="contact-meta-title">Working Coverage</span>
                      <span className="contact-meta-val">India &amp; Global Remote</span>
                    </div>
                  </div>
                  <div className="contact-meta-row">
                    <Mail className="w-4 h-4" />
                    <div>
                      <span className="contact-meta-title">Phone &amp; WhatsApp</span>
                      <a
                        href="https://wa.me/917877306409"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-meta-val"
                        style={{ textDecoration: 'none' }}
                      >
                        +91 7877306409
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="contact-roadmap-card">
                <span className="contact-card-label">What Happens Next</span>
                <div className="contact-roadmap-list">
                  {NEXT_STEPS.map((item) => (
                    <div key={item.step} className="contact-roadmap-item">
                      <div>
                        <h3 className="contact-roadmap-title">{item.title}</h3>
                        <p className="contact-roadmap-detail">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.aside>

            <motion.div
              className="contact-form-panel"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
            >
              <form onSubmit={handleSubmit} className="contact-editorial-form">
                <div className="contact-field-block">
                  <div className="contact-field-header">
                    <label className="contact-field-label">
                      What are we building together?
                    </label>
                    <span className="contact-field-hint">
                      Select all that apply ({selectedServices.length} selected)
                    </span>
                  </div>
                  <div className="contact-pills-grid">
                    {allExpertiseTags.map((item) => {
                      const active = selectedServices.includes(item.label);
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => toggleService(item.label)}
                          className={`contact-service-pill ${active ? 'active' : ''}`}
                          aria-pressed={active}
                        >
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="contact-field-block">
                  <div className="contact-field-header">
                    <label className="contact-field-label">Estimated Investment (INR / USD)</label>
                    <span className="contact-field-hint">Flexible milestone terms</span>
                  </div>
                  <div className="contact-budget-chips" data-testid="contact-budget-select">
                    {BUDGET_OPTIONS.map((opt) => {
                      const active = formData.budget === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({
                              ...prev,
                              budget: prev.budget === opt.value ? '' : opt.value,
                            }))
                          }
                          className={`contact-budget-chip ${active ? 'active' : ''}`}
                          aria-pressed={active}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="contact-inputs-row">
                  <div className="contact-input-group">
                    <label htmlFor="name" className="contact-field-label">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="contact-editorial-input"
                      placeholder="Alex Mercer"
                      data-testid="contact-name-input"
                    />
                  </div>

                  <div className="contact-input-group">
                    <label htmlFor="email" className="contact-field-label">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="contact-editorial-input"
                      placeholder="alex@company.com"
                      data-testid="contact-email-input"
                    />
                  </div>
                </div>

                <div className="contact-input-group">
                  <label htmlFor="company" className="contact-field-label">
                    Company / Brand (Optional)
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="contact-editorial-input"
                    placeholder="Your company or startup name"
                    data-testid="contact-company-input"
                  />
                </div>

                <div className="contact-input-group">
                  <label htmlFor="message" className="contact-field-label">
                    Project Brief *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="contact-editorial-input contact-editorial-textarea"
                    placeholder="Share your goals, key features, timeline, or any reference links..."
                    data-testid="contact-message-input"
                  />
                </div>

                <div className="contact-submit-row">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="contact-editorial-submit"
                    data-testid="contact-submit-button"
                  >
                    <span>{isSubmitting ? 'Sending Brief...' : 'Send Project Brief'}</span>
                    {isSubmitting ? (
                      <Send className="w-4 h-4 ml-2" />
                    ) : (
                      <ArrowUpRight className="w-4 h-4 ml-2" />
                    )}
                  </button>
                  <span className="contact-submit-note">
                    Protected &amp; confidential. NDA available on request.
                  </span>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
