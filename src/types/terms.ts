export type RiskLevel = 'safe' | 'neutral' | 'caution' | 'warning';

export interface TermsClause {
  id: string;
  title: string;
  summary: string;
  plainEnglish: string;
  legalText: string;
  riskLevel: RiskLevel;
  riskReason?: string;
  industryComparison?: string;
}

export interface TermsSection {
  id: string;
  title: string;
  icon: string;
  description: string;
  clauses: TermsClause[];
}

export interface TermsDocument {
  company: string;
  logo?: string;
  version: string;
  lastUpdated: string;
  readTime: number;
  sections: TermsSection[];
}

export const RISK_COLORS: Record<RiskLevel, { bg: string; text: string; border: string; glow: string }> = {
  safe: {
    bg: 'rgba(16, 185, 129, 0.1)',
    text: '#10b981',
    border: 'rgba(16, 185, 129, 0.3)',
    glow: '0 0 20px rgba(16, 185, 129, 0.2)'
  },
  neutral: {
    bg: 'rgba(99, 102, 241, 0.1)',
    text: '#6366f1',
    border: 'rgba(99, 102, 241, 0.3)',
    glow: '0 0 20px rgba(99, 102, 241, 0.2)'
  },
  caution: {
    bg: 'rgba(245, 158, 11, 0.1)',
    text: '#f59e0b',
    border: 'rgba(245, 158, 11, 0.3)',
    glow: '0 0 20px rgba(245, 158, 11, 0.2)'
  },
  warning: {
    bg: 'rgba(239, 68, 68, 0.1)',
    text: '#ef4444',
    border: 'rgba(239, 68, 68, 0.3)',
    glow: '0 0 20px rgba(239, 68, 68, 0.2)'
  },
};

export const RISK_LABELS: Record<RiskLevel, string> = {
  safe: 'User Friendly',
  neutral: 'Standard',
  caution: 'Notable',
  warning: 'Read Carefully',
};
