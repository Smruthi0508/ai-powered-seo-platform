
import React from 'react';
import {
  GraduationCap,
  Code2,
  Server,
  Sparkles,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Layers,
  Globe2,
  Workflow,
  BrainCircuit,
  Database,
  Target,
  Rocket,
  Terminal,
  Search,
  FileText,
  Image,
  Link2,
  Gauge,
  Zap,
  Building2,
  Lock,
  Activity,
  Lightbulb
} from 'lucide-react';

export default function About() {
  const colors = {
    green: '#527c68',
    dark: '#365d49',
    deep: '#263b30',
    ivory: '#f5f1e6',
    card: '#fffdf7',
    text: '#26352d',
    muted: '#777d73',
    border: '#e1dfd3',
    soft: '#eaf0e7',
    blue: '#547d91',
    blueSoft: '#edf3f5',
    greenDark: '#365d49'
  };

  const techStack = [
    { name: 'React.js', role: 'Frontend UI Framework', badge: 'v18.3', icon: Layers },
    { name: 'Vite', role: 'Frontend Development & Build Tool', badge: 'v6.1', icon: Zap },
    { name: 'Lucide React', role: 'Icon Library', badge: 'v0.475', icon: Code2 },
    { name: 'CSS', role: 'Custom Responsive User Interface', badge: 'Custom', icon: FileText },
    { name: 'Python', role: 'Backend Programming Language', badge: 'Python', icon: Code2 },
    { name: 'FastAPI', role: 'REST API Backend Framework', badge: 'Active', icon: Server },
    { name: 'BeautifulSoup4', role: 'HTML Parsing & Content Extraction', badge: 'Active', icon: Search },
    { name: 'Requests', role: 'Website HTTP Requests', badge: 'Active', icon: Globe2 },
    { name: 'Google Gemini AI', role: 'AI-Powered SEO Analysis', badge: 'Gemini 3.5 Flash Lite', icon: BrainCircuit }
  ];

  const seoChecks = [
    { title: 'Page Title', desc: 'Checks title availability and evaluates its length.', icon: FileText },
    { title: 'Meta Description', desc: 'Checks description availability and evaluates its length.', icon: FileText },
    { title: 'H1 Heading', desc: 'Evaluates the presence and number of primary headings.', icon: Target },
    { title: 'Image Alt Text', desc: 'Checks image alternative text coverage.', icon: Image },
    { title: 'Link Analysis', desc: 'Identifies internal and external links.', icon: Link2 },
    { title: 'HTTPS Security', desc: 'Checks whether the website uses secure HTTPS.', icon: Lock },
    { title: 'Canonical URL', desc: 'Checks canonical URL presence and validity.', icon: Globe2 },
    { title: 'Mobile Viewport', desc: 'Checks for a mobile viewport meta tag.', icon: Activity },
    { title: 'Robots Directives', desc: 'Checks page metadata and response headers for noindex directives.', icon: ShieldCheck },
    { title: 'XML Sitemap', desc: 'Checks for an accessible and valid XML sitemap.', icon: Search }
  ];

  const workflow = [
    {
      number: '01',
      title: 'Website Input',
      desc: 'The user submits a publicly accessible website URL.',
      icon: Globe2
    },
    {
      number: '02',
      title: 'Python SEO Engine',
      desc: 'Requests and BeautifulSoup extract and evaluate webpage elements.',
      icon: Search
    },
    {
      number: '03',
      title: 'Content Extraction',
      desc: 'Relevant webpage text and audit results are prepared for analysis.',
      icon: Database
    },
    {
      number: '04',
      title: 'Gemini AI Analysis',
      desc: 'Gemini generates website topic, search intent, metadata suggestions and prioritized recommendations.',
      icon: BrainCircuit
    },
    {
      number: '05',
      title: 'Results & Insights',
      desc: 'RankPulse displays the SEO score, audit findings and improvement suggestions.',
      icon: Gauge
    }
  ];

  const milestones = [
    {
      phase: 'PHASE 01',
      title: 'Frontend Development',
      desc: 'Developed the React dashboard, website analyzer, audit reports, recommendation management and project information interface.',
      status: 'Completed'
    },
    {
      phase: 'PHASE 02',
      title: 'Python SEO Engine & FastAPI',
      desc: 'Implemented website fetching, HTML parsing, 10 automated SEO checks and REST API integration between the frontend and backend.',
      status: 'Completed'
    },
    {
      phase: 'PHASE 03',
      title: 'Gemini AI Integration',
      desc: 'Integrated Google Gemini AI for website topic identification, search intent analysis, metadata suggestions and prioritized recommendations.',
      status: 'Completed'
    },
    {
      phase: 'PHASE 04',
      title: 'Advanced SEO Intelligence',
      desc: 'Planned enhancements include expanded technical SEO analysis, keyword research, backlink analysis, ranking data and deeper website crawling.',
      status: 'Future'
    }
  ];

  const panelStyle = {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: '16px',
    padding: '24px',
    marginBottom: '20px',
    boxShadow: '0 3px 12px rgba(38,53,45,0.035)'
  };

  const sectionHeading = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    color: colors.text,
    fontSize: '1.12rem',
    fontWeight: 800,
    margin: 0
  };

  const sectionDescription = {
    fontSize: '0.83rem',
    color: colors.muted,
    lineHeight: 1.65,
    marginTop: '7px',
    marginBottom: '20px'
  };

  return (
    <div style={{ color: colors.text, paddingBottom: '25px' }}>

      {/* PAGE HEADER */}
      <div style={{ marginBottom: '23px' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '9px'
        }}>
          <GraduationCap size={18} color={colors.green} />
          <span style={{
            fontSize: '0.73rem',
            fontWeight: 800,
            letterSpacing: '0.8px',
            color: colors.green
          }}>
            PROJECT INFORMATION
          </span>
        </div>

        <h1 style={{
          fontSize: '1.8rem',
          fontWeight: 850,
          letterSpacing: '-0.7px',
          margin: '0 0 8px',
          color: colors.text
        }}>
          About RankPulse
        </h1>

        <p style={{
          fontSize: '0.9rem',
          color: colors.muted,
          margin: 0,
          lineHeight: 1.6
        }}>
          Discover the technology, architecture and intelligence behind the platform.
        </p>
      </div>

      {/* HERO */}
      <section style={{
        background: `linear-gradient(125deg, ${colors.deep} 0%, ${colors.dark} 100%)`,
        borderRadius: '18px',
        padding: 'clamp(24px, 4vw, 38px)',
        marginBottom: '20px',
        color: '#ffffff',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          width: '260px',
          height: '260px',
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.09)',
          right: '-75px',
          top: '-100px'
        }} />

        <div style={{
          position: 'absolute',
          width: '180px',
          height: '180px',
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.08)',
          right: '15px',
          bottom: '-120px'
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
            marginBottom: '23px'
          }}>
            <span style={{
              background: 'rgba(255,255,255,0.13)',
              border: '1px solid rgba(255,255,255,0.18)',
              padding: '7px 11px',
              borderRadius: '20px',
              fontSize: '0.72rem',
              fontWeight: 750
            }}>
              <Sparkles size={12} style={{ display: 'inline', marginRight: '5px' }} />
              AI-POWERED SEO
            </span>

            <span style={{
              background: 'rgba(255,255,255,0.13)',
              border: '1px solid rgba(255,255,255,0.18)',
              padding: '7px 11px',
              borderRadius: '20px',
              fontSize: '0.72rem',
              fontWeight: 750
            }}>
              COLLEGE PROJECT
            </span>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '17px',
            flexWrap: 'wrap',
            marginBottom: '17px'
          }}>
            <div style={{
              width: '65px',
              height: '65px',
              borderRadius: '16px',
              background: '#ffffff',
              padding: '7px',
              display: 'grid',
              placeItems: 'center',
              flexShrink: 0
            }}>
              <img
                src="/rankpulse-icon.png"
                alt="RankPulse Logo"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain'
                }}
              />
            </div>

            <div>
              <h2 style={{
                fontSize: 'clamp(2rem, 5vw, 2.8rem)',
                fontWeight: 900,
                letterSpacing: '-1.5px',
                lineHeight: 1.1,
                margin: 0
              }}>
                RankPulse
              </h2>
              <p style={{
                color: '#d7e5d9',
                fontWeight: 650,
                fontSize: '0.9rem',
                margin: '6px 0 0'
              }}>
                by Veyor Labs
              </p>
            </div>
          </div>

          <h3 style={{
            fontSize: '1.12rem',
            fontWeight: 750,
            margin: '0 0 12px',
            color: '#e5eee5'
          }}>
            Analyze. Optimize. Rank.
          </h3>

          <p style={{
            color: '#d4e1d5',
            fontSize: '0.9rem',
            lineHeight: 1.8,
            maxWidth: '760px',
            margin: '0 0 22px'
          }}>
            RankPulse is an AI-powered SEO optimization platform that
            combines Python-based website analysis with Google Gemini AI.
            It evaluates five core on-page and five technical SEO factors,
            calculates a custom SEO health score and transforms audit
            findings into practical recommendations.
          </p>

          <div style={{
            display: 'flex',
            gap: '10px',
            flexWrap: 'wrap'
          }}>
            {[
              'React + Vite',
              'Python + FastAPI',
              'Google Gemini AI'
            ].map(item => (
              <span key={item} style={{
                padding: '8px 12px',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.11)',
                border: '1px solid rgba(255,255,255,0.15)',
                fontSize: '0.76rem',
                fontWeight: 650,
                color: '#ffffff'
              }}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT DETAILS */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(155px, 1fr))',
        gap: '13px',
        marginBottom: '20px'
      }}>
        {[
          { label: 'Product Name', value: 'RankPulse', icon: Layers },
          { label: 'Organization', value: 'Veyor Labs', icon: Building2 },
          { label: 'AI Engine', value: 'Gemini 3.5 Flash Lite', icon: BrainCircuit },
          { label: 'Backend', value: 'Python + FastAPI', icon: Server }
        ].map(item => {
          const Icon = item.icon;

          return (
            <div key={item.label} style={{
              background: colors.card,
              border: `1px solid ${colors.border}`,
              borderRadius: '13px',
              padding: '17px'
            }}>
              <div style={{
                width: '35px',
                height: '35px',
                display: 'grid',
                placeItems: 'center',
                background: colors.soft,
                color: colors.greenDark,
                borderRadius: '9px',
                marginBottom: '12px'
              }}>
                <Icon size={18} />
              </div>

              <div style={{
                fontSize: '0.71rem',
                color: colors.muted,
                fontWeight: 700,
                marginBottom: '5px'
              }}>
                {item.label}
              </div>

              <div style={{
                fontSize: '0.91rem',
                fontWeight: 800,
                color: colors.text,
                overflowWrap: 'anywhere'
              }}>
                {item.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* OBJECTIVES */}
      <section style={panelStyle}>
        <h3 style={sectionHeading}>
          <Target size={20} color={colors.green} />
          Project Objectives
        </h3>

        <p style={sectionDescription}>
          The primary goals behind developing RankPulse.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '12px'
        }}>
          {[
            {
              title: 'Automated SEO Analysis',
              desc: 'Evaluate essential on-page and technical SEO factors automatically.',
              icon: Search
            },
            {
              title: 'AI-Powered Insights',
              desc: 'Use Gemini AI to generate contextual website insights.',
              icon: BrainCircuit
            },
            {
              title: 'Actionable Recommendations',
              desc: 'Present practical suggestions to address SEO issues.',
              icon: Lightbulb
            },
            {
              title: 'Accessible Reporting',
              desc: 'Display audit findings through a unified dashboard.',
              icon: Gauge
            }
          ].map(item => {
            const Icon = item.icon;

            return (
              <div key={item.title} style={{
                padding: '16px',
                borderRadius: '11px',
                background: '#faf9f3',
                border: `1px solid ${colors.border}`
              }}>
                <Icon size={21} color={colors.green} style={{ marginBottom: '11px' }} />

                <h4 style={{
                  fontSize: '0.89rem',
                  fontWeight: 800,
                  margin: '0 0 6px',
                  color: colors.text
                }}>
                  {item.title}
                </h4>

                <p style={{
                  color: colors.muted,
                  fontSize: '0.79rem',
                  lineHeight: 1.6,
                  margin: 0
                }}>
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SEO AUDIT SCOPE */}
      <section style={panelStyle}>
        <h3 style={sectionHeading}>
          <ShieldCheck size={20} color={colors.green} />
          Implemented SEO Audit Checks
        </h3>

        <p style={sectionDescription}>
          The Python SEO engine evaluates 10 automated checks covering five
          core on-page SEO factors and five technical SEO factors.
        </p>

        <div style={{
          display: 'flex',
          gap: '8px',
          flexWrap: 'wrap',
          marginBottom: '15px'
        }}>
          <span style={{
            padding: '7px 11px',
            borderRadius: '7px',
            background: colors.soft,
            color: colors.greenDark,
            fontSize: '0.73rem',
            fontWeight: 800
          }}>
            5 ON-PAGE CHECKS
          </span>

          <span style={{
            padding: '7px 11px',
            borderRadius: '7px',
            background: colors.blueSoft,
            color: colors.blue,
            fontSize: '0.73rem',
            fontWeight: 800
          }}>
            5 TECHNICAL CHECKS
          </span>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(205px, 1fr))',
          gap: '11px'
        }}>
          {seoChecks.map((item, index) => {
            const Icon = item.icon;

            return (
              <div key={item.title} style={{
                display: 'flex',
                gap: '12px',
                alignItems: 'center',
                padding: '14px',
                border: `1px solid ${colors.border}`,
                borderRadius: '10px',
                background: '#faf9f3'
              }}>
                <div style={{
                  width: '37px',
                  height: '37px',
                  flexShrink: 0,
                  display: 'grid',
                  placeItems: 'center',
                  borderRadius: '9px',
                  background: index < 5 ? colors.soft : colors.blueSoft,
                  color: index < 5 ? colors.greenDark : colors.blue
                }}>
                  <Icon size={18} />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontWeight: 750,
                    fontSize: '0.84rem',
                    color: colors.text
                  }}>
                    {item.title}
                  </div>

                  <div style={{
                    fontSize: '0.73rem',
                    color: colors.muted,
                    marginTop: '3px',
                    lineHeight: 1.4
                  }}>
                    {item.desc}
                  </div>

                  <div style={{
                    fontSize: '0.62rem',
                    fontWeight: 800,
                    color: index < 5 ? colors.green : colors.blue,
                    marginTop: '6px',
                    letterSpacing: '0.4px'
                  }}>
                    {index < 5 ? 'ON-PAGE SEO' : 'TECHNICAL SEO'}
                  </div>
                </div>

                <CheckCircle2
                  size={16}
                  color={colors.green}
                  style={{ flexShrink: 0 }}
                />
              </div>
            );
          })}
        </div>

        <div style={{
          marginTop: '15px',
          background: '#edf3eb',
          border: '1px solid #d8e5d5',
          borderRadius: '9px',
          padding: '12px 14px',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '9px'
        }}>
          <ShieldCheck size={17} color={colors.greenDark} style={{ flexShrink: 0 }} />

          <p style={{
            color: colors.greenDark,
            fontSize: '0.77rem',
            lineHeight: 1.6,
            margin: 0
          }}>
            These checks form the current audit scope. The SEO health score
            is an internal RankPulse metric and is not an official Google score.
            Some checks may be marked not applicable when the relevant element
            cannot be evaluated.
          </p>
        </div>
      </section>

      {/* TECH STACK */}
      <section style={panelStyle}>
        <h3 style={sectionHeading}>
          <Code2 size={20} color={colors.green} />
          Technology Stack
        </h3>

        <p style={sectionDescription}>
          Tools and frameworks used to build the RankPulse platform.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(245px, 1fr))',
          gap: '11px'
        }}>
          {techStack.map(tech => {
            const Icon = tech.icon;

            return (
              <div key={tech.name} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '13px',
                background: '#faf9f3',
                border: `1px solid ${colors.border}`,
                borderRadius: '10px'
              }}>
                <div style={{
                  width: '39px',
                  height: '39px',
                  flexShrink: 0,
                  borderRadius: '10px',
                  display: 'grid',
                  placeItems: 'center',
                  background: colors.soft,
                  color: colors.greenDark
                }}>
                  <Icon size={19} />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontWeight: 800,
                    fontSize: '0.86rem',
                    color: colors.text
                  }}>
                    {tech.name}
                  </div>

                  <div style={{
                    fontSize: '0.73rem',
                    color: colors.muted,
                    marginTop: '3px'
                  }}>
                    {tech.role}
                  </div>
                </div>

                <span style={{
                  fontSize: '0.65rem',
                  fontWeight: 750,
                  color: colors.greenDark,
                  background: colors.soft,
                  borderRadius: '6px',
                  padding: '5px 7px',
                  textAlign: 'center',
                  maxWidth: '110px'
                }}>
                  {tech.badge}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ARCHITECTURE */}
      <section style={panelStyle}>
        <h3 style={sectionHeading}>
          <Server size={20} color={colors.green} />
          System Architecture
        </h3>

        <p style={sectionDescription}>
          RankPulse uses a frontend-backend architecture with a Python
          analysis engine and Gemini AI integration.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
          gap: '10px',
          alignItems: 'stretch'
        }}>
          {[
            {
              title: 'React Frontend',
              subtitle: 'User Interface',
              detail: 'Dashboard, analyzer and reports',
              icon: Layers
            },
            {
              title: 'FastAPI Backend',
              subtitle: 'REST API',
              detail: 'Receives requests and coordinates analysis',
              icon: Server
            },
            {
              title: 'Python SEO Engine',
              subtitle: 'Analysis Layer',
              detail: 'Requests + BeautifulSoup',
              icon: Cpu
            },
            {
              title: 'Gemini AI',
              subtitle: 'Intelligence Layer',
              detail: 'Website insights and recommendations',
              icon: BrainCircuit
            }
          ].map(item => {
            const Icon = item.icon;

            return (
              <div key={item.title} style={{
                border: `1px solid ${colors.border}`,
                borderRadius: '11px',
                background: '#faf9f3',
                padding: '17px',
                textAlign: 'center'
              }}>
                <div style={{
                  width: '43px',
                  height: '43px',
                  margin: '0 auto 11px',
                  borderRadius: '12px',
                  display: 'grid',
                  placeItems: 'center',
                  background: colors.soft,
                  color: colors.greenDark
                }}>
                  <Icon size={21} />
                </div>

                <div style={{
                  fontSize: '0.86rem',
                  fontWeight: 800,
                  color: colors.text
                }}>
                  {item.title}
                </div>

                <div style={{
                  color: colors.green,
                  fontSize: '0.71rem',
                  fontWeight: 750,
                  marginTop: '4px'
                }}>
                  {item.subtitle}
                </div>

                <div style={{
                  color: colors.muted,
                  fontSize: '0.73rem',
                  marginTop: '8px',
                  lineHeight: 1.5
                }}>
                  {item.detail}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{
          marginTop: '18px',
          background: '#f1f0e9',
          border: `1px solid ${colors.border}`,
          borderRadius: '10px',
          padding: '16px'
        }}>
          <div style={{
            fontSize: '0.72rem',
            fontWeight: 800,
            color: colors.muted,
            marginBottom: '10px',
            letterSpacing: '0.6px'
          }}>
            CURRENT API ENDPOINTS
          </div>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '9px'
          }}>
            {[
              { method: 'POST', path: '/api/analyze', description: 'Website SEO analysis' },
              { method: 'GET', path: '/api/v1/health', description: 'Backend health check' }
            ].map(endpoint => (
              <div key={endpoint.path} style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '9px',
                fontFamily: 'monospace',
                fontSize: '0.79rem'
              }}>
                <span style={{
                  background: endpoint.method === 'POST' ? '#e9efe5' : '#edf3f5',
                  color: endpoint.method === 'POST' ? colors.greenDark : colors.blue,
                  padding: '4px 7px',
                  borderRadius: '5px',
                  fontWeight: 800,
                  fontSize: '0.68rem'
                }}>
                  {endpoint.method}
                </span>

                <strong style={{ color: colors.text }}>
                  {endpoint.path}
                </strong>

                <span style={{
                  color: colors.muted,
                  fontFamily: 'inherit',
                  fontSize: '0.72rem'
                }}>
                  — {endpoint.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI WORKFLOW */}
      <section style={panelStyle}>
        <h3 style={sectionHeading}>
          <Workflow size={20} color={colors.green} />
          AI-Powered Analysis Workflow
        </h3>

        <p style={sectionDescription}>
          How a website moves through the RankPulse analysis pipeline.
        </p>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0'
        }}>
          {workflow.map((step, index) => {
            const Icon = step.icon;
            const last = index === workflow.length - 1;

            return (
              <div key={step.number} style={{
                display: 'flex',
                gap: '14px',
                position: 'relative',
                paddingBottom: last ? 0 : '19px'
              }}>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  flexShrink: 0
                }}>
                  <div style={{
                    width: '43px',
                    height: '43px',
                    borderRadius: '12px',
                    background: colors.soft,
                    color: colors.greenDark,
                    display: 'grid',
                    placeItems: 'center'
                  }}>
                    <Icon size={20} />
                  </div>

                  {!last && (
                    <div style={{
                      width: '2px',
                      flex: 1,
                      minHeight: '20px',
                      background: '#dce5d9',
                      marginTop: '5px'
                    }} />
                  )}
                </div>

                <div style={{ paddingTop: '2px' }}>
                  <div style={{
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    color: colors.green,
                    letterSpacing: '0.7px',
                    marginBottom: '4px'
                  }}>
                    STEP {step.number}
                  </div>

                  <h4 style={{
                    fontSize: '0.91rem',
                    fontWeight: 800,
                    color: colors.text,
                    margin: '0 0 5px'
                  }}>
                    {step.title}
                  </h4>

                  <p style={{
                    color: colors.muted,
                    fontSize: '0.8rem',
                    lineHeight: 1.6,
                    margin: 0
                  }}>
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ROADMAP */}
      <section style={panelStyle}>
        <h3 style={sectionHeading}>
          <Rocket size={20} color={colors.green} />
          Project Development Roadmap
        </h3>

        <p style={sectionDescription}>
          Development journey from the frontend prototype to an AI-powered SEO platform.
        </p>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}>
          {milestones.map(item => {
            const completed = item.status === 'Completed';

            return (
              <div key={item.phase} style={{
                padding: '17px',
                borderRadius: '11px',
                border: `1px solid ${completed ? '#d6e2d4' : colors.border}`,
                borderLeft: `4px solid ${completed ? colors.green : '#b5ad9c'}`,
                background: completed ? '#f4f7f0' : '#faf9f3'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '9px',
                  flexWrap: 'wrap',
                  marginBottom: '8px'
                }}>
                  <span style={{
                    fontSize: '0.67rem',
                    fontWeight: 800,
                    color: colors.muted,
                    letterSpacing: '0.7px'
                  }}>
                    {item.phase}
                  </span>

                  <span style={{
                    background: completed ? colors.soft : '#efede5',
                    color: completed ? colors.greenDark : colors.muted,
                    borderRadius: '20px',
                    padding: '5px 9px',
                    fontSize: '0.67rem',
                    fontWeight: 800
                  }}>
                    {completed ? '✓ Completed' : 'Planned'}
                  </span>
                </div>

                <h4 style={{
                  fontSize: '0.93rem',
                  fontWeight: 800,
                  color: colors.text,
                  margin: '0 0 6px'
                }}>
                  {item.title}
                </h4>

                <p style={{
                  color: colors.muted,
                  fontSize: '0.8rem',
                  lineHeight: 1.65,
                  margin: 0
                }}>
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ACADEMIC TRANSPARENCY */}
      <section style={{
        background: '#edf2e9',
        border: '1px solid #d6e2d4',
        borderRadius: '15px',
        padding: '21px',
        marginBottom: '20px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '11px'
        }}>
          <ShieldCheck size={21} color={colors.greenDark} />

          <h3 style={{
            color: colors.greenDark,
            fontWeight: 850,
            fontSize: '1rem',
            margin: 0
          }}>
            Academic Transparency & Methodology
          </h3>
        </div>

        <p style={{
          color: '#526b58',
          fontSize: '0.82rem',
          lineHeight: 1.8,
          margin: 0
        }}>
          RankPulse combines automated Python-based SEO checks with
          Gemini AI analysis. The current analyzer evaluates 10 automated
          checks covering page titles, meta descriptions, H1 headings,
          image alt text, links, HTTPS security, canonical URLs,
          mobile viewport configuration, robots directives and XML
          sitemap availability. It calculates an internal SEO health
          score based on applicable checks. Gemini AI receives audit
          results and extracted webpage text to generate contextual
          website insights, search intent analysis, optimized metadata
          and prioritized recommendations. The platform does not
          currently provide live Google rankings, backlink metrics
          or search-volume data. Its SEO score is a custom project
          metric, not an official Google ranking score.
        </p>
      </section>

      {/* FOOTER */}
      <div style={{
        textAlign: 'center',
        padding: '20px 10px 5px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '7px'
        }}>
          <img
            src="/rankpulse-icon.png"
            alt=""
            style={{
              width: '24px',
              height: '24px',
              objectFit: 'contain'
            }}
          />

          <span style={{
            fontSize: '0.96rem',
            fontWeight: 850,
            color: colors.text
          }}>
            RankPulse
          </span>
        </div>

        <p style={{
          fontSize: '0.76rem',
          color: colors.muted,
          margin: 0
        }}>
          Analyze. Optimize. Rank. — by Veyor Labs
        </p>
      </div>

    </div>
  );
}
