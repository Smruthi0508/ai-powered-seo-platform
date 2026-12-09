
import React, { useState } from 'react';

import {
  Search,
  ArrowRight,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Globe,
  BarChart3,
  Clock,
  TrendingUp,
  AlertCircle,
  Sparkles,
  FileText,
  Image,
  Link2,
  Heading1,
  ShieldCheck,
  Smartphone,
  Bot,
  Network,
  Link
} from 'lucide-react';

import { useAudit } from '../context/AuditContext';
import LoadingScanner from '../components/common/LoadingScanner';

export default function Dashboard() {
  const {
    currentUrl,
    runAnalysis,
    isAnalyzing,
    analysisProgress,
    activeAudit,
    analysesHistory,
    selectAuditFromHistory,
    setActiveTab,
    errorMessage
  } = useAudit();

  const [inputUrl, setInputUrl] = useState(currentUrl || '');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (inputUrl.trim()) {
      runAnalysis(inputUrl, 'report');
    }
  };

  const handlePresetClick = (presetUrl) => {
    setInputUrl(presetUrl);
    runAnalysis(presetUrl, 'report');
  };

  if (isAnalyzing) {
    return (
      <LoadingScanner
        targetUrl={inputUrl}
        progress={analysisProgress}
      />
    );
  }

  const passedCount = activeAudit?.passedChecks || 0;
  const failedCount = activeAudit?.failedChecks || 0;
  const totalChecks = activeAudit?.totalChecks ?? 10;
  const totalIssues = activeAudit?.totalIssues || 0;

  const passedPct = totalChecks > 0
    ? Math.round((passedCount / totalChecks) * 100)
    : 0;

  const failedPct = totalChecks > 0
    ? Math.round((failedCount / totalChecks) * 100)
    : 0;

  const heroChecks = [
    { label: 'Page Title', icon: FileText },
    { label: 'Meta Description', icon: FileText },
    { label: 'H1 Heading', icon: Heading1 },
    { label: 'Image Alt Text', icon: Image },
    { label: 'Internal & External Links', icon: Link2 },
    { label: 'HTTPS Security', icon: ShieldCheck },
    { label: 'Canonical URL', icon: Link },
    { label: 'Mobile Viewport', icon: Smartphone },
    { label: 'Robots Directives', icon: Bot },
    { label: 'XML Sitemap', icon: Network }
  ];

  return (
    <div>
      {/* PREMIUM WEBSITE ANALYSIS HERO */}

      <div
        className="analyzer-hero-card"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '32px',
          flexWrap: 'wrap',
          padding: '30px 32px'
        }}
      >
        <div style={{ flex: '1 1 540px', minWidth: 0 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '14px',
              flexWrap: 'wrap'
            }}
          >
            <span
              className="badge"
              style={{
                background: 'rgba(148, 190, 165, 0.17)',
                color: '#c5e3d0',
                border: '1px solid rgba(197, 227, 208, 0.25)',
                padding: '6px 11px'
              }}
            >
              RankPulse by Veyor Labs
            </span>

            <span
              className="badge"
              style={{
                background: 'rgba(16, 185, 129, 0.15)',
                color: '#8ee0b7',
                border: '1px solid rgba(52, 211, 153, 0.25)',
                padding: '6px 11px'
              }}
            >
              <Sparkles size={12} style={{ marginRight: '5px' }} />
              AI-Powered SEO Analysis Active
            </span>
          </div>

          <h2
            className="hero-heading"
            style={{
              maxWidth: '720px',
              fontSize: 'clamp(1.65rem, 2.5vw, 2.15rem)',
              lineHeight: 1.25,
              marginBottom: '12px'
            }}
          >
            Understand Your Website. Improve Your SEO.
          </h2>

          <p
            className="hero-subtitle"
            style={{
              maxWidth: '650px',
              lineHeight: 1.7,
              marginBottom: '22px'
            }}
          >
            <strong style={{ color: '#b7d9c4' }}>
              Analyze. Optimize. Rank.
            </strong>
            {' '}Use Python-based SEO auditing and Gemini AI
            to identify on-page and technical SEO issues,
            understand website content, and receive prioritized
            recommendations.
          </p>

          <form onSubmit={handleSubmit}>
            <div
              className="url-input-group"
              style={{ maxWidth: '760px' }}
            >
              <div className="url-input-icon">
                <Globe size={20} />
              </div>

              <input
                type="text"
                className="url-text-input"
                placeholder="Enter website URL (e.g., https://mytechstore.io)"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                aria-label="Website URL to analyze"
              />

              <button
                type="submit"
                className="btn-primary-action"
                disabled={!inputUrl.trim() || isAnalyzing}
              >
                <Search size={18} />
                <span>Analyze Website</span>
              </button>
            </div>

            {errorMessage && (
              <div
                className="alert-error"
                style={{ maxWidth: '760px', marginTop: '12px' }}
              >
                <AlertCircle size={16} />
                <span>{errorMessage}</span>
              </div>
            )}

            <div
              className="preset-pills-row"
              style={{ marginTop: '16px' }}
            >
              <span className="preset-pill-label">
                Try sample websites:
              </span>

              <button
                type="button"
                className="preset-pill"
                onClick={() => handlePresetClick('https://example.com')}
              >
                example.com
              </button>

              <button
                type="button"
                className="preset-pill"
                onClick={() => handlePresetClick('https://httpbin.org/html')}
              >
                httpbin.org/html
              </button>
            </div>
          </form>
        </div>

        {/* HERO FEATURE PANEL */}

        <div
          style={{
            flex: '0 1 250px',
            minWidth: '210px',
            padding: '19px',
            borderRadius: '15px',
            background: 'rgba(255,255,255,0.055)',
            border: '1px solid rgba(255,255,255,0.13)'
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '6px',
              color: '#c5e3d0',
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '1px',
              textTransform: 'uppercase'
            }}
          >
            <Sparkles size={14} />
            Audit capabilities
          </div>

          <div
            style={{
              fontSize: '1.75rem',
              fontWeight: 750,
              color: '#ffffff',
              marginBottom: '2px'
            }}
          >
            10
          </div>

          <div
            style={{
              fontSize: '0.78rem',
              color: '#c4d5cb',
              marginBottom: '16px'
            }}
          >
            Automated on-page and technical SEO checks
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}
          >
            {heroChecks.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '9px',
                    color: '#e0ebe3',
                    fontSize: '0.78rem'
                  }}
                >
                  <Icon
                    size={15}
                    style={{ color: '#a8d5b8', flexShrink: 0 }}
                  />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>

          <div
            style={{
              height: '1px',
              background: 'rgba(255,255,255,0.15)',
              margin: '17px 0 13px'
            }}
          />

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: '#a9dfc0',
              fontSize: '0.78rem',
              fontWeight: 600
            }}
          >
            <Sparkles size={15} />
            Gemini AI Insights
          </div>
        </div>
      </div>

      {/* PREMIUM SEO OVERVIEW CARDS */}

      <div className="stat-grid">
        <div className="stat-card primary">
          <div>
            <div className="stat-label">SEO Health Score</div>

            <div className="stat-value">
              {activeAudit ? activeAudit.overallScore : 0}
              <span style={{
                fontSize: '1rem',
                color: '#8b958b',
                fontWeight: 500
              }}>
                /100
              </span>
            </div>

            <div className="stat-subtext">
              Grade <strong>{activeAudit?.grade || 'N/A'}</strong>
              {' '}•{' '}
              {activeAudit?.overallScore >= 80
                ? 'Well Optimized'
                : activeAudit?.overallScore >= 60
                  ? 'Needs Attention'
                  : activeAudit
                    ? 'Critical Fixes Required'
                    : 'Awaiting First Audit'}
            </div>
          </div>

          <div className="stat-icon-box primary">
            <TrendingUp size={23} />
          </div>
        </div>

        <div className="stat-card warning">
          <div>
            <div className="stat-label">Total Issues</div>

            <div className="stat-value" style={{ color: '#c18435' }}>
              {totalIssues}
            </div>

            <div className="stat-subtext">
              <strong>{activeAudit?.criticalIssues || 0}</strong>
              {' '}Critical,{' '}
              <strong>{activeAudit?.warningIssues || 0}</strong>
              {' '}Warnings
            </div>
          </div>

          <div className="stat-icon-box warning">
            <AlertTriangle size={23} />
          </div>
        </div>

        <div className="stat-card success">
          <div>
            <div className="stat-label">Passed Checks</div>

            <div className="stat-value" style={{ color: '#4f8065' }}>
              {passedCount}
              <span style={{
                fontSize: '1rem',
                color: '#8b958b',
                fontWeight: 500
              }}>
                / {totalChecks}
              </span>
            </div>

            <div className="stat-subtext">
              <strong>{passedPct}%</strong>
              {' '}of evaluated checks passed
            </div>
          </div>

          <div className="stat-icon-box success">
            <CheckCircle size={23} />
          </div>
        </div>

        <div className="stat-card error">
          <div>
            <div className="stat-label">Failed Checks</div>

            <div className="stat-value" style={{ color: '#c45e56' }}>
              {failedCount}
              <span style={{
                fontSize: '1rem',
                color: '#8b958b',
                fontWeight: 500
              }}>
                / {totalChecks}
              </span>
            </div>

            <div className="stat-subtext">
              <strong>{failedPct}%</strong>
              {' '}of evaluated checks need attention
            </div>
          </div>

          <div className="stat-icon-box error">
            <XCircle size={23} />
          </div>
        </div>
      </div>

      {/* PREMIUM ACTIVE SITE AUDIT SUMMARY */}

      {activeAudit && (
        <div
          className="card"
          style={{
            marginBottom: '28px',
            padding: '24px',
            border: '1px solid #e1dfd3',
            borderRadius: '16px',
            background: '#fffdf7',
            boxShadow: '0 4px 18px rgba(38, 53, 45, 0.045)'
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '16px',
              flexWrap: 'wrap',
              marginBottom: '24px'
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '9px',
                  marginBottom: '7px'
                }}
              >
                <div
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '10px',
                    background: '#edf2e9',
                    color: '#527c68',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <BarChart3 size={19} />
                </div>

                <h3
                  className="card-title"
                  style={{
                    margin: 0,
                    color: '#26352d',
                    fontSize: '1.08rem'
                  }}
                >
                  Active Site Audit
                </h3>
              </div>

              <div
                style={{
                  color: '#527c68',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  marginBottom: '5px'
                }}
              >
                {activeAudit.domain}
              </div>

              <p className="card-desc" style={{ margin: 0 }}>
                Audited {activeAudit.auditedAt}
                {' '}• Python-based SEO checks and AI-assisted insights
              </p>
            </div>

            <button
              className="btn-primary-action"
              style={{
                padding: '10px 17px',
                fontSize: '0.85rem',
                borderRadius: '9px'
              }}
              onClick={() => setActiveTab('report')}
            >
              View Full Report
              <ArrowRight size={15} />
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '14px'
            }}
          >
            {/* PAGE TITLE */}

            <div style={auditDetailCardStyle}>
              <div style={auditDetailHeaderStyle}>
                <div style={auditDetailIconStyle}>
                  <FileText size={17} />
                </div>
                <span style={auditDetailLabelStyle}>Page Title</span>
              </div>

              <p style={auditDetailValueStyle}>
                {activeAudit.pageTitle?.value || 'Not available'}
              </p>

              <div style={auditDetailFooterStyle}>
                <span className={`badge ${
                  activeAudit.pageTitle?.status === 'passed'
                    ? 'badge-success'
                    : 'badge-warning'
                }`}>
                  {activeAudit.pageTitle?.status === 'passed'
                    ? 'Optimized'
                    : 'Needs Attention'}
                </span>

                <span style={auditDetailMetaStyle}>
                  {activeAudit.pageTitle?.length ?? 0} characters
                </span>
              </div>
            </div>

            {/* H1 HEADING */}

            <div style={auditDetailCardStyle}>
              <div style={auditDetailHeaderStyle}>
                <div style={auditDetailIconStyle}>
                  <Heading1 size={18} />
                </div>
                <span style={auditDetailLabelStyle}>H1 Heading</span>
              </div>

              <p style={auditDetailValueStyle}>
                {activeAudit.h1?.value || 'No H1 found'}
              </p>

              <div style={auditDetailFooterStyle}>
                <span className={`badge ${
                  activeAudit.h1?.status === 'passed'
                    ? 'badge-success'
                    : 'badge-error'
                }`}>
                  {activeAudit.h1?.status === 'passed'
                    ? 'Present'
                    : 'Needs Attention'}
                </span>

                <span style={auditDetailMetaStyle}>
                  {activeAudit.h1?.count ?? 0} H1 tags
                </span>
              </div>
            </div>

            {/* IMAGE ALT TAGS */}

            <div style={auditDetailCardStyle}>
              <div style={auditDetailHeaderStyle}>
                <div style={auditDetailIconStyle}>
                  <Image size={17} />
                </div>
                <span style={auditDetailLabelStyle}>Image Alt Tags</span>
              </div>

              <p style={auditDetailValueStyle}>
                {activeAudit.imageAlt?.total === 0
                  ? 'No images found'
                  : activeAudit.imageAlt?.missingAlt === 0
                    ? 'All images have alt tags'
                    : `${activeAudit.imageAlt?.missingAlt} images missing alt`}
              </p>

              <div style={auditDetailFooterStyle}>
                <span className={`badge ${
                  activeAudit.imageAlt?.status === 'not_applicable'
                    ? 'badge-info'
                    : activeAudit.imageAlt?.status === 'passed'
                      ? 'badge-success'
                      : 'badge-error'
                }`}>
                  {activeAudit.imageAlt?.status === 'not_applicable'
                    ? 'Not Applicable'
                    : activeAudit.imageAlt?.status === 'passed'
                      ? 'Optimized'
                      : 'Needs Attention'}
                </span>

                <span style={auditDetailMetaStyle}>
                  {activeAudit.imageAlt?.withAlt ?? 0} / {activeAudit.imageAlt?.total ?? 0}
                  {' '}covered
                </span>
              </div>
            </div>

            {/* HYPERLINKS */}

            <div style={auditDetailCardStyle}>
              <div style={auditDetailHeaderStyle}>
                <div style={auditDetailIconStyle}>
                  <Link2 size={17} />
                </div>
                <span style={auditDetailLabelStyle}>Hyperlinks</span>
              </div>

              <p style={auditDetailValueStyle}>
                {activeAudit.links?.internal ?? 0} Internal
                {' '}•{' '}
                {activeAudit.links?.external ?? 0} External
              </p>

              <div style={auditDetailFooterStyle}>
                <span className="badge badge-info">
                  Link Analysis
                </span>

                <span style={auditDetailMetaStyle}>
                  Status not verified
                </span>
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginTop: '19px',
              padding: '12px 14px',
              background: '#f5f1e6',
              borderRadius: '10px',
              color: '#66766a',
              fontSize: '0.78rem'
            }}
          >
            <Sparkles size={15} color="#527c68" />
            <span>
              SEO findings are evaluated using 10 automated checks
              across on-page and technical SEO. Gemini AI provides
              additional website insights and prioritized recommendations.
            </span>
          </div>
        </div>
      )}

      {/* RECENT WEBSITE ANALYSES */}

      <div className="card recent-analyses-card">
        <div className="card-header-clean">
          <div>
            <h3 className="card-title">
              <Clock size={18} color="#527c68" />
              Recent Website Analyses
            </h3>

            <p className="card-desc">
              Review your previous website audits, SEO scores, and detected issues.
            </p>
          </div>

          <span
            style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              color: '#527c68',
              background: '#edf2e9',
              padding: '7px 12px',
              borderRadius: '20px'
            }}
          >
            {analysesHistory.length} Audits
          </span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="custom-table">
            <thead>
              <tr>
                <th>Website / URL</th>
                <th>SEO Health</th>
                <th>Issues</th>
                <th>Checks Passed</th>
                <th>Audited</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {analysesHistory.length > 0 ? (
                analysesHistory.map((site) => {
                  const isCurrentActive = activeAudit?.id === site.id;

                  const scoreColor =
                    site.overallScore >= 80
                      ? '#527c68'
                      : site.overallScore >= 60
                        ? '#c28b35'
                        : '#c45b50';

                  return (
                    <tr
                      key={site.id}
                      style={{
                        backgroundColor: isCurrentActive
                          ? '#f0f3e9'
                          : 'transparent'
                      }}
                    >
                      <td>
                        <div className="table-site-info">
                          <span
                            className="table-site-domain"
                            style={{
                              color: '#26352d',
                              fontWeight: 700
                            }}
                          >
                            {site.domain}

                            {isCurrentActive && (
                              <span
                                style={{
                                  marginLeft: '8px',
                                  padding: '3px 8px',
                                  borderRadius: '20px',
                                  background: '#dce8dc',
                                  color: '#41664f',
                                  fontSize: '0.65rem',
                                  fontWeight: 700
                                }}
                              >
                                ACTIVE
                              </span>
                            )}
                          </span>

                          <span
                            className="table-site-url"
                            style={{
                              color: '#858b80',
                              fontSize: '0.76rem',
                              overflowWrap: 'anywhere'
                            }}
                          >
                            {site.url}
                          </span>
                        </div>
                      </td>

                      <td>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '9px',
                            flexWrap: 'wrap'
                          }}
                        >
                          <span
                            style={{
                              fontSize: '1rem',
                              fontWeight: 800,
                              color: scoreColor
                            }}
                          >
                            {site.overallScore}%
                          </span>

                          <span
                            style={{
                              padding: '4px 8px',
                              borderRadius: '6px',
                              background: '#f0eee5',
                              color: '#686e62',
                              fontSize: '0.72rem',
                              fontWeight: 700
                            }}
                          >
                            Grade {site.grade}
                          </span>
                        </div>
                      </td>

                      <td>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            padding: '5px 10px',
                            borderRadius: '20px',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            background:
                              site.totalIssues > 5
                                ? '#f8e7e3'
                                : site.totalIssues > 0
                                  ? '#f8f0dc'
                                  : '#e5eee5',
                            color:
                              site.totalIssues > 5
                                ? '#a94d42'
                                : site.totalIssues > 0
                                  ? '#98702c'
                                  : '#527c58'
                          }}
                        >
                          {site.totalIssues} Issues
                        </span>
                      </td>

                      <td>
                        <span
                          style={{
                            color: '#475348',
                            fontSize: '0.85rem',
                            fontWeight: 650
                          }}
                        >
                          {site.passedChecks} / {site.totalChecks}
                        </span>
                      </td>

                      <td>
                        <span
                          style={{
                            color: '#777d73',
                            fontSize: '0.8rem'
                          }}
                        >
                          {site.auditedAt}
                        </span>
                      </td>

                      <td style={{ textAlign: 'right' }}>
                        <button
                          className="btn-primary-action"
                          style={{
                            padding: '8px 13px',
                            fontSize: '0.76rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '7px',
                            borderRadius: '8px'
                          }}
                          onClick={() => selectAuditFromHistory(site.id)}
                        >
                          View Report
                          <ArrowRight size={13} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="6">
                    <div
                      style={{
                        padding: '42px 20px',
                        textAlign: 'center'
                      }}
                    >
                      <Clock
                        size={30}
                        color="#9aa394"
                        style={{ marginBottom: '12px' }}
                      />

                      <h4
                        style={{
                          color: '#354438',
                          fontSize: '0.95rem',
                          margin: '0 0 7px'
                        }}
                      >
                        No Website Audits Yet
                      </h4>

                      <p
                        style={{
                          color: '#858b80',
                          fontSize: '0.82rem',
                          margin: 0
                        }}
                      >
                        Your completed website analyses will appear here.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ACTIVE AUDIT DETAIL STYLES */

const auditDetailCardStyle = {
  background: '#fffefa',
  border: '1px solid #e7e5da',
  borderRadius: '12px',
  padding: '17px',
  minWidth: 0,
  transition: 'all 0.2s ease'
};

const auditDetailHeaderStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '9px',
  marginBottom: '13px'
};

const auditDetailIconStyle = {
  width: '32px',
  height: '32px',
  borderRadius: '9px',
  background: '#edf2e9',
  color: '#527c68',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
};

const auditDetailLabelStyle = {
  color: '#777d73',
  fontSize: '0.76rem',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.4px'
};

const auditDetailValueStyle = {
  color: '#26352d',
  fontSize: '0.9rem',
  fontWeight: 650,
  lineHeight: 1.55,
  minHeight: '44px',
  margin: '0 0 13px',
  overflowWrap: 'anywhere'
};

const auditDetailFooterStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '8px'
};

const auditDetailMetaStyle = {
  fontSize: '0.72rem',
  color: '#858b80'
};
