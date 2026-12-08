
import React, { useState } from 'react';
import {
  Search,
  Globe,
  AlertCircle,
  ShieldCheck,
  FileText,
  Image as ImageIcon,
  Link2,
  Code2,
  Sparkles,
  BrainCircuit,
  Server,
  Database,
  ArrowUpRight,
  CheckCircle2,
  Zap,
  Activity
} from 'lucide-react';

import { useAudit } from '../context/AuditContext';
import LoadingScanner from '../components/common/LoadingScanner';

export default function WebsiteAnalyzer() {
  const {
    currentUrl,
    runAnalysis,
    isAnalyzing,
    analysisProgress,
    errorMessage,
    setErrorMessage
  } = useAudit();

  const [inputUrl, setInputUrl] = useState(currentUrl || '');
  const [localError, setLocalError] = useState('');

  const colors = {
    forest: '#20372d',
    forestLight: '#2c493b',
    sage: '#527e69',
    sageLight: '#e6eee7',
    ivory: '#f7f5eb',
    cream: '#efede2',
    card: '#fffdf7',
    text: '#26372e',
    muted: '#788078',
    border: '#deded1'
  };

  const handleAnalyze = (e) => {
    e?.preventDefault();

    setLocalError('');
    setErrorMessage('');

    if (!inputUrl || !inputUrl.trim()) {
      setLocalError('Please enter a website URL to begin analysis.');
      return;
    }

    const trimmed = inputUrl.trim();

    const normalizedUrl = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;

    try {
      const parsedUrl = new URL(normalizedUrl);

      if (
        !['http:', 'https:'].includes(parsedUrl.protocol) ||
        !parsedUrl.hostname.includes('.') ||
        parsedUrl.hostname.includes(' ')
      ) {
        throw new Error('Invalid URL');
      }

      runAnalysis(normalizedUrl, 'report');
    } catch {
      setLocalError(
        'Invalid URL format. Please enter a valid website address, such as https://example.com.'
      );
    }
  };

  const handleSelectPreset = (url) => {
    setInputUrl(url);
    setLocalError('');
    setErrorMessage('');
    runAnalysis(url, 'report');
  };

  if (isAnalyzing) {
    return (
      <LoadingScanner
        targetUrl={inputUrl}
        progress={analysisProgress}
      />
    );
  }

  const auditScopeItems = [
    {
      icon: FileText,
      number: '01',
      title: 'Title & Meta Description',
      desc: 'Examines page title and meta description presence, content, and length to identify on-page SEO improvements.'
    },
    {
      icon: Code2,
      number: '02',
      title: 'Heading Structure',
      desc: 'Checks the presence of H1 headings and evaluates the main heading structure of the webpage.'
    },
    {
      icon: ImageIcon,
      number: '03',
      title: 'Image Alt Attributes',
      desc: 'Identifies images with missing alternative text to highlight accessibility and image SEO improvements.'
    },
    {
      icon: Link2,
      number: '04',
      title: 'Internal & External Links',
      desc: 'Identifies and counts internal and external hyperlinks found on the analyzed webpage.'
    },
    {
      icon: ShieldCheck,
      number: '05',
      title: 'Automated SEO Audit',
      desc: 'Evaluates five key on-page SEO checks and calculates a custom SEO health score with issue summaries.'
    },
    {
      icon: BrainCircuit,
      number: '06',
      title: 'Gemini AI Recommendations',
      desc: 'Uses extracted webpage content and SEO audit results to generate website insights, optimized metadata, and prioritized recommendations.'
    },
    {
      icon: Server,
      number: '07',
      title: 'FastAPI Integration',
      desc: 'Connects the React frontend to a Python FastAPI backend for website analysis and AI recommendation generation.'
    },
    {
      icon: Database,
      number: '08',
      title: 'Website Content Extraction',
      desc: 'Extracts readable webpage text and supplies it to Gemini AI as context for more relevant SEO suggestions.'
    }
  ];

  const presets = [
    'https://example.com',
    'https://httpbin.org/html'
  ];

  return (
    <div style={{
      color: colors.text,
      paddingBottom: '30px',
      fontFamily: 'inherit'
    }}>

      
      {/* ANALYZER HERO */}

      <section style={{
        background: `linear-gradient(125deg, ${colors.forest} 0%, #2b4839 65%, #385b46 100%)`,
        borderRadius: '20px',
        padding: 'clamp(24px, 4vw, 39px)',
        marginBottom: '25px',
        color: colors.ivory,
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 12px 30px rgba(32,55,45,0.12)'
      }}>

        <div style={{
          position: 'absolute',
          width: '310px',
          height: '310px',
          borderRadius: '50%',
          border: '1px solid rgba(235,237,218,0.09)',
          right: '-90px',
          top: '-155px',
          pointerEvents: 'none'
        }} />

        <div style={{
          position: 'absolute',
          width: '220px',
          height: '220px',
          borderRadius: '50%',
          border: '1px solid rgba(235,237,218,0.07)',
          right: '60px',
          bottom: '-150px',
          pointerEvents: 'none'
        }} />

        <div style={{
          position: 'relative',
          zIndex: 1
        }}>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '9px',
            flexWrap: 'wrap',
            marginBottom: '22px'
          }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              background: 'rgba(255,255,255,0.10)',
              border: '1px solid rgba(255,255,255,0.16)',
              color: '#dce9dc',
              borderRadius: '30px',
              padding: '7px 13px',
              fontSize: '0.76rem',
              fontWeight: 600
            }}>
              <Sparkles size={14} />
              AI-Powered Analysis
            </span>

            <span style={{
              background: 'rgba(111,164,129,0.17)',
              border: '1px solid rgba(151,195,157,0.24)',
              color: '#c5dfc6',
              borderRadius: '30px',
              padding: '7px 13px',
              fontSize: '0.76rem',
              fontWeight: 600
            }}>
              Python + FastAPI + Gemini AI
            </span>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '25px',
            flexWrap: 'wrap'
          }}>
            <div style={{
              maxWidth: '680px',
              flex: '1 1 400px'
            }}>
              <h2 style={{
                fontFamily: 'Georgia, serif',
                fontSize: 'clamp(1.8rem, 3.2vw, 2.65rem)',
                fontWeight: 400,
                lineHeight: 1.2,
                letterSpacing: '-0.8px',
                marginBottom: '14px',
                color: '#f5f2e7'
              }}>
                Find what's holding your website back.
              </h2>

              <p style={{
                color: '#c5d0c4',
                fontSize: '0.94rem',
                lineHeight: 1.85,
                maxWidth: '620px',
                marginBottom: '28px'
              }}>
                Analyze publicly accessible websites using Python-based
                SEO checks and Gemini AI. Discover on-page issues,
                understand website content, and receive actionable
                optimization recommendations.
              </p>
            </div>

            <div style={{
              width: '125px',
              height: '125px',
              borderRadius: '22px',
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.12)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              marginTop: '5px'
            }}>
              <Search size={35} color="#c5dfc6" strokeWidth={1.5} />
              <span style={{
                color: '#dce9dc',
                fontSize: '0.73rem',
                fontWeight: 700,
                marginTop: '10px'
              }}>
                SEO SCANNER
              </span>
            </div>
          </div>

          {/* URL INPUT */}

          <form onSubmit={handleAnalyze}>
            <label htmlFor="website-url" style={{
              display: 'block',
              color: '#e3e9df',
              fontSize: '0.82rem',
              fontWeight: 600,
              marginBottom: '10px'
            }}>
              Enter website address
            </label>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '9px',
              background: colors.ivory,
              padding: '7px',
              borderRadius: '13px',
              maxWidth: '790px',
              border: '1px solid #e8e5d9',
              boxShadow: '0 6px 20px rgba(0,0,0,0.13)'
            }}>
              <Globe size={20} style={{
                color: colors.sage,
                marginLeft: '11px',
                flexShrink: 0
              }} />

              <input
                id="website-url"
                type="text"
                value={inputUrl}
                placeholder="https://yourwebsite.com"
                aria-label="Website URL"
                onChange={(e) => {
                  setInputUrl(e.target.value);
                  if (localError) setLocalError('');
                }}
                style={{
                  flex: 1,
                  minWidth: 0,
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  padding: '13px 5px',
                  fontSize: '0.94rem',
                  color: colors.text,
                  fontFamily: 'inherit'
                }}
              />

              <button
                type="submit"
                disabled={!inputUrl.trim()}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '9px',
                  background: colors.sage,
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '9px',
                  padding: '14px 21px',
                  fontSize: '0.87rem',
                  fontWeight: 700,
                  cursor: inputUrl.trim() ? 'pointer' : 'not-allowed',
                  opacity: inputUrl.trim() ? 1 : 0.6,
                  whiteSpace: 'nowrap',
                  transition: 'background 0.2s ease'
                }}
              >
                <Search size={17} />
                Analyze Website
              </button>
            </div>

            {(localError || errorMessage) && (
              <div
                role="alert"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '9px',
                  marginTop: '13px',
                  padding: '12px 15px',
                  background: '#fff0e9',
                  color: '#a44837',
                  borderRadius: '9px',
                  fontSize: '0.85rem'
                }}
              >
                <AlertCircle size={17} />
                {localError || errorMessage}
              </div>
            )}

            {/* SAMPLE WEBSITES */}

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              flexWrap: 'wrap',
              marginTop: '19px'
            }}>
              <span style={{
                fontSize: '0.8rem',
                color: '#c0c9bd'
              }}>
                Try a sample:
              </span>

              {presets.map((url) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => handleSelectPreset(url)}
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.20)',
                    color: '#e7eadf',
                    borderRadius: '30px',
                    padding: '7px 13px',
                    fontSize: '0.78rem',
                    cursor: 'pointer'
                  }}
                >
                  {url.replace('https://', '')}
                </button>
              ))}
            </div>
          </form>

          {/* TRUST STRIP */}

          <div style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '20px',
            borderTop: '1px solid rgba(255,255,255,0.13)',
            marginTop: '27px',
            paddingTop: '19px'
          }}>
            {[
              'Python SEO Engine',
              'FastAPI Backend',
              'Gemini AI Insights'
            ].map((item) => (
              <div key={item} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                color: '#d0dbcf',
                fontSize: '0.77rem',
                fontWeight: 500
              }}>
                <CheckCircle2 size={14} color="#a9d0ad" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ANALYSIS CAPABILITIES */}

      <section style={{
        background: colors.card,
        border: `1px solid ${colors.border}`,
        borderRadius: '18px',
        padding: 'clamp(20px, 3vw, 29px)',
        boxShadow: '0 3px 12px rgba(38,55,46,0.035)'
      }}>

        <div style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '15px',
          marginBottom: '25px'
        }}>
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '8px'
            }}>
              <div style={{
                width: '38px',
                height: '38px',
                borderRadius: '11px',
                background: colors.sageLight,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <ShieldCheck size={20} color={colors.sage} />
              </div>

              <h3 style={{
                fontFamily: 'Georgia, serif',
                fontSize: '1.45rem',
                fontWeight: 400,
                color: colors.forest
              }}>
                What RankPulse analyzes
              </h3>
            </div>

            <p style={{
              fontSize: '0.87rem',
              color: colors.muted,
              lineHeight: 1.7,
              maxWidth: '620px'
            }}>
              Explore the automated SEO checks and AI-powered
              capabilities available in the platform.
            </p>
          </div>

          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            background: colors.sageLight,
            color: colors.forestLight,
            borderRadius: '30px',
            padding: '8px 14px',
            fontSize: '0.78rem',
            fontWeight: 700
          }}>
            <Zap size={14} />
            08 Capabilities
          </span>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 265px), 1fr))',
          gap: '15px'
        }}>
          {auditScopeItems.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '14px',
                  padding: '19px',
                  background: '#f8f7f0',
                  border: `1px solid ${colors.border}`,
                  borderRadius: '13px',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow =
                    '0 8px 18px rgba(38,55,46,0.07)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: '#e5ede4',
                  color: colors.sage,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Icon size={20} strokeWidth={1.8} />
                </div>

                <div style={{ minWidth: 0 }}>
                  <div style={{
                    color: '#9a9c8c',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    letterSpacing: '0.1em',
                    marginBottom: '6px'
                  }}>
                    {item.number}
                  </div>

                  <h4 style={{
                    fontSize: '0.93rem',
                    fontWeight: 700,
                    color: colors.forest,
                    marginBottom: '7px',
                    lineHeight: 1.4
                  }}>
                    {item.title}
                  </h4>

                  <p style={{
                    fontSize: '0.81rem',
                    color: colors.muted,
                    lineHeight: 1.7
                  }}>
                    {item.desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* BOTTOM NOTE */}

      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
        padding: '17px 19px',
        marginTop: '20px',
        background: '#edf2e9',
        border: '1px solid #dce6d9',
        borderRadius: '13px'
      }}>
        <BrainCircuit
          size={20}
          color={colors.sage}
          style={{ flexShrink: 0, marginTop: '2px' }}
        />

        <div>
          <p style={{
            color: colors.forest,
            fontSize: '0.84rem',
            fontWeight: 700,
            marginBottom: '4px'
          }}>
            Intelligent analysis powered by Gemini AI
          </p>

          <p style={{
            color: colors.muted,
            fontSize: '0.79rem',
            lineHeight: 1.65
          }}>
            RankPulse combines five automated on-page SEO checks with
            AI-generated website insights and prioritized recommendations.
            The SEO health score is a custom platform score, not a Google ranking.
          </p>
        </div>
      </div>

    </div>
  );
}
