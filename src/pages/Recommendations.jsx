
import React, { useState } from 'react';
import {
  Lightbulb,
  CheckCircle2,
  Copy,
  Check,
  Sparkles,
  BrainCircuit,
  Target,
  FileText,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Clock3,
  CircleCheck,
  WandSparkles
} from 'lucide-react';

import { useAudit } from '../context/AuditContext';

export default function Recommendations() {
  const {
    activeAudit,
    resolvedIssues,
    toggleResolvedIssue,
    setActiveTab
  } = useAudit();

  const [severityFilter, setSeverityFilter] = useState('all');
  const [copiedId, setCopiedId] = useState(null);

  const colors = {
    green: '#527c68',
    greenDark: '#365d49',
    greenSoft: '#e8f0e8',
    ivory: '#f5f1e6',
    card: '#fffdf7',
    text: '#26352d',
    muted: '#777d73',
    border: '#e1dfd3',
    blue: '#547d91',
    blueSoft: '#edf3f5',
    red: '#b65e55',
    redSoft: '#f8eeeb',
    amber: '#aa8144',
    amberSoft: '#f7f0e3'
  };

  const panelStyle = {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: '16px',
    padding: '24px',
    marginBottom: '20px',
    boxShadow: '0 3px 12px rgba(38,53,45,0.035)'
  };

  const headingStyle = {
    color: colors.text,
    fontWeight: 800,
    letterSpacing: '-0.5px'
  };

  const smallLabelStyle = {
    fontSize: '0.73rem',
    fontWeight: 750,
    color: colors.muted,
    letterSpacing: '0.7px',
    textTransform: 'uppercase'
  };

  const buttonStyle = {
    border: `1px solid ${colors.border}`,
    borderRadius: '9px',
    padding: '9px 13px',
    background: colors.card,
    color: colors.text,
    fontSize: '0.8rem',
    fontWeight: 650,
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '7px'
  };

  if (!activeAudit) {
    return (
      <div style={{
        ...panelStyle,
        textAlign: 'center',
        padding: '65px 24px'
      }}>
        <div style={{
          width: '68px',
          height: '68px',
          borderRadius: '20px',
          background: colors.greenSoft,
          display: 'grid',
          placeItems: 'center',
          margin: '0 auto 18px'
        }}>
          <Lightbulb size={32} color={colors.green} />
        </div>

        <h2 style={{ ...headingStyle, fontSize: '1.35rem' }}>
          No Recommendations Available
        </h2>

        <p style={{
          color: colors.muted,
          fontSize: '0.9rem',
          maxWidth: '440px',
          margin: '10px auto 22px',
          lineHeight: 1.7
        }}>
          Run a website audit to discover SEO issues and generate
          actionable AI-powered recommendations.
        </p>

        <button
          onClick={() => setActiveTab('analyzer')}
          style={{
            background: colors.greenDark,
            color: '#ffffff',
            border: 'none',
            padding: '12px 19px',
            borderRadius: '9px',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          Analyze a Website <ArrowRight size={16} />
        </button>
      </div>
    );
  }

  const aiInsights = activeAudit.aiInsights || {};
  const aiAvailable = aiInsights.success === true;
  const recommendations = activeAudit.recommendations || [];

  const currentAuditResolved = (rec) =>
    resolvedIssues.has(`${activeAudit.id}-${rec.id}`);

  const handleToggleResolved = (recId) => {
    toggleResolvedIssue(`${activeAudit.id}-${recId}`);
  };

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch (error) {
      console.error('Unable to copy text:', error);
      window.prompt('Copy this text:', text);
    }
  };

  const filtered = recommendations.filter((rec) => {
    if (severityFilter === 'all') return true;
    return (rec.severity || '').toLowerCase() === severityFilter;
  });

  const highCount = recommendations.filter(
    rec => (rec.severity || '').toLowerCase() === 'high'
  ).length;

  const mediumCount = recommendations.filter(
    rec => (rec.severity || '').toLowerCase() === 'medium'
  ).length;

  const lowCount = recommendations.filter(
    rec => (rec.severity || '').toLowerCase() === 'low'
  ).length;

  const resolvedCount = recommendations.filter(
    currentAuditResolved
  ).length;

  const completion = recommendations.length
    ? Math.round((resolvedCount / recommendations.length) * 100)
    : 0;

  const getPriority = (severity) => {
    const value = (severity || '').toLowerCase();

    if (value === 'high') {
      return {
        label: 'High Priority',
        color: colors.red,
        background: colors.redSoft,
        border: '#ead1cb'
      };
    }

    if (value === 'medium') {
      return {
        label: 'Medium Priority',
        color: colors.amber,
        background: colors.amberSoft,
        border: '#e9dcc0'
      };
    }

    if (value === 'low') {
      return {
        label: 'Low Priority',
        color: colors.green,
        background: colors.greenSoft,
        border: '#d3e2d3'
      };
    }

    return {
      label: 'General',
      color: colors.muted,
      background: '#f0efe9',
      border: colors.border
    };
  };

  const renderCopyButton = (id, text, label = 'Copy') => (
    <button
      onClick={() => handleCopy(id, text)}
      style={{
        ...buttonStyle,
        padding: '7px 11px',
        color: copiedId === id ? colors.greenDark : colors.muted,
        background: copiedId === id ? colors.greenSoft : colors.card
      }}
    >
      {copiedId === id ? <Check size={14} /> : <Copy size={14} />}
      {copiedId === id ? 'Copied' : label}
    </button>
  );

  const filterOptions = [
    { id: 'all', label: 'All', count: recommendations.length },
    { id: 'high', label: 'High', count: highCount },
    { id: 'medium', label: 'Medium', count: mediumCount },
    { id: 'low', label: 'Low', count: lowCount }
  ];

  return (
    <div style={{ color: colors.text, paddingBottom: '24px' }}>

      {/* PAGE HEADER */}
      <div style={{ marginBottom: '23px' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '9px'
        }}>
          <Sparkles size={17} color={colors.green} />
          <span style={{
            ...smallLabelStyle,
            color: colors.green
          }}>
            AI SEO INTELLIGENCE
          </span>
        </div>

        <h1 style={{
          ...headingStyle,
          fontSize: '1.8rem',
          margin: '0 0 8px'
        }}>
          SEO Recommendations
        </h1>

        <p style={{
          color: colors.muted,
          fontSize: '0.9rem',
          margin: 0,
          lineHeight: 1.6
        }}>
          Turn audit findings into actionable improvements for your website.
        </p>
      </div>

      {/* AI OVERVIEW */}
      <section style={panelStyle}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '18px',
          flexWrap: 'wrap',
          marginBottom: '22px'
        }}>
          <div style={{ flex: '1 1 300px' }}>
            <div style={{
              display: 'flex',
              gap: '8px',
              flexWrap: 'wrap',
              marginBottom: '12px'
            }}>
              <span style={{
                background: colors.greenSoft,
                color: colors.greenDark,
                padding: '6px 10px',
                borderRadius: '20px',
                fontSize: '0.72rem',
                fontWeight: 750,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px'
              }}>
                <Sparkles size={12} /> Gemini AI + SEO Audit
              </span>

              <span style={{
                background: '#f0efe9',
                color: colors.muted,
                padding: '6px 10px',
                borderRadius: '20px',
                fontSize: '0.72rem',
                fontWeight: 650
              }}>
                {activeAudit.domain}
              </span>
            </div>

            <h2 style={{
              ...headingStyle,
              fontSize: '1.25rem',
              margin: '0 0 8px'
            }}>
              Your Website Improvement Plan
            </h2>

            <p style={{
              color: colors.muted,
              fontSize: '0.85rem',
              margin: 0,
              lineHeight: 1.65
            }}>
              Review detected issues, understand their impact, and
              follow practical recommendations to improve your SEO.
            </p>
          </div>

          <div style={{
            background: colors.greenSoft,
            border: '1px solid #d5e3d4',
            borderRadius: '13px',
            padding: '14px 20px',
            minWidth: '135px',
            textAlign: 'center'
          }}>
            <div style={smallLabelStyle}>Resolved</div>
            <div style={{
              fontSize: '1.55rem',
              fontWeight: 850,
              color: colors.greenDark,
              margin: '5px 0'
            }}>
              {resolvedCount}/{recommendations.length}
            </div>
            <div style={{
              fontSize: '0.72rem',
              color: colors.greenDark,
              fontWeight: 650
            }}>
              {completion}% completed
            </div>
          </div>
        </div>

        {/* COMPLETION BAR */}
        <div style={{ marginBottom: '22px' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '8px',
            fontSize: '0.76rem'
          }}>
            <span style={{ color: colors.muted, fontWeight: 650 }}>
              Recommendation progress
            </span>
            <strong style={{ color: colors.greenDark }}>
              {completion}%
            </strong>
          </div>

          <div style={{
            height: '8px',
            background: '#e9e8df',
            borderRadius: '20px',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '100%',
              width: `${completion}%`,
              background: colors.green,
              borderRadius: '20px',
              transition: 'width 0.3s ease'
            }} />
          </div>
        </div>

        {/* AI STATUS */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '14px 16px',
          borderRadius: '11px',
          background: aiAvailable ? '#edf3eb' : '#f7f0e3',
          border: `1px solid ${aiAvailable ? '#d6e3d3' : '#e9dcc0'}`,
          marginBottom: aiAvailable ? '20px' : 0
        }}>
          {aiAvailable ? (
            <BrainCircuit size={23} color={colors.greenDark} />
          ) : (
            <AlertCircle size={23} color={colors.amber} />
          )}

          <div style={{ flex: 1 }}>
            <div style={{
              fontSize: '0.86rem',
              fontWeight: 750,
              color: aiAvailable ? colors.greenDark : colors.amber
            }}>
              {aiAvailable
                ? 'Gemini AI analysis completed'
                : 'Rule-based recommendations displayed'}
            </div>

            <div style={{
              color: colors.muted,
              fontSize: '0.76rem',
              marginTop: '3px'
            }}>
              {aiAvailable
                ? `Powered by ${aiInsights.model || 'Gemini AI'}`
                : 'AI insights were unavailable for this audit.'}
            </div>
          </div>

          <span style={{
            fontSize: '0.7rem',
            fontWeight: 750,
            color: aiAvailable ? colors.greenDark : colors.amber
          }}>
            {aiAvailable ? 'ACTIVE' : 'FALLBACK'}
          </span>
        </div>

        {/* WEBSITE CONTEXT */}
        {aiAvailable && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '13px',
            marginBottom: '20px'
          }}>
            <div style={{
              padding: '16px',
              border: `1px solid ${colors.border}`,
              borderRadius: '11px',
              background: '#fffefa'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '10px',
                color: colors.muted,
                fontSize: '0.77rem',
                fontWeight: 700
              }}>
                <Target size={16} color={colors.green} />
                WEBSITE TOPIC
              </div>

              <div style={{
                fontSize: '0.9rem',
                fontWeight: 700,
                lineHeight: 1.5
              }}>
                {aiInsights.websiteTopic || 'Not available'}
              </div>
            </div>

            <div style={{
              padding: '16px',
              border: `1px solid ${colors.border}`,
              borderRadius: '11px',
              background: '#fffefa'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '10px',
                color: colors.muted,
                fontSize: '0.77rem',
                fontWeight: 700
              }}>
                <FileText size={16} color={colors.green} />
                SEARCH INTENT
              </div>

              <div style={{
                fontSize: '0.9rem',
                fontWeight: 700,
                lineHeight: 1.5
              }}>
                {aiInsights.searchIntent || 'Not available'}
              </div>
            </div>
          </div>
        )}

        {/* OPTIMIZED METADATA */}
        {aiAvailable && (
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '13px'
            }}>
              <WandSparkles size={18} color={colors.green} />
              <h3 style={{
                ...headingStyle,
                fontSize: '1rem',
                margin: 0
              }}>
                AI-Generated Metadata
              </h3>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '13px'
            }}>
              <div style={{
                padding: '16px',
                background: '#fffefa',
                border: `1px solid ${colors.border}`,
                borderRadius: '11px'
              }}>
                <div style={{
                  ...smallLabelStyle,
                  marginBottom: '10px'
                }}>
                  Optimized Page Title
                </div>

                <p style={{
                  fontSize: '0.88rem',
                  lineHeight: 1.6,
                  fontWeight: 650,
                  margin: '0 0 13px',
                  overflowWrap: 'anywhere'
                }}>
                  {aiInsights.optimizedTitle || 'No suggestion available'}
                </p>

                {aiInsights.optimizedTitle &&
                  renderCopyButton('title', aiInsights.optimizedTitle, 'Copy Title')}
              </div>

              <div style={{
                padding: '16px',
                background: '#fffefa',
                border: `1px solid ${colors.border}`,
                borderRadius: '11px'
              }}>
                <div style={{
                  ...smallLabelStyle,
                  marginBottom: '10px'
                }}>
                  Optimized Meta Description
                </div>

                <p style={{
                  fontSize: '0.86rem',
                  lineHeight: 1.7,
                  margin: '0 0 13px',
                  overflowWrap: 'anywhere'
                }}>
                  {aiInsights.optimizedDescription || 'No suggestion available'}
                </p>

                {aiInsights.optimizedDescription &&
                  renderCopyButton(
                    'description',
                    aiInsights.optimizedDescription,
                    'Copy Description'
                  )}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* PRIORITY OVERVIEW */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))',
        gap: '13px',
        marginBottom: '22px'
      }}>
        {[
          { label: 'High Priority', count: highCount, color: colors.red, bg: colors.redSoft },
          { label: 'Medium Priority', count: mediumCount, color: colors.amber, bg: colors.amberSoft },
          { label: 'Low Priority', count: lowCount, color: colors.green, bg: colors.greenSoft },
          { label: 'Resolved', count: resolvedCount, color: colors.greenDark, bg: '#edf2e9' }
        ].map(item => (
          <div key={item.label} style={{
            background: colors.card,
            border: `1px solid ${colors.border}`,
            borderRadius: '13px',
            padding: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '11px',
              background: item.bg,
              display: 'grid',
              placeItems: 'center',
              color: item.color,
              fontWeight: 800,
              fontSize: '0.9rem'
            }}>
              {item.count}
            </div>

            <div>
              <div style={{
                fontWeight: 800,
                fontSize: '1.15rem',
                color: colors.text
              }}>
                {item.count}
              </div>
              <div style={{
                color: colors.muted,
                fontSize: '0.72rem',
                fontWeight: 650
              }}>
                {item.label}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* RECOMMENDATION LIST */}
      <section>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '15px'
        }}>
          <div>
            <h2 style={{
              ...headingStyle,
              fontSize: '1.2rem',
              margin: '0 0 5px'
            }}>
              Recommended Actions
            </h2>
            <p style={{
              color: colors.muted,
              fontSize: '0.81rem',
              margin: 0
            }}>
              Prioritized improvements based on your website audit.
            </p>
          </div>

          <span style={{
            color: colors.greenDark,
            fontSize: '0.77rem',
            fontWeight: 700
          }}>
            {filtered.length} of {recommendations.length} shown
          </span>
        </div>

        {/* FILTERS */}
        <div style={{
          display: 'flex',
          gap: '8px',
          flexWrap: 'wrap',
          marginBottom: '17px'
        }}>
          {filterOptions.map(option => {
            const selected = severityFilter === option.id;

            return (
              <button
                key={option.id}
                onClick={() => setSeverityFilter(option.id)}
                style={{
                  border: `1px solid ${selected ? colors.greenDark : colors.border}`,
                  background: selected ? colors.greenDark : colors.card,
                  color: selected ? '#ffffff' : colors.muted,
                  borderRadius: '9px',
                  padding: '9px 14px',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {option.label}
                <span style={{
                  marginLeft: '7px',
                  opacity: selected ? 0.85 : 0.7
                }}>
                  {option.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* CARDS */}
        {filtered.length > 0 ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '14px'
          }}>
            {filtered.map((rec, index) => {
              const isResolved = currentAuditResolved(rec);
              const priority = getPriority(rec.severity);

              return (
                <article
                  key={rec.id}
                  style={{
                    background: colors.card,
                    border: `1px solid ${isResolved ? '#cdddcf' : colors.border}`,
                    borderLeft: `4px solid ${isResolved ? colors.green : priority.color}`,
                    borderRadius: '13px',
                    padding: '20px',
                    opacity: isResolved ? 0.82 : 1,
                    boxShadow: '0 3px 12px rgba(38,53,45,0.035)',
                    transition: 'all 0.2s'
                  }}
                >
                  {/* CARD HEADER */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '15px',
                    flexWrap: 'wrap',
                    marginBottom: '15px'
                  }}>
                    <div style={{ flex: '1 1 250px' }}>
                      <div style={{
                        display: 'flex',
                        gap: '7px',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        marginBottom: '10px'
                      }}>
                        <span style={{
                          background: priority.background,
                          color: priority.color,
                          border: `1px solid ${priority.border}`,
                          borderRadius: '6px',
                          padding: '5px 9px',
                          fontSize: '0.69rem',
                          fontWeight: 800
                        }}>
                          {priority.label}
                        </span>

                        {rec.category && (
                          <span style={{
                            background: '#f0efe9',
                            color: colors.muted,
                            borderRadius: '6px',
                            padding: '5px 9px',
                            fontSize: '0.69rem',
                            fontWeight: 700
                          }}>
                            {rec.category}
                          </span>
                        )}

                        {rec.source === 'gemini-ai' && (
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            background: colors.blueSoft,
                            color: colors.blue,
                            borderRadius: '6px',
                            padding: '5px 9px',
                            fontSize: '0.69rem',
                            fontWeight: 750
                          }}>
                            <Sparkles size={11} /> AI Generated
                          </span>
                        )}

                        {isResolved && (
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            background: colors.greenSoft,
                            color: colors.greenDark,
                            borderRadius: '6px',
                            padding: '5px 9px',
                            fontSize: '0.69rem',
                            fontWeight: 750
                          }}>
                            <CheckCircle2 size={12} /> Resolved
                          </span>
                        )}
                      </div>

                      <h3 style={{
                        ...headingStyle,
                        fontSize: '1.04rem',
                        lineHeight: 1.45,
                        margin: 0
                      }}>
                        {rec.title}
                      </h3>
                    </div>

                    <button
                      onClick={() => handleToggleResolved(rec.id)}
                      style={{
                        border: `1px solid ${isResolved ? '#cdddcf' : colors.border}`,
                        background: isResolved ? colors.greenSoft : '#fffefa',
                        color: isResolved ? colors.greenDark : colors.muted,
                        borderRadius: '8px',
                        padding: '9px 12px',
                        fontSize: '0.75rem',
                        fontWeight: 750,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {isResolved ? (
                        <>
                          <Check size={14} /> Done
                        </>
                      ) : (
                        <>
                          <CircleCheck size={14} /> Mark Resolved
                        </>
                      )}
                    </button>
                  </div>

                  {/* IMPACT */}
                  {rec.impact && (
                    <div style={{
                      background: colors.blueSoft,
                      border: '1px solid #d8e5e9',
                      borderRadius: '9px',
                      padding: '11px 13px',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '9px',
                      marginBottom: '13px',
                      fontSize: '0.81rem',
                      lineHeight: 1.6,
                      color: '#45697c'
                    }}>
                      <Target size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                      <div>
                        <strong>Potential SEO Impact:</strong> {rec.impact}
                      </div>
                    </div>
                  )}

                  {/* PROBLEM */}
                  {rec.problem && (
                    <div style={{
                      background: '#faf3ef',
                      border: '1px solid #edddd5',
                      borderRadius: '9px',
                      padding: '13px 14px',
                      marginBottom: '11px',
                      fontSize: '0.82rem',
                      lineHeight: 1.7
                    }}>
                      <div style={{
                        color: colors.red,
                        fontWeight: 800,
                        fontSize: '0.76rem',
                        marginBottom: '5px'
                      }}>
                        PROBLEM DETECTED
                      </div>
                      <div style={{ color: colors.text }}>
                        {rec.problem}
                      </div>
                    </div>
                  )}

                  {/* SOLUTION */}
                  {rec.solution && (
                    <div style={{
                      background: '#edf3eb',
                      border: '1px solid #d8e5d5',
                      borderRadius: '9px',
                      padding: '13px 14px',
                      marginBottom: rec.codeSnippet ? '12px' : 0,
                      fontSize: '0.82rem',
                      lineHeight: 1.7
                    }}>
                      <div style={{
                        color: colors.greenDark,
                        fontWeight: 800,
                        fontSize: '0.76rem',
                        marginBottom: '5px'
                      }}>
                        RECOMMENDED ACTION
                      </div>
                      <div style={{ color: colors.text }}>
                        {rec.solution}
                      </div>
                    </div>
                  )}

                  {/* CODE SNIPPET */}
                  {rec.codeSnippet && (
                    <div style={{
                      background: '#f1f0e9',
                      border: `1px solid ${colors.border}`,
                      borderRadius: '9px',
                      padding: '14px',
                      position: 'relative'
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px',
                        marginBottom: '10px'
                      }}>
                        <span style={smallLabelStyle}>
                          Suggested Code
                        </span>

                        {renderCopyButton(rec.id, rec.codeSnippet)}
                      </div>

                      <pre style={{
                        margin: 0,
                        whiteSpace: 'pre-wrap',
                        overflowWrap: 'anywhere',
                        fontFamily: 'Consolas, monospace',
                        fontSize: '0.78rem',
                        lineHeight: 1.7,
                        color: colors.text
                      }}>
                        {rec.codeSnippet}
                      </pre>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <div style={{
            ...panelStyle,
            textAlign: 'center',
            padding: '42px 20px'
          }}>
            <CheckCircle2
              size={38}
              color={colors.green}
              style={{ margin: '0 auto 12px' }}
            />

            <h3 style={{
              ...headingStyle,
              fontSize: '1.05rem',
              margin: '0 0 7px'
            }}>
              No Recommendations in This Category
            </h3>

            <p style={{
              color: colors.muted,
              fontSize: '0.83rem',
              margin: 0
            }}>
              Try selecting another priority filter to see more recommendations.
            </p>
          </div>
        )}
      </section>

      {/* FOOTER NOTE */}
      <div style={{
        marginTop: '22px',
        padding: '14px 16px',
        background: '#edf2e9',
        border: '1px solid #d9e3d5',
        borderRadius: '11px',
        display: 'flex',
        gap: '10px',
        alignItems: 'flex-start'
      }}>
        <ShieldCheck
          size={18}
          color={colors.greenDark}
          style={{ flexShrink: 0, marginTop: '2px' }}
        />

        <p style={{
          color: colors.greenDark,
          fontSize: '0.77rem',
          lineHeight: 1.65,
          margin: 0
        }}>
          <strong>RankPulse Insight:</strong> Recommendations are generated
          from the automated SEO audit and, when available, Gemini AI analysis.
          Marking an item resolved tracks your progress; it does not
          automatically modify your website or verify that the SEO issue
          has been fixed.
        </p>
      </div>

    </div>
  );
}
