'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Types
type RiskLevel = 'safe' | 'standard' | 'caution' | 'warning';

interface Clause {
  id: string;
  title: string;
  summary: string;
  details: string;
  risk: RiskLevel;
}

interface Section {
  id: string;
  title: string;
  icon: React.ReactNode;
  clauses: Clause[];
}

// Risk colors
const riskConfig: Record<RiskLevel, { color: string; bg: string; label: string }> = {
  safe: { color: '#22c55e', bg: 'rgba(34, 197, 94, 0.15)', label: 'User Friendly' },
  standard: { color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.15)', label: 'Standard' },
  caution: { color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.15)', label: 'Notable' },
  warning: { color: '#ef4444', bg: 'rgba(239, 68, 68, 0.15)', label: 'Review Carefully' },
};

// Icons
const Icons = {
  data: (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
    </svg>
  ),
  rights: (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  company: (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  liability: (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M3 6l3 1m0 0l-3 9a5 5 0 006 0l-3-9m0 0l6-2m6 2l3-1m-3 1l-3 9a5 5 0 006 0l-3-9m0 0l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
    </svg>
  ),
  security: (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  ),
  close: (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  check: (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M5 13l4 4L19 7" />
    </svg>
  ),
  chevron: (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M9 5l7 7-7 7" />
    </svg>
  ),
};

// Sample terms data
const termsData: Section[] = [
  {
    id: 'data',
    title: 'Your Data',
    icon: Icons.data,
    clauses: [
      { id: '1', title: 'What We Collect', summary: 'Email, name, and usage analytics only', details: 'We collect your email, name, and how you use the app. We do NOT read your files or messages.', risk: 'safe' },
      { id: '2', title: 'Data Sharing', summary: 'Never sold to advertisers', details: 'We share data only with companies that help us run the service (payment processors). We never sell your data.', risk: 'safe' },
      { id: '3', title: 'Data Retention', summary: 'Deleted within 30 days of account closure', details: 'When you delete your account, all your data is permanently erased within 30 days.', risk: 'safe' },
    ],
  },
  {
    id: 'rights',
    title: 'Your Rights',
    icon: Icons.rights,
    clauses: [
      { id: '4', title: 'Content Ownership', summary: 'You own everything you create', details: 'Anything you upload or create is 100% yours. We only use it to provide you the service.', risk: 'safe' },
      { id: '5', title: 'Data Export', summary: 'Download your data anytime', details: 'You can export all your data in standard formats whenever you want. No lock-in.', risk: 'safe' },
      { id: '6', title: 'Cancel Anytime', summary: 'Prorated refunds for first 30 days', details: 'Annual plans get prorated refunds in the first 30 days. After that, keep access until period ends.', risk: 'caution' },
    ],
  },
  {
    id: 'company',
    title: 'Our Rights',
    icon: Icons.company,
    clauses: [
      { id: '7', title: 'Service Changes', summary: '30-day notice for price changes', details: 'We might add, change, or remove features. Price changes only affect new billing cycles with 30 days notice.', risk: 'standard' },
      { id: '8', title: 'Terms Updates', summary: 'Email notice for major changes', details: 'We might update these terms. Major changes get email notice. Continuing to use the service means you accept.', risk: 'standard' },
      { id: '9', title: 'Account Suspension', summary: 'Warning before suspension for minor issues', details: 'We can suspend accounts that violate rules. We\'ll try to warn you first for minor issues.', risk: 'standard' },
    ],
  },
  {
    id: 'liability',
    title: 'Liability & Disputes',
    icon: Icons.liability,
    clauses: [
      { id: '10', title: 'Service Reliability', summary: '99.9% uptime target, credits for outages', details: 'We aim for 99.9% uptime but can\'t guarantee it. We offer service credits for extended outages.', risk: 'caution' },
      { id: '11', title: 'Liability Limit', summary: 'Limited to fees paid in last 12 months', details: 'If something goes wrong, the most we\'ll pay is what you\'ve paid us in the last 12 months.', risk: 'caution' },
      { id: '12', title: 'Arbitration', summary: 'Required, but 30-day opt-out available', details: 'Disputes go through arbitration. You can opt out of this within 30 days of signing up.', risk: 'warning' },
    ],
  },
  {
    id: 'security',
    title: 'Security',
    icon: Icons.security,
    clauses: [
      { id: '13', title: 'Encryption', summary: 'End-to-end encryption for all data', details: 'Your files are encrypted before they leave your device. We can\'t read them even if we wanted to.', risk: 'safe' },
      { id: '14', title: 'Breach Notification', summary: 'Notified within 72 hours', details: 'If there\'s a security breach affecting your data, we\'ll notify you within 72 hours.', risk: 'safe' },
    ],
  },
];

// Risk dot component
const RiskDot = ({ risk, size = 8 }: { risk: RiskLevel; size?: number }) => (
  <span
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      backgroundColor: riskConfig[risk].color,
      display: 'inline-block',
      flexShrink: 0,
    }}
  />
);

// Hook to detect mobile
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return isMobile;
};

// Terms Modal Component
const TermsModal = ({ isOpen, onClose, onAgree }: { isOpen: boolean; onClose: () => void; onAgree: () => void }) => {
  const [activeSection, setActiveSection] = useState('data');
  const [expandedClause, setExpandedClause] = useState<string | null>(null);
  const [reviewedSections, setReviewedSections] = useState<Set<string>>(new Set());
  const isMobile = useIsMobile();

  const currentSection = termsData.find((s) => s.id === activeSection)!;
  const allReviewed = reviewedSections.size === termsData.length;

  const handleSectionClick = (id: string) => {
    setActiveSection(id);
    setExpandedClause(null);
  };

  const handleMarkReviewed = () => {
    setReviewedSections((prev) => new Set([...prev, activeSection]));
    const currentIndex = termsData.findIndex((s) => s.id === activeSection);
    if (currentIndex < termsData.length - 1) {
      setActiveSection(termsData[currentIndex + 1].id);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: isMobile ? '#18181b' : 'rgba(0, 0, 0, 0.8)',
          backdropFilter: isMobile ? 'none' : 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: isMobile ? 0 : 20,
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            backgroundColor: '#18181b',
            borderRadius: isMobile ? 16 : 24,
            width: '100%',
            maxWidth: isMobile ? '100%' : 900,
            height: isMobile ? '100%' : 'auto',
            maxHeight: isMobile ? '100%' : '90vh',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            border: isMobile ? 'none' : '1px solid #27272a',
          }}
        >
          {/* Header */}
          <div style={{ padding: isMobile ? '16px 20px' : '24px 32px', borderBottom: '1px solid #27272a', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: isMobile ? 20 : 24, fontWeight: 700, color: '#fff', margin: 0 }}>Terms of Service</h2>
              <p style={{ fontSize: isMobile ? 12 : 14, color: '#71717a', margin: '4px 0 0 0' }}>CloudSync Pro · v3.2</p>
            </div>
            <button
              onClick={onClose}
              style={{ background: 'none', border: 'none', color: '#71717a', cursor: 'pointer', padding: 8, borderRadius: 8, display: 'flex' }}
            >
              {Icons.close}
            </button>
          </div>

          {/* Content */}
          <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', flex: 1, overflow: 'hidden' }}>
            {/* Mobile: Horizontal tabs at top / Desktop: Sidebar */}
            {isMobile ? (
              <div style={{
                borderBottom: '1px solid #27272a',
                padding: '12px 16px',
                overflowX: 'auto',
                flexShrink: 0,
                WebkitOverflowScrolling: 'touch',
              }}>
                <div style={{ display: 'flex', gap: 8, minWidth: 'max-content' }}>
                  {termsData.map((section) => {
                    const isActive = section.id === activeSection;
                    const isReviewed = reviewedSections.has(section.id);
                    const sectionRisks = section.clauses.map((c) => c.risk);
                    const hasWarning = sectionRisks.includes('warning');
                    const hasCaution = sectionRisks.includes('caution');

                    return (
                      <button
                        key={section.id}
                        onClick={() => handleSectionClick(section.id)}
                        style={{
                          padding: '10px 16px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          background: isActive ? '#3b82f6' : '#27272a',
                          border: 'none',
                          borderRadius: 10,
                          cursor: 'pointer',
                          color: isActive ? '#fff' : '#a1a1aa',
                          whiteSpace: 'nowrap',
                          fontSize: 13,
                          fontWeight: 500,
                        }}
                      >
                        {isReviewed && <span style={{ color: isActive ? '#fff' : '#22c55e' }}>{Icons.check}</span>}
                        {section.title}
                        {!isReviewed && (
                          <RiskDot risk={hasWarning ? 'warning' : hasCaution ? 'caution' : 'safe'} size={6} />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* Desktop Sidebar */
              <div style={{ width: 240, borderRight: '1px solid #27272a', padding: '16px 0', overflowY: 'auto', flexShrink: 0 }}>
                {termsData.map((section) => {
                  const isActive = section.id === activeSection;
                  const isReviewed = reviewedSections.has(section.id);
                  const sectionRisks = section.clauses.map((c) => c.risk);
                  const hasWarning = sectionRisks.includes('warning');
                  const hasCaution = sectionRisks.includes('caution');

                  return (
                    <button
                      key={section.id}
                      onClick={() => handleSectionClick(section.id)}
                      style={{
                        width: '100%',
                        padding: '12px 24px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        background: isActive ? '#27272a' : 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        color: isActive ? '#fff' : '#a1a1aa',
                        textAlign: 'left',
                        transition: 'all 0.15s',
                      }}
                    >
                      <span style={{ opacity: 0.7 }}>{section.icon}</span>
                      <span style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{section.title}</span>
                      {isReviewed ? (
                        <span style={{ color: '#22c55e' }}>{Icons.check}</span>
                      ) : (
                        <RiskDot risk={hasWarning ? 'warning' : hasCaution ? 'caution' : 'safe'} />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Main content */}
            <div style={{ flex: 1, overflow: 'auto', padding: isMobile ? 20 : 32 }}>
              {/* Section header */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                  <span style={{ color: '#3b82f6' }}>{currentSection.icon}</span>
                  <h3 style={{ fontSize: 20, fontWeight: 600, color: '#fff', margin: 0 }}>{currentSection.title}</h3>
                </div>
                <p style={{ fontSize: 14, color: '#71717a', margin: 0 }}>
                  {currentSection.clauses.length} key points · Click each to learn more
                </p>
              </div>

              {/* Clauses */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {currentSection.clauses.map((clause) => {
                  const isExpanded = expandedClause === clause.id;
                  const config = riskConfig[clause.risk];

                  return (
                    <div
                      key={clause.id}
                      style={{
                        backgroundColor: '#27272a',
                        borderRadius: 16,
                        overflow: 'hidden',
                        border: isExpanded ? `1px solid ${config.color}40` : '1px solid transparent',
                      }}
                    >
                      <button
                        onClick={() => setExpandedClause(isExpanded ? null : clause.id)}
                        style={{
                          width: '100%',
                          padding: '16px 20px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 16,
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          textAlign: 'left',
                        }}
                      >
                        <RiskDot risk={clause.risk} size={10} />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 15, fontWeight: 600, color: '#fff', marginBottom: 2 }}>
                            {clause.title}
                          </div>
                          <div style={{ fontSize: 13, color: '#a1a1aa' }}>{clause.summary}</div>
                        </div>
                        <span
                          style={{
                            fontSize: 11,
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            color: config.color,
                            backgroundColor: config.bg,
                            padding: '4px 10px',
                            borderRadius: 6,
                          }}
                        >
                          {config.label}
                        </span>
                        <motion.span
                          animate={{ rotate: isExpanded ? 90 : 0 }}
                          style={{ color: '#71717a' }}
                        >
                          {Icons.chevron}
                        </motion.span>
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div style={{ padding: '0 20px 20px 46px' }}>
                              <div
                                style={{
                                  backgroundColor: '#18181b',
                                  borderRadius: 12,
                                  padding: 16,
                                  fontSize: 14,
                                  color: '#d4d4d8',
                                  lineHeight: 1.6,
                                }}
                              >
                                {clause.details}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Mark as reviewed button */}
              {!reviewedSections.has(activeSection) && (
                <button
                  onClick={handleMarkReviewed}
                  style={{
                    marginTop: 24,
                    width: '100%',
                    padding: '14px 24px',
                    backgroundColor: '#3b82f6',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 12,
                    fontSize: 15,
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                  }}
                >
                  Mark as Reviewed
                  {Icons.chevron}
                </button>
              )}
            </div>
          </div>

          {/* Footer */}
          <div style={{
            padding: isMobile ? '16px 20px' : '20px 32px',
            borderTop: '1px solid #27272a',
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            justifyContent: 'space-between',
            alignItems: isMobile ? 'stretch' : 'center',
            gap: isMobile ? 16 : 0,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, justifyContent: isMobile ? 'center' : 'flex-start' }}>
              <div style={{ display: 'flex', gap: 6 }}>
                {termsData.map((section) => (
                  <div
                    key={section.id}
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      backgroundColor: reviewedSections.has(section.id) ? '#22c55e' : '#3f3f46',
                    }}
                  />
                ))}
              </div>
              <span style={{ fontSize: 13, color: '#71717a' }}>
                {reviewedSections.size} of {termsData.length} reviewed
              </span>
            </div>
            <button
              onClick={onAgree}
              disabled={!allReviewed}
              style={{
                padding: isMobile ? '14px 24px' : '12px 32px',
                backgroundColor: allReviewed ? '#22c55e' : '#3f3f46',
                color: allReviewed ? '#fff' : '#71717a',
                border: 'none',
                borderRadius: 12,
                fontSize: 15,
                fontWeight: 600,
                cursor: allReviewed ? 'pointer' : 'not-allowed',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                width: isMobile ? '100%' : 'auto',
              }}
            >
              {allReviewed && Icons.check}
              I Agree to Terms
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Main Page - Demo Signup Form
export default function Home() {
  const [showTerms, setShowTerms] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleAgree = () => {
    setAgreedToTerms(true);
    setShowTerms(false);
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#09090b', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      {/* Demo Signup Card */}
      <div style={{ width: '100%', maxWidth: 420, backgroundColor: '#18181b', borderRadius: 24, padding: 40, border: '1px solid #27272a' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ width: 48, height: 48, backgroundColor: '#3b82f6', borderRadius: 12, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
            <svg width="24" height="24" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#fff', margin: 0 }}>Create your account</h1>
          <p style={{ fontSize: 14, color: '#71717a', marginTop: 8 }}>Start your 14-day free trial</p>
        </div>

        {/* Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label style={{ display: 'block', fontSize: 14, fontWeight: 500, color: '#a1a1aa', marginBottom: 8 }}>Email</label>
            <input
              type="email"
              placeholder="you@company.com"
              style={{
                width: '100%',
                padding: '12px 16px',
                backgroundColor: '#27272a',
                border: '1px solid #3f3f46',
                borderRadius: 10,
                color: '#fff',
                fontSize: 15,
                outline: 'none',
              }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 14, fontWeight: 500, color: '#a1a1aa', marginBottom: 8 }}>Password</label>
            <input
              type="password"
              placeholder="Create a password"
              style={{
                width: '100%',
                padding: '12px 16px',
                backgroundColor: '#27272a',
                border: '1px solid #3f3f46',
                borderRadius: 10,
                color: '#fff',
                fontSize: 15,
                outline: 'none',
              }}
            />
          </div>

          {/* Terms checkbox */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginTop: 8 }}>
            <input
              type="checkbox"
              checked={agreedToTerms}
              onChange={() => {}}
              style={{ marginTop: 3, accentColor: '#22c55e' }}
            />
            <span style={{ fontSize: 14, color: '#a1a1aa', lineHeight: 1.5 }}>
              I agree to the{' '}
              <button
                onClick={() => setShowTerms(true)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#3b82f6',
                  cursor: 'pointer',
                  fontSize: 14,
                  textDecoration: 'underline',
                  padding: 0,
                }}
              >
                Terms of Service
              </button>
              {agreedToTerms && (
                <span style={{ color: '#22c55e', marginLeft: 8 }}>
                  {Icons.check}
                </span>
              )}
            </span>
          </div>

          {/* Submit button */}
          <button
            disabled={!agreedToTerms}
            style={{
              marginTop: 8,
              width: '100%',
              padding: '14px 24px',
              backgroundColor: agreedToTerms ? '#3b82f6' : '#27272a',
              color: agreedToTerms ? '#fff' : '#71717a',
              border: 'none',
              borderRadius: 12,
              fontSize: 16,
              fontWeight: 600,
              cursor: agreedToTerms ? 'pointer' : 'not-allowed',
            }}
          >
            Create Account
          </button>
        </div>

        {/* Footer */}
        <p style={{ textAlign: 'center', fontSize: 13, color: '#52525b', marginTop: 24 }}>
          Already have an account?{' '}
          <a href="#" style={{ color: '#3b82f6', textDecoration: 'none' }}>Sign in</a>
        </p>
      </div>

      {/* Terms Modal */}
      <TermsModal
        isOpen={showTerms}
        onClose={() => setShowTerms(false)}
        onAgree={handleAgree}
      />

      {/* Powered by badge */}
      <div style={{ position: 'fixed', bottom: 20, left: '50%', transform: 'translateX(-50%)', fontSize: 12, color: '#52525b' }}>
        Terms powered by <span style={{ color: '#3b82f6', fontWeight: 500 }}>InnovateTerms</span>
      </div>
    </div>
  );
}
