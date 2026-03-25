'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Types ────────────────────────────────────────────────────────────────────
export type RiskLevel = 'safe' | 'neutral' | 'caution' | 'warning';

export interface Clause {
  id: string;
  title: string;
  summary: string;
  plainEnglish: string;
  legalText: string;
  riskLevel: RiskLevel;
  riskReason?: string;
  industryComparison?: string;
}

export interface Section {
  id: string;
  title: string;
  icon: string;
  description: string;
  clauses: Clause[];
}

export interface TermsDocument {
  company: string;
  version?: string;
  lastUpdated?: string;
  readTime: number;
  sections: Section[];
}

// ─── Risk config ──────────────────────────────────────────────────────────────
const riskConfig: Record<RiskLevel, { color: string; bg: string; border: string; label: string }> = {
  safe:    { color: '#22c55e', bg: 'rgba(34,197,94,0.12)',   border: 'rgba(34,197,94,0.3)',   label: 'User Friendly' },
  neutral: { color: '#3b82f6', bg: 'rgba(59,130,246,0.12)',  border: 'rgba(59,130,246,0.3)',  label: 'Standard' },
  caution: { color: '#f59e0b', bg: 'rgba(245,158,11,0.12)',  border: 'rgba(245,158,11,0.3)',  label: 'Notable' },
  warning: { color: '#ef4444', bg: 'rgba(239,68,68,0.12)',   border: 'rgba(239,68,68,0.3)',   label: 'Read Carefully' },
};

// ─── Icons ────────────────────────────────────────────────────────────────────
export const Icons = {
  database: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" /></svg>,
  shield:   <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
  building: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
  scale:    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M3 6l3 1m0 0l-3 9a5 5 0 006 0l-3-9m0 0l6-2m6 2l3-1m-3 1l-3 9a5 5 0 006 0l-3-9m0 0l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>,
  lock:     <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>,
  close:    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>,
  check:    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" /></svg>,
  chevron:  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg>,
  link:     <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>,
  paste:         <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>,
  sparkle:       <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 3l1.5 4.5L11 9l-4.5 1.5L5 15l-1.5-4.5L-1 9l4.5-1.5L5 3zM19 3l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3zM19 15l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z" /></svg>,
  'alert-triangle': <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01" /></svg>,
};

const getIcon = (iconName: string) => Icons[iconName as keyof typeof Icons] || Icons.database;

// ─── Sample fallback data ─────────────────────────────────────────────────────
const sampleTerms: TermsDocument = {
  company: 'CloudSync Pro',
  version: '3.2',
  lastUpdated: '2026-01-15',
  readTime: 3,
  sections: [
    {
      id: 'safety', title: 'Safety & Limits', icon: 'alert-triangle',
      description: 'Wellbeing, age restrictions, and platform influence disclosures',
      clauses: [
        { id: 'sf1', title: 'AI Output Reliability', summary: 'Outputs may be inaccurate — verify independently', plainEnglish: 'CloudSync Pro uses AI features that can produce incorrect or misleading outputs. Do not rely on AI-generated content as a source of truth for important decisions.', legalText: 'AI-generated content is provided "as is" and may contain errors. Users assume all responsibility for reliance on such output.', riskLevel: 'caution', riskReason: 'AI tools can hallucinate — flag for any service using AI assistance', industryComparison: 'Standard disclaimer but often buried in longer ToS' },
        { id: 'sf2', title: 'Age Requirements', summary: 'Must be 13+ to use; under 18 requires parental consent', plainEnglish: 'You must be at least 13 years old. If you are under 18, a parent or guardian must review and agree to these terms on your behalf.', legalText: 'Service is not intended for users under the age of thirteen (13). Users under eighteen (18) require verifiable parental consent.', riskLevel: 'neutral', riskReason: 'Age gate is present and clearly stated', industryComparison: 'Standard COPPA compliance' },
        { id: 'sf3', title: 'No Mental Health Substitute', summary: 'Not a replacement for professional help', plainEnglish: 'This service is not a therapist, counselor, or medical provider. If you are in distress, please contact a qualified professional or crisis service.', legalText: 'CloudSync Pro does not provide medical, psychological, or therapeutic services. Nothing herein constitutes professional advice.', riskLevel: 'safe', riskReason: 'Explicit disclaimer is a positive signal', industryComparison: 'Better than average — many services omit this entirely' },
      ],
    },
    {
      id: 'data', title: 'Your Data', icon: 'database',
      description: 'How we collect, store, and use your information',
      clauses: [
        { id: 'd1', title: 'What We Collect', summary: 'Email, name, and usage analytics only', plainEnglish: 'We collect your email, name, and how you use the app. We do NOT read your files or messages.', legalText: 'CloudSync Pro collects personal information including email address, full name, and anonymized usage telemetry.', riskLevel: 'safe', riskReason: 'Minimal data collection', industryComparison: 'Better than average' },
        { id: 'd2', title: 'Data Sharing', summary: 'Never sold to advertisers', plainEnglish: 'We share data only with companies that help us run the service. We never sell your data.', legalText: 'We may share personal information with third-party service providers who perform services on our behalf.', riskLevel: 'neutral', riskReason: 'Standard operational sharing', industryComparison: 'Industry standard' },
        { id: 'd3', title: 'Data Retention', summary: 'Deleted within 30 days of closure', plainEnglish: 'When you delete your account, all your data is permanently erased within 30 days.', legalText: 'Personal data will be deleted within thirty (30) calendar days of account termination.', riskLevel: 'safe', riskReason: '30-day deletion is faster than most', industryComparison: 'Better than average' },
      ],
    },
    {
      id: 'rights', title: 'Your Rights', icon: 'shield',
      description: 'What you can do and what belongs to you',
      clauses: [
        { id: 'r1', title: 'Content Ownership', summary: 'You own everything you create', plainEnglish: 'Anything you upload or create is 100% yours. We only use it to provide the service.', legalText: 'You retain all ownership rights to content you submit.', riskLevel: 'safe', riskReason: 'Full ownership retained', industryComparison: 'Better than many' },
        { id: 'r2', title: 'Data Portability', summary: 'Export all your data anytime', plainEnglish: 'You can download all your data in standard formats whenever you want.', legalText: 'Export functionality is available at no additional charge.', riskLevel: 'safe', riskReason: 'Full data portability', industryComparison: 'Exceeds legal requirements' },
        { id: 'r3', title: 'Account Termination', summary: 'Cancel anytime, limited refunds', plainEnglish: 'Annual plans get prorated refunds in the first 30 days only.', legalText: 'A prorated refund is available within thirty (30) days of annual purchase.', riskLevel: 'caution', riskReason: 'Limited refund window', industryComparison: 'Mixed across industry' },
      ],
    },
    {
      id: 'company', title: 'Our Rights', icon: 'building',
      description: 'What we can do with the service',
      clauses: [
        { id: 'c1', title: 'Service Changes', summary: '30-day notice for price changes', plainEnglish: 'Price changes only affect new billing cycles and we\'ll warn you 30 days ahead.', legalText: 'Price changes will be communicated at least thirty (30) days prior to taking effect.', riskLevel: 'neutral', riskReason: '30-day notice is reasonable', industryComparison: 'Standard practice' },
        { id: 'c2', title: 'Account Suspension', summary: 'Warning before suspension', plainEnglish: 'We\'ll try to warn you first for minor issues before suspending.', legalText: 'For non-critical violations, we will attempt to provide notice before suspension.', riskLevel: 'neutral', riskReason: 'Warning before suspension is positive', industryComparison: 'Better than average' },
      ],
    },
    {
      id: 'liability', title: 'Liability & Disputes', icon: 'scale',
      description: 'What happens if things go wrong',
      clauses: [
        { id: 'l1', title: 'Liability Cap', summary: 'Limited to fees paid in last 12 months', plainEnglish: 'If something goes wrong, the most we\'ll pay is what you\'ve paid us in the last 12 months.', legalText: 'Total liability shall not exceed amounts paid in the twelve (12) months preceding the claim.', riskLevel: 'caution', riskReason: 'Standard but worth understanding', industryComparison: 'Industry standard' },
        { id: 'l2', title: 'Arbitration', summary: 'Required — 30-day opt-out available', plainEnglish: 'Disputes go through arbitration. You can opt out within 30 days of signing up.', legalText: 'Disputes shall be resolved through binding arbitration. Users may opt out within thirty (30) days.', riskLevel: 'warning', riskReason: 'Limits legal options — consider opting out', industryComparison: 'Common but controversial' },
      ],
    },
    {
      id: 'security', title: 'Security', icon: 'lock',
      description: 'How we protect your information',
      clauses: [
        { id: 's1', title: 'Encryption', summary: 'End-to-end encryption for all data', plainEnglish: 'Your files are encrypted before they leave your device.', legalText: 'All user content is encrypted using AES-256 encryption with zero-knowledge architecture.', riskLevel: 'safe', riskReason: 'Zero-knowledge is gold standard', industryComparison: 'Better than most competitors' },
        { id: 's2', title: 'Breach Notification', summary: 'Notified within 72 hours', plainEnglish: 'If there\'s a security breach, we\'ll notify you within 72 hours.', legalText: 'CloudSync Pro will notify affected users within seventy-two (72) hours of becoming aware of a breach.', riskLevel: 'safe', riskReason: 'Meets strictest global standards', industryComparison: 'Meets GDPR requirements' },
      ],
    },
  ],
};

// ─── Mobile hook ──────────────────────────────────────────────────────────────
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);
  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);
  return isMobile;
};

// ─── Input screen ─────────────────────────────────────────────────────────────
const InputScreen = ({
  onAnalyze,
  onUseSample,
  initialError,
}: {
  onAnalyze: (tosText: string, company: string) => void;
  onUseSample: () => void;
  initialError?: string;
}) => {
  const [mode, setMode] = useState<'url' | 'paste'>(initialError ? 'paste' : 'url');
  const [url, setUrl] = useState('');
  const [pastedText, setPastedText] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(initialError || '');

  const handleAnalyze = async () => {
    setError('');
    setLoading(true);

    try {
      let tosText = '';
      let company = companyName;

      if (mode === 'url') {
        if (!url.trim()) { setError('Please enter a URL'); setLoading(false); return; }
        const res = await fetch('/api/fetch-tos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: url.trim() }),
        });
        const data = await res.json();
        if (!res.ok) { setError(data.error || 'Failed to fetch page'); setLoading(false); return; }
        tosText = data.text;
        if (!company) company = data.company;
      } else {
        if (!pastedText.trim() || pastedText.trim().length < 100) {
          setError('Please paste more text (at least 100 characters)');
          setLoading(false);
          return;
        }
        tosText = pastedText;
      }

      onAnalyze(tosText, company);
    } catch {
      setError('Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', padding: 40 }}>
        <div style={{ position: 'relative', width: 40, height: 40 }}>
          <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '2px solid #3b82f6', borderTopColor: 'transparent', animation: 'spin 1s linear infinite' }} />
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{ padding: '32px 32px 24px', display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h2 style={{ color: '#fff', fontSize: 20, fontWeight: 700, margin: '0 0 8px' }}>Analyze Terms of Service</h2>
        <p style={{ color: '#71717a', fontSize: 14, margin: 0 }}>Enter a URL or paste the terms text to get an AI-powered plain-English summary.</p>
      </div>

      {/* Mode toggle */}
      <div style={{ display: 'flex', gap: 4, backgroundColor: '#27272a', borderRadius: 10, padding: 4 }}>
        {(['url', 'paste'] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            style={{
              flex: 1, padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 500,
              backgroundColor: mode === m ? '#3f3f46' : 'transparent',
              color: mode === m ? '#fff' : '#71717a',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}
          >
            {m === 'url' ? Icons.link : Icons.paste}
            {m === 'url' ? 'From URL' : 'Paste Text'}
          </button>
        ))}
      </div>

      {/* Inputs */}
      {mode === 'url' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input
            type="url"
            placeholder="https://example.com/terms"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
            style={{ width: '100%', padding: '12px 16px', backgroundColor: '#27272a', border: '1px solid #3f3f46', borderRadius: 10, color: '#fff', fontSize: 15, outline: 'none', boxSizing: 'border-box' }}
          />
          <input
            type="text"
            placeholder="Company name (optional)"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            style={{ width: '100%', padding: '12px 16px', backgroundColor: '#27272a', border: '1px solid #3f3f46', borderRadius: 10, color: '#fff', fontSize: 15, outline: 'none', boxSizing: 'border-box' }}
          />
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <textarea
            placeholder="Paste the full terms of service text here..."
            value={pastedText}
            onChange={(e) => setPastedText(e.target.value)}
            rows={8}
            style={{ width: '100%', padding: '12px 16px', backgroundColor: '#27272a', border: '1px solid #3f3f46', borderRadius: 10, color: '#fff', fontSize: 14, outline: 'none', resize: 'vertical', fontFamily: 'inherit', boxSizing: 'border-box' }}
          />
          <input
            type="text"
            placeholder="Company name (optional)"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            style={{ width: '100%', padding: '12px 16px', backgroundColor: '#27272a', border: '1px solid #3f3f46', borderRadius: 10, color: '#fff', fontSize: 15, outline: 'none', boxSizing: 'border-box' }}
          />
        </div>
      )}

      {error && (
        <div style={{ padding: '12px 16px', backgroundColor: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 10, color: '#ef4444', fontSize: 14 }}>
          {error}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button
          onClick={handleAnalyze}
          style={{ width: '100%', padding: '14px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: 12, fontSize: 15, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
        >
          {Icons.sparkle}
          Analyze with Claude AI
        </button>
        <button
          onClick={onUseSample}
          style={{ width: '100%', padding: '12px', backgroundColor: 'transparent', color: '#71717a', border: '1px solid #3f3f46', borderRadius: 12, fontSize: 14, cursor: 'pointer' }}
        >
          Use sample terms instead
        </button>
      </div>
    </div>
  );
};

// ─── Terms modal ──────────────────────────────────────────────────────────────
const TermsModal = ({
  isOpen,
  onClose,
  onAgree,
  autoTosUrl,
  autoCompany,
  embedMode,
}: {
  isOpen: boolean;
  onClose: () => void;
  onAgree: () => void;
  autoTosUrl?: string;
  autoCompany?: string;
  embedMode?: boolean;
}) => {
  const [screen, setScreen] = useState<'input' | 'terms'>('input');
  const [company, setCompany] = useState('');
  const [readTime, setReadTime] = useState(3);
  const [sections, setSections] = useState<Section[]>([]);
  const [loadingSection, setLoadingSection] = useState<string | null>(null);
  const [sectionsDone, setSectionsDone] = useState<Set<string>>(new Set());
  const [activeSection, setActiveSection] = useState('');
  const [expandedClause, setExpandedClause] = useState<string | null>(null);
  const [reviewedSections, setReviewedSections] = useState<Set<string>>(new Set());
  const [isStreaming, setIsStreaming] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [autoFetchError, setAutoFetchError] = useState('');
  const readerRef = React.useRef<ReadableStreamDefaultReader | null>(null);
  const isMobile = useIsMobile();

  const SECTION_ORDER = ['safety', 'data', 'rights', 'company', 'liability', 'security'];
  const SECTION_LABELS: Record<string, { title: string; icon: string }> = {
    safety:    { title: 'Safety & Limits', icon: 'alert-triangle' },
    data:      { title: 'Your Data',       icon: 'database' },
    rights:    { title: 'Your Rights',     icon: 'shield'   },
    company:   { title: 'Company Rights',  icon: 'building' },
    liability: { title: 'Liability',       icon: 'scale'    },
    security:  { title: 'Security',        icon: 'lock'     },
  };

  // Auto-fetch when modal opens with a pre-configured URL
  React.useEffect(() => {
    if (!isOpen || !autoTosUrl) return;
    setAutoFetchError('');
    setScreen('terms');
    setCompany(autoCompany || '');
    setSections([]);
    setSectionsDone(new Set());
    setReviewedSections(new Set());
    setExpandedClause(null);
    setActiveSection('safety');
    setLoadingSection('safety');
    setIsFetching(true);
    setIsStreaming(false);

    fetch('/api/fetch-tos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: autoTosUrl }),
    })
      .then(res => res.json().then(data => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        console.log('fetch-tos response:', { ok, data, textLength: data.text?.length });
        setIsFetching(false);
        if (!ok) throw new Error(data.error || 'Failed to fetch terms');
        const resolvedCompany = autoCompany || data.company || '';
        setCompany(resolvedCompany);
        handleAnalyzed(data.text, resolvedCompany);
      })
      .catch(err => {
        console.error('Auto-fetch error:', err);
        setIsFetching(false);
        setIsStreaming(false);
        setLoadingSection(null);
        setAutoFetchError(err.message || 'Failed to fetch terms. Please paste the text directly.');
        setScreen('input');
      });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, autoTosUrl]);

  // Shared by both manual input and auto-detect flows
  const handleAnalyzed = async (tosText: string, companyName: string) => {
    setScreen('terms');
    setCompany(companyName);
    setSections([]);
    setSectionsDone(new Set());
    setReviewedSections(new Set());
    setExpandedClause(null);
    setActiveSection('safety');
    setLoadingSection('safety');
    setIsStreaming(true);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: tosText, company: companyName }),
      });

      // Check content-type first — cached hits return application/json
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const result = await res.json();
        if (result.sections) {
          setCompany(result.company || companyName);
          setReadTime(result.readTime || 3);
          setSections(result.sections);
          setSectionsDone(new Set(result.sections.map((s: Section) => s.id)));
          setLoadingSection(null);
        }
        setIsStreaming(false);
        return;
      }

      // Streaming SSE response
      readerRef.current = res.body!.getReader();
      const decoder = new TextDecoder();
      let jsonBuffer = '';

      while (true) {
        const { done, value } = await readerRef.current.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          try {
            const parsed = JSON.parse(line.slice(6));

            if (parsed.chunk) {
              jsonBuffer += parsed.chunk;
              extractSectionsFromBuffer(jsonBuffer);
            }

            if (parsed.done && parsed.result) {
              setCompany(parsed.result.company || companyName);
              setReadTime(parsed.result.readTime || 3);
              setSections(parsed.result.sections || []);
              setSectionsDone(new Set((parsed.result.sections || []).map((s: Section) => s.id)));
              setLoadingSection(null);
              setIsStreaming(false);
              return;
            }
          } catch {
            // skip malformed SSE lines
          }
        }
      }
    } catch (err) {
      console.error('Streaming error:', err);
      setIsStreaming(false);
      setLoadingSection(null);
    }
  };

  // Extract sections progressively as JSON streams in.
  // Uses brace counting from the section's opening { — no lookahead required,
  // so each section fires as soon as its closing } arrives in the buffer.
  const extractSectionsFromBuffer = (buffer: string) => {
    SECTION_ORDER.forEach((sectionId, idx) => {
      const idMarker = `"id": "${sectionId}"`;
      const idMarker2 = `"id":"${sectionId}"`;

      const markerPos =
        buffer.indexOf(idMarker) !== -1
          ? buffer.indexOf(idMarker)
          : buffer.indexOf(idMarker2);
      if (markerPos === -1) return;

      // Walk backwards from the marker to find the opening {
      let bracePos = markerPos;
      while (bracePos > 0 && buffer[bracePos] !== '{') bracePos--;
      if (buffer[bracePos] !== '{') return;

      // Count braces forward to find the complete section object
      let depth = 0;
      let endBrace = -1;
      for (let i = bracePos; i < buffer.length; i++) {
        if (buffer[i] === '{') depth++;
        else if (buffer[i] === '}') {
          depth--;
          if (depth === 0) { endBrace = i; break; }
        }
      }
      if (endBrace === -1) return; // section not yet complete in buffer

      try {
        const sectionObj = JSON.parse(buffer.slice(bracePos, endBrace + 1));
        if (sectionObj.id && sectionObj.clauses) {
          setSections(prev => {
            if (prev.find(s => s.id === sectionObj.id)) return prev;
            return [...prev, sectionObj];
          });
          setSectionsDone(prev => {
            const next = new Set(prev);
            next.add(sectionObj.id);
            return next;
          });
          const nextLoading = SECTION_ORDER[idx + 1] || null;
          setLoadingSection(nextLoading);
        }
      } catch {
        // section JSON not yet complete
      }
    });
  };

  const handleMarkReviewed = () => {
    setReviewedSections(prev => new Set([...prev, activeSection]));
    const idx = SECTION_ORDER.indexOf(activeSection);
    if (idx < SECTION_ORDER.length - 1) {
      setActiveSection(SECTION_ORDER[idx + 1]);
      setExpandedClause(null);
    }
  };

  const currentSection = sections.find(s => s.id === activeSection);
  const allReviewed = reviewedSections.size >= SECTION_ORDER.length;

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0,
          backgroundColor: isMobile ? '#18181b' : 'rgba(0,0,0,0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000, padding: isMobile ? 0 : 20,
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          onClick={e => e.stopPropagation()}
          style={{
            width: '100%',
            maxWidth: isMobile ? '100%' : 900,
            height: isMobile ? '100%' : '85vh',
            backgroundColor: '#18181b',
            borderRadius: isMobile ? 0 : 20,
            border: isMobile ? 'none' : '1px solid #27272a',
            display: 'flex', flexDirection: 'column', overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div style={{
            padding: isMobile ? '16px 20px' : '20px 28px',
            borderBottom: '1px solid #27272a',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexShrink: 0,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {screen === 'terms' && (
                <button
                  onClick={() => { setScreen('input'); setSections([]); setIsStreaming(false); }}
                  style={{ background: 'none', border: 'none', color: '#71717a', cursor: 'pointer', padding: 4, display: 'flex' }}
                  title="Analyze different terms"
                >
                  {Icons.link}
                </button>
              )}
              <div>
                <h2 style={{ color: '#fff', fontSize: isMobile ? 16 : 18, fontWeight: 700, margin: 0 }}>
                  Terms of Service
                  {company && <span style={{ color: '#71717a', fontWeight: 400 }}> · {company}</span>}
                </h2>
                {screen === 'terms' && (
                  <p style={{ color: '#52525b', fontSize: 12, margin: '2px 0 0' }}>
                    {isFetching ? 'Fetching terms...' : isStreaming ? 'Analyzing with Claude...' : `${readTime} min read · AI-analyzed by Claude`}
                  </p>
                )}
              </div>
            </div>
            <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#71717a', cursor: 'pointer', padding: 4, display: 'flex' }}>
              {Icons.close}
            </button>
          </div>

          {/* Body */}
          {screen === 'input' ? (
            <div style={{ flex: 1, overflow: 'auto' }}>
              <InputScreen
                onAnalyze={(tosText, companyName) => handleAnalyzed(tosText, companyName)}
                initialError={autoFetchError}
                onUseSample={() => {
                  setScreen('terms');
                  setCompany(sampleTerms.company);
                  setReadTime(sampleTerms.readTime);
                  setSections(sampleTerms.sections as Section[]);
                  setSectionsDone(new Set(sampleTerms.sections.map(s => s.id)));
                  setActiveSection(sampleTerms.sections[0].id);
                  setLoadingSection(null);
                  setIsStreaming(false);
                }}
              />
            </div>
          ) : (
            <div style={{ flex: 1, display: 'flex', overflow: 'hidden', flexDirection: isMobile ? 'column' : 'row' }}>

              {/* Sidebar */}
              <div style={{
                width: isMobile ? '100%' : 220,
                borderRight: isMobile ? 'none' : '1px solid #27272a',
                borderBottom: isMobile ? '1px solid #27272a' : 'none',
                overflowY: 'auto', flexShrink: 0,
                padding: isMobile ? 0 : '12px 0',
              }}>
                {isMobile ? (
                  <div style={{ display: 'flex', overflowX: 'auto', padding: '12px 16px', gap: 8 }}>
                    {SECTION_ORDER.map(id => {
                      const isDone = sectionsDone.has(id);
                      const isLoading = loadingSection === id;
                      const label = SECTION_LABELS[id];
                      return (
                        <button
                          key={id}
                          onClick={() => isDone && setActiveSection(id)}
                          disabled={!isDone}
                          style={{
                            flexShrink: 0, padding: '8px 14px', borderRadius: 20,
                            border: '1px solid', fontSize: 13, fontWeight: 500,
                            cursor: isDone ? 'pointer' : 'default', whiteSpace: 'nowrap',
                            backgroundColor: activeSection === id && isDone ? '#27272a' : 'transparent',
                            borderColor: activeSection === id && isDone ? '#3f3f46' : '#27272a',
                            color: isDone ? (activeSection === id ? '#fff' : '#71717a') : '#3f3f46',
                            display: 'flex', alignItems: 'center', gap: 6,
                          }}
                        >
                          {isLoading ? (
                            <span style={{ width: 8, height: 8, borderRadius: '50%', border: '1.5px solid #3b82f6', borderTopColor: 'transparent', display: 'inline-block', animation: 'spin 1s linear infinite' }} />
                          ) : (
                            <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: isDone ? (reviewedSections.has(id) ? '#22c55e' : '#3b82f6') : '#3f3f46' }} />
                          )}
                          {label.title}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  SECTION_ORDER.map(id => {
                    const isDone = sectionsDone.has(id);
                    const isLoading = loadingSection === id;
                    const label = SECTION_LABELS[id];
                    const isActive = activeSection === id && isDone;
                    const isSafety = id === 'safety';
                    const activeBorderColor = isSafety ? '#f59e0b' : '#3b82f6';
                    return (
                      <button
                        key={id}
                        onClick={() => isDone && setActiveSection(id)}
                        disabled={!isDone}
                        style={{
                          width: '100%', padding: '12px 20px',
                          display: 'flex', alignItems: 'center', gap: 12,
                          border: 'none', cursor: isDone ? 'pointer' : 'default', textAlign: 'left',
                          backgroundColor: isActive ? '#27272a' : 'transparent',
                          borderLeft: isActive ? `2px solid ${activeBorderColor}` : '2px solid transparent',
                          opacity: !isDone && !isLoading ? 0.4 : 1,
                        }}
                      >
                        <span style={{ color: isActive ? (isSafety ? '#f59e0b' : '#fff') : (isSafety ? '#a16207' : '#71717a'), display: 'flex', flexShrink: 0 }}>
                          {getIcon(label.icon)}
                        </span>
                        <span style={{ fontSize: 14, fontWeight: 500, color: isActive ? '#fff' : (isSafety ? '#ca8a04' : '#71717a'), flex: 1 }}>
                          {label.title}
                        </span>
                        {isSafety && isDone && (
                          <span style={{ color: '#f59e0b', display: 'flex', flexShrink: 0, opacity: 0.8 }}>
                            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01" /></svg>
                          </span>
                        )}
                        {isLoading ? (
                          <span style={{ width: 14, height: 14, borderRadius: '50%', border: '2px solid #3b82f6', borderTopColor: 'transparent', display: 'inline-block', animation: 'spin 1s linear infinite', flexShrink: 0 }} />
                        ) : (
                          <span style={{ width: 8, height: 8, borderRadius: '50%', flexShrink: 0, backgroundColor: reviewedSections.has(id) ? '#22c55e' : isDone ? '#3f3f46' : 'transparent' }} />
                        )}
                      </button>
                    );
                  })
                )}
              </div>

              {/* Content */}
              <div style={{ flex: 1, overflowY: 'auto', padding: isMobile ? '20px 16px' : '24px 28px' }}>
                {currentSection ? (
                  <>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
                      <span style={{ color: '#71717a', display: 'flex' }}>{getIcon(SECTION_LABELS[activeSection]?.icon)}</span>
                      <h3 style={{ color: '#fff', fontSize: isMobile ? 20 : 22, fontWeight: 700, margin: 0 }}>
                        {currentSection.title}
                      </h3>
                    </div>
                    <p style={{ color: '#71717a', fontSize: 13, marginBottom: 20 }}>
                      {currentSection.clauses.length} key points · Click each to learn more
                    </p>

                    {activeSection === 'safety' && (
                      <div style={{ padding: '12px 16px', backgroundColor: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.25)', borderRadius: 10, marginBottom: 16 }}>
                        <p style={{ color: '#ca8a04', fontSize: 13, lineHeight: 1.6, margin: 0 }}>
                          These clauses affect your wellbeing and how the platform influences your behavior. They are rarely read but often the most important.
                        </p>
                      </div>
                    )}

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      {currentSection.clauses.map(clause => {
                        const risk = riskConfig[clause.riskLevel] || riskConfig.neutral;
                        const isExpanded = expandedClause === clause.id;
                        return (
                          <div
                            key={clause.id}
                            onClick={() => setExpandedClause(isExpanded ? null : clause.id)}
                            style={{
                              backgroundColor: '#27272a', borderRadius: 14,
                              border: `1px solid ${isExpanded ? risk.border : '#3f3f46'}`,
                              cursor: 'pointer', overflow: 'hidden',
                            }}
                          >
                            <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
                              <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: risk.color, flexShrink: 0 }} />
                              <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ color: '#fff', fontWeight: 600, fontSize: 15 }}>{clause.title}</div>
                                <div style={{ color: '#71717a', fontSize: 13, marginTop: 2 }}>{clause.summary}</div>
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                                <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 6, backgroundColor: risk.bg, color: risk.color, border: `1px solid ${risk.border}` }}>
                                  {risk.label.toUpperCase()}
                                </span>
                                <span style={{ color: '#52525b', display: 'flex', transform: isExpanded ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }}>
                                  {Icons.chevron}
                                </span>
                              </div>
                            </div>
                            {isExpanded && (
                              <div style={{ padding: '0 20px 20px', borderTop: '1px solid #3f3f46' }}>
                                <div style={{ paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
                                  <div style={{ padding: '14px 16px', backgroundColor: '#1a1a1e', borderRadius: 10 }}>
                                    <p style={{ color: '#d4d4d8', fontSize: 14, lineHeight: 1.65, margin: 0 }}>{clause.plainEnglish}</p>
                                  </div>
                                  {clause.riskReason && (
                                    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                                      <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: risk.color, flexShrink: 0, marginTop: 5 }} />
                                      <p style={{ color: '#71717a', fontSize: 13, margin: 0, lineHeight: 1.5 }}>{clause.riskReason}</p>
                                    </div>
                                  )}
                                  {clause.industryComparison && (
                                    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                                      <span style={{ color: '#52525b', fontSize: 12, flexShrink: 0, marginTop: 2 }}>VS</span>
                                      <p style={{ color: '#52525b', fontSize: 13, margin: 0, lineHeight: 1.5 }}>{clause.industryComparison}</p>
                                    </div>
                                  )}
                                  {clause.legalText && (
                                    <details style={{ cursor: 'pointer' }}>
                                      <summary style={{ color: '#52525b', fontSize: 12, userSelect: 'none' }}>View legal text</summary>
                                      <p style={{ color: '#3f3f46', fontSize: 12, lineHeight: 1.6, marginTop: 8, fontStyle: 'italic' }}>{clause.legalText}</p>
                                    </details>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {!reviewedSections.has(activeSection) && (
                      <button
                        onClick={handleMarkReviewed}
                        style={{ marginTop: 20, width: '100%', padding: '14px', backgroundColor: '#27272a', color: '#fff', border: '1px solid #3f3f46', borderRadius: 12, fontSize: 15, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
                      >
                        Mark as Reviewed {Icons.chevron}
                      </button>
                    )}
                  </>
                ) : (
                  // No section loaded yet — show skeleton
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div style={{ height: 28, width: 160, backgroundColor: '#27272a', borderRadius: 8, animation: 'pulse 1.5s infinite' }} />
                    <div style={{ height: 16, width: 220, backgroundColor: '#27272a', borderRadius: 6, opacity: 0.5, animation: 'pulse 1.5s infinite' }} />
                    {[1, 2, 3].map(i => (
                      <div key={i} style={{ height: 72, backgroundColor: '#27272a', borderRadius: 12, animation: 'pulse 1.5s infinite', animationDelay: `${i * 0.15}s` }} />
                    ))}
                    <style>{`
                      @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
                      @keyframes spin { to{transform:rotate(360deg)} }
                    `}</style>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Footer */}
          {screen === 'terms' && (
            <div style={{
              padding: isMobile ? '16px 20px' : '16px 28px',
              borderTop: '1px solid #27272a',
              display: 'flex', flexDirection: isMobile ? 'column' : 'row',
              justifyContent: 'space-between', alignItems: isMobile ? 'stretch' : 'center',
              gap: isMobile ? 12 : 0, flexShrink: 0,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {SECTION_ORDER.map(id => (
                      <div key={id} style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: reviewedSections.has(id) ? '#22c55e' : '#3f3f46' }} />
                    ))}
                  </div>
                  <span style={{ fontSize: 13, color: '#71717a' }}>
                    {reviewedSections.size} of {SECTION_ORDER.length} reviewed
                  </span>
                </div>
                {embedMode && (
                  <span style={{ fontSize: 11, color: '#3f3f46' }}>
                    Powered by <span style={{ color: '#3b82f6', fontWeight: 500 }}>InnovateTerms</span>
                  </span>
                )}
              </div>
              <button
                onClick={onAgree}
                disabled={!allReviewed}
                style={{
                  padding: isMobile ? '14px' : '12px 32px',
                  backgroundColor: allReviewed ? '#22c55e' : '#3f3f46',
                  color: allReviewed ? '#fff' : '#71717a',
                  border: 'none', borderRadius: 12, fontSize: 15, fontWeight: 600,
                  cursor: allReviewed ? 'pointer' : 'not-allowed',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  width: isMobile ? '100%' : 'auto',
                }}
              >
                {allReviewed && Icons.check}
                I Agree to Terms
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default TermsModal;
