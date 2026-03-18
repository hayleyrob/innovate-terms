'use client';

import { useState, useEffect } from 'react';
import TermsModal, { Icons } from './components/TermsModal';

interface InnovateTermsConfig {
  tosUrl?: string;
  company?: string;
  embedMode?: boolean;
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function Home() {
  const [showTerms, setShowTerms] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [itConfig, setItConfig] = useState<InnovateTermsConfig>({});

  useEffect(() => {
    const config = (window as unknown as { InnovateTermsConfig?: InnovateTermsConfig }).InnovateTermsConfig;
    if (config) setItConfig(config);
  }, []);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#09090b', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ width: '100%', maxWidth: 420, backgroundColor: '#18181b', borderRadius: 24, padding: 40, border: '1px solid #27272a' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ width: 48, height: 48, backgroundColor: '#3b82f6', borderRadius: 12, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
            <svg width="24" height="24" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#fff', margin: 0 }}>Create your account</h1>
          <p style={{ fontSize: 14, color: '#71717a', marginTop: 8 }}>Start your 14-day free trial</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label style={{ display: 'block', fontSize: 14, fontWeight: 500, color: '#a1a1aa', marginBottom: 8 }}>Email</label>
            <input type="email" placeholder="you@company.com" style={{ width: '100%', padding: '12px 16px', backgroundColor: '#27272a', border: '1px solid #3f3f46', borderRadius: 10, color: '#fff', fontSize: 15, outline: 'none', boxSizing: 'border-box' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 14, fontWeight: 500, color: '#a1a1aa', marginBottom: 8 }}>Password</label>
            <input type="password" placeholder="Create a password" style={{ width: '100%', padding: '12px 16px', backgroundColor: '#27272a', border: '1px solid #3f3f46', borderRadius: 10, color: '#fff', fontSize: 15, outline: 'none', boxSizing: 'border-box' }} />
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginTop: 8 }}>
            <input type="checkbox" checked={agreedToTerms} onChange={() => {}} style={{ marginTop: 3, accentColor: '#22c55e' }} />
            <span style={{ fontSize: 14, color: '#a1a1aa', lineHeight: 1.5 }}>
              I agree to the{' '}
              <button onClick={() => setShowTerms(true)} style={{ background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', fontSize: 14, textDecoration: 'underline', padding: 0 }}>
                Terms of Service
              </button>
              {agreedToTerms && <span style={{ color: '#22c55e', marginLeft: 8, display: 'inline-flex', verticalAlign: 'middle' }}>{Icons.check}</span>}
            </span>
          </div>

          <button
            disabled={!agreedToTerms}
            style={{ marginTop: 8, width: '100%', padding: '14px 24px', backgroundColor: agreedToTerms ? '#3b82f6' : '#27272a', color: agreedToTerms ? '#fff' : '#71717a', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, cursor: agreedToTerms ? 'pointer' : 'not-allowed' }}
          >
            Create Account
          </button>
        </div>

        <p style={{ textAlign: 'center', fontSize: 13, color: '#52525b', marginTop: 24 }}>
          Already have an account? <a href="#" style={{ color: '#3b82f6', textDecoration: 'none' }}>Sign in</a>
        </p>
      </div>

      <TermsModal
        isOpen={showTerms}
        onClose={() => setShowTerms(false)}
        onAgree={() => { setAgreedToTerms(true); setShowTerms(false); }}
        autoTosUrl={itConfig.tosUrl}
        autoCompany={itConfig.company}
        embedMode={itConfig.embedMode}
      />

      <div style={{ position: 'fixed', bottom: 20, left: '50%', transform: 'translateX(-50%)', fontSize: 12, color: '#52525b' }}>
        Terms powered by <span style={{ color: '#3b82f6', fontWeight: 500 }}>InnovateTerms</span>
      </div>
    </div>
  );
}
