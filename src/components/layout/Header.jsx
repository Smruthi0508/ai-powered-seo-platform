
import React from 'react';
import {
  Menu,
  Globe,
  ArrowRight,
  Sparkles,
  ChevronRight
} from 'lucide-react';

import { useAudit } from '../../context/AuditContext';

export default function Header({ onToggleMenu }) {
  const {
    activeTab,
    activeAudit,
    setActiveTab
  } = useAudit();

  const pageDetails = {
    dashboard: {
      title: 'Overview Dashboard',
      subtitle: 'Monitor your website SEO performance'
    },
    analyzer: {
      title: 'Website SEO Analyzer',
      subtitle: 'Analyze your website and discover opportunities'
    },
    report: {
      title: 'Comprehensive SEO Audit Report',
      subtitle: 'Review your website audit results'
    },
    recommendations: {
      title: 'Optimization Recommendations',
      subtitle: 'Turn SEO insights into actionable improvements'
    },
    about: {
      title: 'About RankPulse',
      subtitle: 'Learn about the platform and its technology'
    }
  };

  const currentPage = pageDetails[activeTab] || {
    title: 'RankPulse',
    subtitle: 'AI-powered SEO intelligence'
  };

  const scoreColor =
    activeAudit?.overallScore >= 80
      ? '#527c68'
      : activeAudit?.overallScore >= 60
        ? '#b88735'
        : '#c45d55';

  return (
    <header className="top-header">
      {/* Left Section */}
      <div className="header-left">
        <button
          className="menu-toggle-btn"
          onClick={onToggleMenu}
          aria-label="Toggle navigation menu"
          type="button"
        >
          <Menu size={20} />
        </button>

        <div className="header-context-title">
          <div className="header-breadcrumb">
            <span>RANKPULSE</span>
            <ChevronRight size={13} />
            <span className="header-current-section">
              {activeTab === 'about'
                ? 'PROJECT'
                : activeTab === 'dashboard'
                  ? 'WORKSPACE'
                  : 'SEO TOOLS'}
            </span>
          </div>

          <h1 className="page-title">
            {currentPage.title}
          </h1>

          <p
            style={{
              margin: '3px 0 0',
              fontSize: '0.76rem',
              color: '#858a80',
              lineHeight: 1.4
            }}
          >
            {currentPage.subtitle}
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="header-right">
        {activeAudit && (
          <div
            className="active-site-pill"
            title={`Currently inspecting: ${activeAudit.url}`}
          >
            <Globe size={15} />

            <span className="active-site-domain">
              {activeAudit.domain}
            </span>

            <span
              style={{
                backgroundColor: `${scoreColor}18`,
                color: scoreColor,
                fontSize: '0.7rem',
                padding: '4px 8px',
                borderRadius: '20px',
                fontWeight: 700,
                whiteSpace: 'nowrap'
              }}
            >
              {activeAudit.overallScore}/100
            </span>
          </div>
        )}

        {activeTab !== 'analyzer' && (
          <button
            className="btn-primary-action"
            style={{
              padding: '9px 15px',
              fontSize: '0.82rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              whiteSpace: 'nowrap'
            }}
            onClick={() => setActiveTab('analyzer')}
            type="button"
          >
            <Sparkles size={15} />
            <span>Audit Site</span>
            <ArrowRight size={14} />
          </button>
        )}
      </div>
    </header>
  );
}
