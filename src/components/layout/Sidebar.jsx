
import React from 'react';
import {
  LayoutDashboard,
  Search,
  FileCheck2,
  Lightbulb,
  Info,
  X,
  BrainCircuit,
  ChevronRight
} from 'lucide-react';

import { useAudit } from '../../context/AuditContext';

export default function Sidebar({ isOpen, onClose }) {
  const {
    activeTab,
    setActiveTab,
    activeAudit,
    resolvedIssues
  } = useAudit();

  const totalRecommendations =
    activeAudit?.recommendations?.length || 0;

  const resolvedCount = resolvedIssues?.size || 0;

  const unresolvedCount = Math.max(
    0,
    totalRecommendations - resolvedCount
  );

  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      description: 'Overview',
      icon: LayoutDashboard
    },
    {
      id: 'analyzer',
      label: 'Website Analyzer',
      description: 'Analyze your website',
      icon: Search
    },
    {
      id: 'report',
      label: 'SEO Audit Report',
      description: 'Audit insights',
      icon: FileCheck2,
      badge: activeAudit
        ? `${activeAudit.overallScore}%`
        : null
    },
    {
      id: 'recommendations',
      label: 'Recommendations',
      description: 'SEO improvements',
      icon: Lightbulb,
      badge: unresolvedCount > 0
        ? unresolvedCount
        : null
    },
    {
      id: 'about',
      label: 'About Project',
      description: 'Project information',
      icon: Info,
      badge: 'College'
    }
  ];

  const handleNavClick = (tabId) => {
    setActiveTab(tabId);

    if (onClose) {
      onClose();
    }
  };

  return (
    <aside
      className={`sidebar ${isOpen ? 'open' : ''}`}
      aria-label="Main sidebar"
    >
      {/* Brand Header */}
      <div className="sidebar-header">
        <div
          className="brand-wrapper"
          role="button"
          tabIndex={0}
          onClick={() => handleNavClick('dashboard')}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              handleNavClick('dashboard');
            }
          }}
          aria-label="RankPulse dashboard"
        >
          <div className="brand-icon-box">
            <img
              src="/rankpulse-icon.png"
              alt="RankPulse"
              className="brand-logo-img"
            />
          </div>

          <div className="brand-text">
            <div className="brand-title">RankPulse</div>
            <div className="brand-subtitle">
              BY VEYOR LABS
            </div>
          </div>
        </div>

        <button
          className="menu-toggle-btn"
          onClick={onClose}
          aria-label="Close sidebar"
          type="button"
        >
          <X size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        <div className="nav-section-label">
          WORKSPACE
        </div>

        <div className="nav-links-wrapper">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`nav-link ${isActive ? 'active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                title={item.description}
              >
                <span className="nav-icon-wrapper">
                  <Icon className="nav-icon" size={19} />
                </span>

                <span className="nav-link-label">
                  {item.label}
                </span>

                {item.badge && (
                  <span className="nav-badge">
                    {item.badge}
                  </span>
                )}

                {isActive && (
                  <ChevronRight
                    size={15}
                    className="nav-active-indicator"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Bottom AI Information */}
      <div className="sidebar-footer">
        <div className="backend-indicator-card">
          <div className="indicator-row">
            <span className="pulse-dot"></span>

            <BrainCircuit
              size={17}
              color="#a7c5ad"
            />

            <span
              style={{
                fontWeight: 600,
                color: '#f1f5f9',
                fontSize: '0.82rem'
              }}
            >
              AI-Powered Analysis
            </span>
          </div>

          <p
            style={{
              color: '#aab8ad',
              fontSize: '0.73rem',
              marginTop: '8px',
              lineHeight: 1.6
            }}
          >
            Python SEO Engine
            <br />
            FastAPI · Gemini AI
          </p>

          <div
            style={{
              marginTop: '12px',
              paddingTop: '10px',
              borderTop: '1px solid rgba(255,255,255,0.10)',
              fontSize: '0.68rem',
              color: '#91a397',
              letterSpacing: '0.04em'
            }}
          >
            RANKPULSE · VEYOR LABS
          </div>
        </div>
      </div>
    </aside>
  );
}
