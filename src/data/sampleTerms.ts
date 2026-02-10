import { TermsDocument } from '@/types/terms';

export const sampleTerms: TermsDocument = {
  company: 'CloudSync Pro',
  version: '3.2',
  lastUpdated: '2026-01-15',
  readTime: 3,
  sections: [
    {
      id: 'data',
      title: 'Your Data',
      icon: 'database',
      description: 'How we collect, store, and use your information',
      clauses: [
        {
          id: 'data-1',
          title: 'What We Collect',
          summary: 'Basic account info and usage analytics',
          plainEnglish: 'We collect your email, name, and how you use the app. We do NOT read your files or messages.',
          legalText: 'CloudSync Pro collects personal information including but not limited to: email address, full name, profile photographs, and anonymized usage telemetry. Content stored within the service remains encrypted and is not accessed by CloudSync Pro personnel except as required for technical support with explicit user consent.',
          riskLevel: 'safe',
          riskReason: 'Minimal data collection with strong privacy protections',
          industryComparison: 'Better than average - many competitors collect much more data'
        },
        {
          id: 'data-2',
          title: 'Data Sharing',
          summary: 'Limited sharing with service providers only',
          plainEnglish: 'We share data with companies that help us run the service (like payment processors). We never sell your data to advertisers.',
          legalText: 'We may share personal information with third-party service providers who perform services on our behalf, including payment processing, data analysis, email delivery, hosting services, and customer service. These third parties are contractually obligated to maintain confidentiality.',
          riskLevel: 'neutral',
          riskReason: 'Standard industry practice for operational needs',
          industryComparison: 'On par with industry standards'
        },
        {
          id: 'data-3',
          title: 'Data Retention',
          summary: 'Kept while active, deleted on request',
          plainEnglish: 'We keep your data while you use the service. When you delete your account, your data is permanently erased within 30 days.',
          legalText: 'Personal information is retained for as long as necessary to provide services and fulfill transactions. Upon account termination, personal data will be deleted within thirty (30) calendar days, except where retention is required by law.',
          riskLevel: 'safe',
          riskReason: '30-day deletion is faster than most services',
          industryComparison: 'Better than average - many services retain data for years'
        },
      ],
    },
    {
      id: 'rights',
      title: 'Your Rights',
      icon: 'shield',
      description: 'What you can do and what belongs to you',
      clauses: [
        {
          id: 'rights-1',
          title: 'Content Ownership',
          summary: 'You own everything you create',
          plainEnglish: 'Anything you upload or create is 100% yours. We only use it to provide you the service.',
          legalText: 'You retain all ownership rights to content you submit, post, or display on or through the Service. By submitting content, you grant CloudSync Pro a worldwide, non-exclusive, royalty-free license to use, reproduce, and display such content solely for the purpose of providing the Service.',
          riskLevel: 'safe',
          riskReason: 'Full ownership retained with limited service license',
          industryComparison: 'Better than many - some services claim broad content rights'
        },
        {
          id: 'rights-2',
          title: 'Data Portability',
          summary: 'Export all your data anytime',
          plainEnglish: 'You can download all your data in standard formats whenever you want. No lock-in.',
          legalText: 'Users have the right to request and receive their personal data in a structured, commonly used, and machine-readable format. Export functionality is available at no additional charge.',
          riskLevel: 'safe',
          riskReason: 'Full data portability with no restrictions',
          industryComparison: 'Excellent - exceeds legal requirements'
        },
        {
          id: 'rights-3',
          title: 'Account Termination',
          summary: 'Cancel anytime, but read the details',
          plainEnglish: 'You can cancel anytime. Annual plans get prorated refunds in the first 30 days only. After that, no refunds but you keep access until the period ends.',
          legalText: 'Users may terminate their account at any time. For annual subscriptions, a prorated refund is available within thirty (30) days of purchase. After this period, no refunds will be issued, but service access continues until the end of the billing period.',
          riskLevel: 'caution',
          riskReason: 'Refund window is limited - consider this before annual plans',
          industryComparison: 'Mixed - some offer full refunds, others offer none'
        },
      ],
    },
    {
      id: 'company',
      title: 'Our Rights',
      icon: 'building',
      description: 'What we can do with the service',
      clauses: [
        {
          id: 'company-1',
          title: 'Service Changes',
          summary: 'We may update features and pricing',
          plainEnglish: 'We might add, change, or remove features. Price changes only affect new billing cycles and we\'ll warn you 30 days ahead.',
          legalText: 'CloudSync Pro reserves the right to modify, suspend, or discontinue any aspect of the Service at any time. Price changes will be communicated at least thirty (30) days prior to taking effect and will apply only to subsequent billing cycles.',
          riskLevel: 'neutral',
          riskReason: '30-day notice for price changes is reasonable',
          industryComparison: 'Standard practice across the industry'
        },
        {
          id: 'company-2',
          title: 'Terms Updates',
          summary: 'Terms can change with notice',
          plainEnglish: 'We might update these terms. Major changes get email notice. Continuing to use the service means you accept updates.',
          legalText: 'We may revise these Terms from time to time. Material changes will be notified via email to the address associated with your account. Continued use of the Service after changes constitutes acceptance of revised Terms.',
          riskLevel: 'neutral',
          riskReason: 'Email notification for material changes is standard',
          industryComparison: 'On par with industry standards'
        },
        {
          id: 'company-3',
          title: 'Account Suspension',
          summary: 'We can suspend for violations',
          plainEnglish: 'We can suspend accounts that violate our rules or are used for illegal activity. We\'ll try to warn you first for minor issues.',
          legalText: 'CloudSync Pro may suspend or terminate accounts that violate these Terms, engage in illegal activity, or pose security risks. For non-critical violations, we will attempt to provide notice and opportunity to cure before suspension.',
          riskLevel: 'neutral',
          riskReason: 'Warning before suspension is a positive sign',
          industryComparison: 'Better than average - many services suspend without warning'
        },
      ],
    },
    {
      id: 'liability',
      title: 'Liability & Disputes',
      icon: 'scale',
      description: 'What happens if things go wrong',
      clauses: [
        {
          id: 'liability-1',
          title: 'Service Reliability',
          summary: '99.9% uptime target, but no guarantees',
          plainEnglish: 'We aim for 99.9% uptime but can\'t guarantee perfect availability. We\'re not responsible for losses from downtime, though we do offer service credits.',
          legalText: 'The Service is provided "as is" without warranties of any kind. CloudSync Pro targets 99.9% availability but does not guarantee uninterrupted service. Service credits may be issued for extended outages at our discretion.',
          riskLevel: 'caution',
          riskReason: 'No hard SLA guarantee - consider for critical workloads',
          industryComparison: 'Mixed - enterprise plans often include SLA guarantees'
        },
        {
          id: 'liability-2',
          title: 'Liability Cap',
          summary: 'Our liability is limited to what you paid',
          plainEnglish: 'If something goes wrong, the most we\'ll pay is what you\'ve paid us in the last 12 months. We\'re not liable for indirect damages like lost profits.',
          legalText: 'To the maximum extent permitted by law, CloudSync Pro\'s total liability shall not exceed the amounts paid by you in the twelve (12) months preceding the claim. In no event shall we be liable for indirect, incidental, special, or consequential damages.',
          riskLevel: 'caution',
          riskReason: 'Standard limitation but worth understanding',
          industryComparison: 'Industry standard - almost all services have similar caps'
        },
        {
          id: 'liability-3',
          title: 'Dispute Resolution',
          summary: 'Arbitration required, no class actions',
          plainEnglish: 'Disputes go through binding arbitration, not court. You can\'t join class action lawsuits against us. You can opt out of this within 30 days of signing up.',
          legalText: 'Any disputes arising from these Terms shall be resolved through binding arbitration in accordance with AAA rules. Class action waiver applies. Users may opt out of arbitration by providing written notice within thirty (30) days of account creation.',
          riskLevel: 'warning',
          riskReason: 'Limits your legal options - consider opting out',
          industryComparison: 'Common but controversial - 30-day opt-out is a positive'
        },
      ],
    },
    {
      id: 'security',
      title: 'Security',
      icon: 'lock',
      description: 'How we protect your information',
      clauses: [
        {
          id: 'security-1',
          title: 'Encryption',
          summary: 'End-to-end encryption for your files',
          plainEnglish: 'Your files are encrypted before they leave your device. We can\'t read them even if we wanted to.',
          legalText: 'All user content is encrypted using AES-256 encryption at rest and TLS 1.3 in transit. Zero-knowledge architecture ensures that encryption keys are derived from user credentials and are not accessible to CloudSync Pro.',
          riskLevel: 'safe',
          riskReason: 'Zero-knowledge encryption is the gold standard',
          industryComparison: 'Excellent - better than most competitors'
        },
        {
          id: 'security-2',
          title: 'Breach Notification',
          summary: 'We\'ll tell you within 72 hours',
          plainEnglish: 'If there\'s a security breach affecting your data, we\'ll notify you within 72 hours with details on what happened and what to do.',
          legalText: 'In the event of a security breach affecting personal data, CloudSync Pro will notify affected users within seventy-two (72) hours of becoming aware of the breach, in accordance with applicable data protection regulations.',
          riskLevel: 'safe',
          riskReason: '72-hour notification meets the strictest global standards',
          industryComparison: 'Meets GDPR requirements - better than US-only services'
        },
      ],
    },
  ],
};
