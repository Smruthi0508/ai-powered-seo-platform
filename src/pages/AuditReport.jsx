
import React, { useState } from 'react';
import {
  Globe,
  Clock,
  ExternalLink,
  ArrowRight,
  FileText,
  Heading1,
  Link2,
  ShieldCheck,
  Copy,
  Check,
  Image as ImageIcon,
  CheckCircle2,
  AlertTriangle,
  XCircle
} from 'lucide-react';

import { useAudit } from '../context/AuditContext';
import ScoreGauge from '../components/common/ScoreGauge';
import SerpPreview from '../components/audit/SerpPreview';
import ImageAltIssues from '../components/audit/ImageAltIssues';
import CheckItem from '../components/audit/CheckItem';

export default function AuditReport() {
  const { activeAudit, setActiveTab } = useAudit();

  const [checkFilter, setCheckFilter] = useState('all');
  const [copied, setCopied] = useState(false);

  const colors = {
    forest: '#20372d',
    forestLight: '#2c493b',
    sage: '#527e69',
    sageLight: '#e6eee7',
    ivory: '#f7f5eb',
    card: '#fffdf7',
    text: '#26372e',
    muted: '#788078',
    border: '#deded1',
    soft: '#f7f6ef'
  };

  if (!activeAudit) {
    return (
      <div style={{
        minHeight: '400px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '30px 15px'
      }}>
        <div style={{
          width: '100%',
          maxWidth: '520px',
          background: colors.card,
          border: `1px solid ${colors.border}`,
          borderRadius: '20px',
          padding: '45px 25px',
          textAlign: 'center',
          boxShadow: '0 8px 25px rgba(38,55,46,0.05)'
        }}>
          <div style={{
            width: '65px',
            height: '65px',
            borderRadius: '18px',
            background: colors.sageLight,
            color: colors.sage,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px'
          }}>
            <Globe size={30} />
          </div>

          <h2 style={{
            fontFamily: 'Georgia, serif',
            fontSize: '1.6rem',
            fontWeight: 400,
            color: colors.forest,
            marginBottom: '10px'
          }}>
            No Audit Report Loaded
          </h2>

          <p style={{
            color: colors.muted,
            fontSize: '0.9rem',
            lineHeight: 1.7,
            marginBottom: '23px'
          }}>
            Analyze a website first to explore its SEO health,
            technical findings, and optimization opportunities.
          </p>

          <button
            onClick={() => setActiveTab('analyzer')}
            style={primaryButton}
          >
            Go to Website Analyzer
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    );
  }

  const {
    url,
    domain,
    overallScore = 0,
    grade,
    auditedAt,
    pageTitle,
    metaDescription,
    h1,
    imageAlt,
    links,
    crawlDetails,
    checks = []
  } = activeAudit;

  const filteredChecks = checks.filter((check) => {
    if (checkFilter === 'all') return true;
    return check.status === checkFilter;
  });

  const passedCount = checks.filter(
    check => check.status === 'passed'
  ).length;

  const warningCount = checks.filter(
    check => check.status === 'warning'
  ).length;

  const failedCount = checks.filter(
    check => check.status === 'failed'
  ).length;

  const notApplicableCount = checks.filter(
    check => check.status === 'not_applicable'
  ).length;

  const issueCount = warningCount + failedCount;

  const scoreColor =
    overallScore >= 80
      ? '#527e69'
      : overallScore >= 60
      ? '#c18a39'
      : '#c45e50';

  const handleCopySummary = async () => {
    const summary = `SEO Audit Summary for ${url}
SEO Health Score: ${overallScore}/100
Grade: ${grade || 'Not available'}
Page Title: ${pageTitle?.value || 'Missing'}
Title Length: ${pageTitle?.length || 0} characters
Meta Description: ${metaDescription?.value || 'Missing'}
H1 Heading: ${h1?.value || 'Missing'}
H1 Count: ${h1?.count || 0}
Images Missing Alt Text: ${imageAlt?.missingAlt ?? 'Not available'}
Total Images: ${imageAlt?.total ?? 'Not available'}
Internal Links: ${links?.internal ?? 0}
External Links: ${links?.external ?? 0}
Checks Passed: ${passedCount}
Warnings: ${warningCount}
Failed Checks: ${failedCount}

Audited using RankPulse by Veyor Labs.`;

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      window.prompt('Copy your SEO audit summary:', summary);
    }
  };

  const filterOptions = [
    { id: 'all', label: 'All', count: checks.length },
    { id: 'passed', label: 'Passed', count: passedCount },
    { id: 'warning', label: 'Warnings', count: warningCount },
    { id: 'failed', label: 'Failed', count: failedCount },
    {
      id: 'not_applicable',
      label: 'Not Applicable',
      count: notApplicableCount
    }
  ];

  const metricCards = [
    {
      title: 'Page Title',
      icon: FileText,
      value: pageTitle?.value || 'No title tag configured',
      status: pageTitle?.status === 'passed' ? 'Passed' : 'Needs attention',
      passed: pageTitle?.status === 'passed',
      detail: `${pageTitle?.length || 0} characters`,
      recommendation: 'Recommended: 50–60 characters',
      message: pageTitle?.message
    },
    {
      title: 'Meta Description',
      icon: FileText,
      value: metaDescription?.value || 'No meta description found',
      status:
        metaDescription?.status === 'passed'
          ? 'Passed'
          : metaDescription?.value
          ? 'Warning'
          : 'Missing',
      passed: metaDescription?.status === 'passed',
      detail: `${metaDescription?.length || 0} characters`,
      recommendation: 'Recommended: 120–160 characters',
      message: metaDescription?.message
    },
    {
      title: 'Primary H1 Heading',
      icon: Heading1,
      value: h1?.value || 'Missing H1 heading tag',
      status:
        h1?.count === 1
          ? 'Passed'
          : 'Needs attention',
      passed: h1?.status === 'passed',
      detail: `${h1?.count || 0} H1 heading(s) found`,
      recommendation: 'Recommended: one clear primary H1',
      message: h1?.message
    }
  ];

  const linkMetrics = [
    {
      label: 'Total Links',
      value: links?.total ?? 0,
      background: '#f0eee5',
      color: colors.forest
    },
    {
      label: 'Internal',
      value: links?.internal ?? 0,
      background: '#e5ede4',
      color: '#426b52'
    },
    {
      label: 'External',
      value: links?.external ?? 0,
      background: '#e9edf2',
      color: '#526b86'
    }
  ];

  return (
    <div style={{
      color: colors.text,
      paddingBottom: '30px'
    }}>

      {/* PAGE INTRODUCTION */}

      <div style={{
        marginBottom: '24px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          color: colors.sage,
          fontSize: '0.74rem',
          fontWeight: 800,
          letterSpacing: '1.4px',
          textTransform: 'uppercase',
          marginBottom: '9px'
        }}>
          <ShieldCheck size={15} />
          SEO Intelligence
        </div>

        <h1 style={{
          fontFamily: 'Georgia, serif',
          fontSize: 'clamp(1.8rem, 3vw, 2.3rem)',
          fontWeight: 400,
          color: colors.forest,
          marginBottom: '8px'
        }}>
          SEO Audit Report
        </h1>

        <p style={{
          color: colors.muted,
          fontSize: '0.9rem',
          lineHeight: 1.7
        }}>
          Explore your website's SEO health, audit findings,
          and optimization opportunities.
        </p>
      </div>

      {/* REPORT HEADER */}

      <section style={{
        background: `linear-gradient(125deg, ${colors.forest} 0%, #2b4839 100%)`,
        borderRadius: '19px',
        padding: 'clamp(22px, 3vw, 30px)',
        marginBottom: '23px',
        color: colors.ivory,
        boxShadow: '0 10px 26px rgba(32,55,45,0.11)'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '22px',
          flexWrap: 'wrap'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '15px',
            minWidth: 0,
            flex: '1 1 300px'
          }}>
            <div style={{
              width: '53px',
              height: '53px',
              borderRadius: '15px',
              background: 'rgba(255,255,255,0.10)',
              border: '1px solid rgba(255,255,255,0.15)',
              color: '#d3e5d2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <Globe size={26} />
            </div>

            <div style={{ minWidth: 0 }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '9px',
                flexWrap: 'wrap',
                marginBottom: '7px'
              }}>
                <h2 style={{
                  fontSize: '1.18rem',
                  fontWeight: 700,
                  color: '#f5f2e7',
                  overflowWrap: 'anywhere'
                }}>
                  {domain || url}
                </h2>

                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open website in new tab"
                  style={{
                    display: 'flex',
                    color: '#c4d8c4'
                  }}
                >
                  <ExternalLink size={16} />
                </a>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '9px',
                flexWrap: 'wrap',
                color: '#c1cdbf',
                fontSize: '0.77rem'
              }}>
                <span style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px'
                }}>
                  <Clock size={13} />
                  {auditedAt || 'Recently audited'}
                </span>

                {crawlDetails?.loadTime && (
                  <span>
                    • Response: {crawlDetails.loadTime}
                  </span>
                )}

                {crawlDetails?.responseCode && (
                  <span>
                    • HTTP {crawlDetails.responseCode}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '18px',
            flexWrap: 'wrap'
          }}>
            <div style={{
              textAlign: 'right'
            }}>
              <div style={{
                fontSize: '0.72rem',
                color: '#c2cdbf',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.8px',
                marginBottom: '5px'
              }}>
                SEO Health Score
              </div>

              <div style={{
                fontSize: '2rem',
                fontWeight: 800,
                color: overallScore >= 80
                  ? '#a9d6ae'
                  : overallScore >= 60
                  ? '#e8c77e'
                  : '#edaaa0'
              }}>
                {overallScore}/100
              </div>

              <div style={{
                color: '#c2cdbf',
                fontSize: '0.76rem'
              }}>
                Grade: {grade || 'N/A'}
              </div>
            </div>

            <div style={{
              background: 'rgba(255,255,255,0.08)',
              borderRadius: '15px',
              padding: '8px'
            }}>
              <ScoreGauge
                score={overallScore}
                grade={grade}
                size={84}
              />
            </div>
          </div>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '15px',
          marginTop: '25px',
          paddingTop: '19px',
          borderTop: '1px solid rgba(255,255,255,0.14)'
        }}>
          <div style={{
            display: 'flex',
            gap: '18px',
            flexWrap: 'wrap'
          }}>
            {[
              { label: 'Passed', count: passedCount, color: '#a9d6ae' },
              { label: 'Warnings', count: warningCount, color: '#e8c77e' },
              { label: 'Failed', count: failedCount, color: '#edaaa0' }
            ].map(item => (
              <div key={item.label} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                fontSize: '0.8rem',
                color: '#e1e8dc'
              }}>
                <span style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: item.color
                }} />
                <strong style={{ color: item.color }}>
                  {item.count}
                </strong>
                {item.label}
              </div>
            ))}
          </div>

          <button
            onClick={handleCopySummary}
            style={{
              ...secondaryButton,
              background: copied ? '#e5ede4' : 'rgba(255,255,255,0.10)',
              color: copied ? colors.forest : '#f3f2e9',
              border: '1px solid rgba(255,255,255,0.2)'
            }}
          >
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? 'Copied!' : 'Copy Summary'}
          </button>
        </div>
      </section>

      {/* SERP PREVIEW */}

      <section style={sectionStyle}>
        <div style={sectionHeadingStyle}>
          <div style={sectionIconStyle}>
            <Globe size={19} />
          </div>

          <div>
            <h3 style={sectionTitleStyle}>
              Search Engine Preview
            </h3>
            <p style={sectionDescriptionStyle}>
              See how your website metadata may appear in search results.
            </p>
          </div>
        </div>

        <SerpPreview
          title={pageTitle?.value}
          description={metaDescription?.value}
          url={url}
        />
      </section>

      {/* SEO METRICS */}

      <section style={{
        marginBottom: '23px'
      }}>
        <div style={{
          marginBottom: '15px'
        }}>
          <h3 style={{
            fontFamily: 'Georgia, serif',
            fontSize: '1.35rem',
            fontWeight: 400,
            color: colors.forest,
            marginBottom: '5px'
          }}>
            On-Page SEO Metrics
          </h3>

          <p style={{
            fontSize: '0.84rem',
            color: colors.muted
          }}>
            A closer look at important elements of your webpage.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 285px), 1fr))',
          gap: '15px'
        }}>
          {metricCards.map((metric) => {
            const Icon = metric.icon;

            return (
              <article key={metric.title} style={metricCardStyle}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  marginBottom: '18px'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '9px'
                  }}>
                    <div style={metricIconStyle}>
                      <Icon size={19} />
                    </div>

                    <h4 style={{
                      fontSize: '0.94rem',
                      fontWeight: 700,
                      color: colors.forest
                    }}>
                      {metric.title}
                    </h4>
                  </div>

                  <span style={{
                    ...statusPillStyle,
                    background: metric.passed ? '#e5ede4' : '#f8eee0',
                    color: metric.passed ? '#426b52' : '#9b7035'
                  }}>
                    {metric.passed ? 'Passed' : metric.status}
                  </span>
                </div>

                <p style={{
                  color: colors.text,
                  fontSize: '0.89rem',
                  fontWeight: 600,
                  lineHeight: 1.65,
                  overflowWrap: 'anywhere',
                  minHeight: '48px',
                  marginBottom: '16px'
                }}>
                  {metric.value}
                </p>

                <div style={detailPanelStyle}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '8px',
                    flexWrap: 'wrap',
                    fontSize: '0.77rem',
                    color: colors.muted
                  }}>
                    <strong style={{ color: colors.forest }}>
                      {metric.detail}
                    </strong>
                    <span>{metric.recommendation}</span>
                  </div>

                  {metric.message && (
                    <p style={{
                      fontSize: '0.76rem',
                      lineHeight: 1.6,
                      color: colors.muted,
                      marginTop: '8px'
                    }}>
                      {metric.message}
                    </p>
                  )}
                </div>
              </article>
            );
          })}

          {/* LINK ANALYSIS */}

          <article style={metricCardStyle}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '9px',
              marginBottom: '18px'
            }}>
              <div style={metricIconStyle}>
                <Link2 size={19} />
              </div>

              <h4 style={{
                fontSize: '0.94rem',
                fontWeight: 700,
                color: colors.forest
              }}>
                Link Analysis
              </h4>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '9px',
              marginBottom: '15px'
            }}>
              {linkMetrics.map(item => (
                <div key={item.label} style={{
                  background: item.background,
                  padding: '13px 7px',
                  borderRadius: '10px',
                  textAlign: 'center'
                }}>
                  <div style={{
                    fontSize: '0.68rem',
                    color: colors.muted,
                    marginBottom: '5px'
                  }}>
                    {item.label}
                  </div>

                  <div style={{
                    fontSize: '1.35rem',
                    fontWeight: 800,
                    color: item.color
                  }}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <div style={detailPanelStyle}>
              <p style={{
                fontSize: '0.78rem',
                color: colors.muted,
                lineHeight: 1.6
              }}>
                {links?.message ||
                  'Internal and external hyperlinks identified on the webpage.'}
              </p>
              <p style={{
                fontSize: '0.72rem',
                color: '#9b7035',
                marginTop: '7px'
              }}>
                Link destinations have not been independently verified.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* IMAGE ALT ANALYSIS */}

      <section style={{
        ...sectionStyle,
        marginBottom: '23px'
      }}>
        <div style={sectionHeadingStyle}>
          <div style={sectionIconStyle}>
            <ImageIcon size={19} />
          </div>

          <div>
            <h3 style={sectionTitleStyle}>
              Image Alt Attribute Analysis
            </h3>

            <p style={sectionDescriptionStyle}>
              Review image alternative text coverage on your webpage.
            </p>
          </div>
        </div>

        <ImageAltIssues imageAltData={imageAlt} />
      </section>

      {/* DETAILED SEO CHECKPOINTS */}

      <section style={sectionStyle}>
        <div style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '18px',
          marginBottom: '22px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px'
          }}>
            <div style={sectionIconStyle}>
              <ShieldCheck size={20} />
            </div>

            <div>
              <h3 style={sectionTitleStyle}>
                On-Page SEO Checkpoints
              </h3>

              <p style={{
                ...sectionDescriptionStyle,
                maxWidth: '540px'
              }}>
                Review the automated checks covering page titles,
                meta descriptions, H1 headings, image alt attributes,
                and links.
              </p>
            </div>
          </div>

          <span style={{
            ...statusPillStyle,
            background: colors.sageLight,
            color: colors.forestLight,
            padding: '8px 13px'
          }}>
            {checks.length} Checks Evaluated
          </span>
        </div>

        {/* CHECK SUMMARY */}

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(125px, 1fr))',
          gap: '10px',
          marginBottom: '21px'
        }}>
          {[
            {
              label: 'Passed',
              count: passedCount,
              icon: CheckCircle2,
              color: '#527e69',
              background: '#e6eee7'
            },
            {
              label: 'Warnings',
              count: warningCount,
              icon: AlertTriangle,
              color: '#b17d35',
              background: '#f8eee0'
            },
            {
              label: 'Failed',
              count: failedCount,
              icon: XCircle,
              color: '#bb6254',
              background: '#f8e9e5'
            }
          ].map(item => {
            const Icon = item.icon;

            return (
              <div key={item.label} style={{
                background: item.background,
                borderRadius: '11px',
                padding: '13px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <Icon size={19} color={item.color} />

                <div>
                  <div style={{
                    fontSize: '1.15rem',
                    fontWeight: 800,
                    color: item.color
                  }}>
                    {item.count}
                  </div>

                  <div style={{
                    fontSize: '0.73rem',
                    color: colors.muted
                  }}>
                    {item.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* FILTERS */}

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          flexWrap: 'wrap',
          paddingBottom: '17px',
          borderBottom: `1px solid ${colors.border}`
        }}>
          {filterOptions.map(option => (
            <button
              key={option.id}
              onClick={() => setCheckFilter(option.id)}
              style={{
                padding: '8px 13px',
                borderRadius: '9px',
                border: `1px solid ${
                  checkFilter === option.id
                    ? colors.forest
                    : colors.border
                }`,
                background: checkFilter === option.id
                  ? colors.forest
                  : '#f8f7f0',
                color: checkFilter === option.id
                  ? '#ffffff'
                  : colors.muted,
                fontSize: '0.77rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {option.label} ({option.count})
            </button>
          ))}
        </div>

        {/* CHECK RESULTS */}

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          marginTop: '7px'
        }}>
          {filteredChecks.length > 0 ? (
            filteredChecks.map(check => (
              <CheckItem
                key={check.id}
                check={check}
              />
            ))
          ) : (
            <div style={{
              padding: '35px 15px',
              textAlign: 'center',
              color: colors.muted
            }}>
              <ShieldCheck
                size={30}
                color={colors.sage}
                style={{ marginBottom: '10px' }}
              />

              <p style={{
                fontWeight: 700,
                color: colors.forest,
                marginBottom: '5px'
              }}>
                No matching checks
              </p>

              <p style={{ fontSize: '0.82rem' }}>
                No checks match the selected filter.
              </p>
            </div>
          )}
        </div>

        {/* RECOMMENDATIONS CTA */}

        <div style={{
          marginTop: '22px',
          padding: '19px',
          background: '#edf2e9',
          border: '1px solid #dce6d9',
          borderRadius: '13px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '15px'
        }}>
          <div>
            <h4 style={{
              fontSize: '0.9rem',
              color: colors.forest,
              fontWeight: 700,
              marginBottom: '5px'
            }}>
              Ready to improve your SEO?
            </h4>

            <p style={{
              fontSize: '0.79rem',
              color: colors.muted,
              lineHeight: 1.6
            }}>
              Explore prioritized recommendations to address your audit findings.
            </p>
          </div>

          <button
            onClick={() => setActiveTab('recommendations')}
            style={primaryButton}
          >
            View Recommendations
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* REPORT FOOTNOTE */}

      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px',
        marginTop: '17px',
        padding: '13px 15px',
        color: colors.muted,
        fontSize: '0.75rem',
        lineHeight: 1.65
      }}>
        <ShieldCheck
          size={16}
          color={colors.sage}
          style={{ flexShrink: 0, marginTop: '2px' }}
        />

        <p>
          RankPulse calculates a custom SEO health score based on its
          automated checks. This score is not an official Google score
          or a direct measurement of search rankings.
        </p>
      </div>
    </div>
  );
}

const primaryButton = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '9px',
  padding: '11px 17px',
  background: '#527e69',
  color: '#ffffff',
  border: 'none',
  borderRadius: '9px',
  fontSize: '0.84rem',
  fontWeight: 700,
  cursor: 'pointer'
};

const secondaryButton = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  padding: '9px 14px',
  borderRadius: '9px',
  fontSize: '0.8rem',
  fontWeight: 700,
  cursor: 'pointer'
};

const sectionStyle = {
  background: '#fffdf7',
  border: '1px solid #deded1',
  borderRadius: '17px',
  padding: 'clamp(18px, 3vw, 25px)',
  marginBottom: '23px',
  boxShadow: '0 3px 12px rgba(38,55,46,0.035)'
};

const sectionHeadingStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  marginBottom: '20px'
};

const sectionIconStyle = {
  width: '40px',
  height: '40px',
  flexShrink: 0,
  borderRadius: '11px',
  background: '#e6eee7',
  color: '#527e69',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
};

const sectionTitleStyle = {
  fontFamily: 'Georgia, serif',
  fontSize: '1.28rem',
  fontWeight: 400,
  color: '#20372d',
  marginBottom: '5px'
};

const sectionDescriptionStyle = {
  color: '#788078',
  fontSize: '0.81rem',
  lineHeight: 1.65
};

const metricCardStyle = {
  background: '#fffdf7',
  border: '1px solid #deded1',
  borderRadius: '15px',
  padding: '19px',
  minWidth: 0,
  boxShadow: '0 3px 12px rgba(38,55,46,0.025)'
};

const metricIconStyle = {
  width: '35px',
  height: '35px',
  borderRadius: '10px',
  background: '#e6eee7',
  color: '#527e69',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0
};

const statusPillStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '6px 9px',
  borderRadius: '30px',
  fontSize: '0.68rem',
  fontWeight: 800,
  whiteSpace: 'nowrap'
};

const detailPanelStyle = {
  background: '#f7f6ef',
  border: '1px solid #e8e5d9',
  borderRadius: '9px',
  padding: '11px'
};
