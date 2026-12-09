
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  'https://rankpulse-api-1soh.onrender.com';

export const USE_MOCK = false;

// Check backend connection
export async function checkBackendStatus() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/health`);

    if (!response.ok) {
      throw new Error(`Backend returned ${response.status}`);
    }

    const data = await response.json();
    return { connected: true, data };
  } catch (error) {
    return {
      connected: false,
      message: 'FastAPI backend is offline',
      error: error.message
    };
  }
}

// Normalize backend statuses
function normalizeStatus(status) {
  if (status === 'pass') return 'passed';
  if (status === 'fail') return 'failed';
  return status || 'not_applicable';
}

// Extract numbers safely
function extractNumber(value, fallback = 0) {
  if (typeof value === 'number') return value;

  const match = String(value || '').match(/\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : fallback;
}

// Extract image statistics
function getImageStats(image) {
  const value = image?.value;

  if (value && typeof value === 'object') {
    return {
      total: Number(value.total || 0),
      withAlt: Number(value.with_alt || 0),
      missingAlt: Number(value.missing_alt || 0)
    };
  }

  const match = String(value || '').match(
    /(\d+)\s*\/\s*(\d+)\s*images/i
  );

  if (match) {
    const withAlt = Number(match[1]);
    const total = Number(match[2]);

    return {
      total,
      withAlt,
      missingAlt: Math.max(0, total - withAlt)
    };
  }

  return { total: 0, withAlt: 0, missingAlt: 0 };
}

// Extract link statistics
function getLinkStats(links) {
  const value = links?.value;
  const message = links?.message || '';

  if (value && typeof value === 'object') {
    return {
      total: Number(value.total || 0),
      internal: Number(value.internal || 0),
      external: Number(value.external || 0)
    };
  }

  const total = extractNumber(value);

  const internalMatch = message.match(/(\d+)\s+internal links/i);
  const externalMatch = message.match(/(\d+)\s+external links/i);

  return {
    total,
    internal: internalMatch ? Number(internalMatch[1]) : 0,
    external: externalMatch ? Number(externalMatch[1]) : 0
  };
}

// Extract H1 count
function getH1Count(h1) {
  const message = h1?.message || '';

  const match = message.match(/(\d+)\s+H1 headings?/i);

  if (match) return Number(match[1]);

  if (/exactly one H1/i.test(message)) return 1;

  if (/no H1|missing/i.test(message)) return 0;

  if (h1?.value && h1.value !== 'Missing') return 1;

  return 0;
}

// Convert Gemini priority
function normalizeSeverity(priority) {
  const value = String(priority || '').toLowerCase();

  if (value === 'high') return 'high';
  if (value === 'medium') return 'medium';
  if (value === 'low') return 'low';

  return 'medium';
}

// Convert Gemini recommendations
function adaptAIRecommendations(aiAnalysis) {
  const recommendations = aiAnalysis?.recommendations || [];

  return recommendations.map((recommendation, index) => ({
    id: `ai-rec-${index + 1}`,
    title: recommendation.issue || 'SEO Improvement',
    severity: normalizeSeverity(recommendation.priority),
    category: 'AI-Powered SEO',
    impact: 'AI-generated recommendation to improve on-page SEO.',
    problem: recommendation.issue || 'Potential SEO improvement identified.',
    solution:
      recommendation.recommendation ||
      'Review this issue and apply the suggested improvement.',
    codeSnippet: ''
  }));
}

// Convert backend response into RankPulse format
function adaptBackendResponse(data) {
  const checks = data.checks || {};

  const title = checks.title || {};
  const meta = checks.meta_description || {};
  const h1 = checks.h1 || {};

  // Correct backend key: images
  const image = checks.images || checks.image_alt || {};

  const links = checks.links || {};

  // New technical SEO checks
  const https = checks.https || {};
  const canonical = checks.canonical || {};
  const viewport = checks.viewport || {};
  const robots = checks.robots || {};
  const sitemap = checks.sitemap || {};

  const imageStats = getImageStats(image);
  const linkStats = getLinkStats(links);
  const h1Count = getH1Count(h1);

  // All 10 SEO checks
  const checkItems = [
    {
      id: 'title',
      category: 'Meta Tags',
      name: 'Page Title',
      status: title.status,
      score: title.points,
      maxScore: title.max_points,
      value: title.value,
      details: title.message
    },
    {
      id: 'meta',
      category: 'Meta Tags',
      name: 'Meta Description',
      status: meta.status,
      score: meta.points,
      maxScore: meta.max_points,
      value: meta.value,
      details: meta.message
    },
    {
      id: 'h1',
      category: 'Content & Structure',
      name: 'H1 Heading',
      status: h1.status,
      score: h1.points,
      maxScore: h1.max_points,
      value: h1.value,
      details: h1.message
    },
    {
      id: 'image-alt',
      category: 'Accessibility & Media',
      name: 'Image Alt Text',
      status: image.status,
      score: image.points,
      maxScore: image.max_points,
      value: image.value,
      details: image.message
    },
    {
      id: 'links',
      category: 'Links & Crawlability',
      name: 'Links',
      status: links.status,
      score: links.points,
      maxScore: links.max_points,
      value: links.value,
      details: links.message
    },
    {
      id: 'https',
      category: 'Technical SEO',
      name: 'HTTPS Security',
      status: https.status,
      score: https.points,
      maxScore: https.max_points,
      value: https.value,
      details: https.message
    },
    {
      id: 'canonical',
      category: 'Technical SEO',
      name: 'Canonical URL',
      status: canonical.status,
      score: canonical.points,
      maxScore: canonical.max_points,
      value: canonical.value,
      details: canonical.message
    },
    {
      id: 'viewport',
      category: 'Technical SEO',
      name: 'Mobile Viewport',
      status: viewport.status,
      score: viewport.points,
      maxScore: viewport.max_points,
      value: viewport.value,
      details: viewport.message
    },
    {
      id: 'robots',
      category: 'Technical SEO',
      name: 'Robots Directives',
      status: robots.status,
      score: robots.points,
      maxScore: robots.max_points,
      value: robots.value,
      details: robots.message
    },
    {
      id: 'sitemap',
      category: 'Technical SEO',
      name: 'XML Sitemap',
      status: sitemap.status,
      score: sitemap.points,
      maxScore: sitemap.max_points,
      value: sitemap.value,
      details: sitemap.message
    }
  ];

  const normalizedChecks = checkItems.map((item) => ({
    ...item,
    status: normalizeStatus(item.status)
  }));

  const passedChecks = normalizedChecks.filter(
    item => item.status === 'passed'
  ).length;

  const failedChecks = normalizedChecks.filter(
    item => item.status === 'failed'
  ).length;

  const warningChecks = normalizedChecks.filter(
    item => item.status === 'warning'
  ).length;

  const notApplicableChecks = normalizedChecks.filter(
    item => item.status === 'not_applicable'
  ).length;

  // Rule-based recommendations
  const ruleBasedRecommendations = (data.recommendations || []).map(
    (recommendation, index) => {
      const isTitleLengthIssue = recommendation
        .toLowerCase()
        .includes('title length');

      return {
        id: `backend-rec-${index + 1}`,
        title: recommendation,
        severity: isTitleLengthIssue ? 'low' : 'medium',
        category: 'SEO Improvement',
        impact: 'Improves on-page SEO quality.',
        problem: recommendation,
        solution: recommendation,
        codeSnippet: '',
        source: 'rule-based'
      };
    }
  );

  // Gemini AI insights
  const aiInsights = data.ai_insights || {};
  const aiAnalysis = aiInsights.ai_analysis || {};

  const aiRecommendations = adaptAIRecommendations(aiAnalysis).map(
    recommendation => ({
      ...recommendation,
      source: 'gemini-ai'
    })
  );

  const recommendations =
    aiInsights.success && aiRecommendations.length > 0
      ? aiRecommendations
      : ruleBasedRecommendations;

  const score = Number(data.seo_score || 0);

  return {
    id: `live-${Date.now()}`,
    url: data.url,
    domain: new URL(data.url).hostname,
    overallScore: score,

    grade:
      score >= 90 ? 'A' :
      score >= 80 ? 'B' :
      score >= 70 ? 'C' :
      score >= 60 ? 'D' : 'F',

    status: 'Completed',
    auditedAt: new Date().toLocaleString(),

    totalIssues: failedChecks + warningChecks,
    criticalIssues: failedChecks,
    warningIssues: warningChecks,
    passedChecks,
    failedChecks,
    notApplicableChecks,
    totalChecks: normalizedChecks.length,

    pageTitle: {
      value: title.value || '',
      length: (title.value || '').length,
      recommendedMin: 30,
      recommendedMax: 60,
      status: normalizeStatus(title.status),
      message: title.message || ''
    },

    metaDescription: {
      value: meta.value || '',
      length: (meta.value || '').length,
      recommendedMin: 120,
      recommendedMax: 160,
      status: normalizeStatus(meta.status),
      message: meta.message || ''
    },

    h1: {
      value: Array.isArray(h1.value)
        ? h1.value.join(', ')
        : h1.value || '',
      count: h1Count,
      status: normalizeStatus(h1.status),
      message: h1.message || '',
      hierarchy: {
        h1: h1Count,
        h2: 0,
        h3: 0,
        h4: 0
      }
    },

    imageAlt: {
      total: imageStats.total,
      withAlt: imageStats.withAlt,
      missingAlt: imageStats.missingAlt,
      status: normalizeStatus(image.status),
      message: image.message || '',
      missingList: []
    },

    links: {
      total: linkStats.total,
      internal: linkStats.internal,
      external: linkStats.external,
      broken: 0,
      status: normalizeStatus(links.status),
      message: links.message || '',
      sampleInternal: [],
      sampleExternal: []
    },

    // Technical SEO summary
    technicalSEO: {
      https: {
        status: normalizeStatus(https.status),
        value: https.value || '',
        points: https.points || 0,
        maxPoints: https.max_points || 8,
        message: https.message || ''
      },
      canonical: {
        status: normalizeStatus(canonical.status),
        value: canonical.value || '',
        points: canonical.points || 0,
        maxPoints: canonical.max_points || 6,
        message: canonical.message || ''
      },
      viewport: {
        status: normalizeStatus(viewport.status),
        value: viewport.value || '',
        points: viewport.points || 0,
        maxPoints: viewport.max_points || 5,
        message: viewport.message || ''
      },
      robots: {
        status: normalizeStatus(robots.status),
        value: robots.value || '',
        points: robots.points || 0,
        maxPoints: robots.max_points || 5,
        message: robots.message || ''
      },
      sitemap: {
        status: normalizeStatus(sitemap.status),
        value: sitemap.value || '',
        points: sitemap.points || 0,
        maxPoints: sitemap.max_points || 6,
        message: sitemap.message || ''
      }
    },

    // Gemini AI insights
    aiInsights: {
      success: Boolean(aiInsights.success),
      model: aiInsights.model || null,
      websiteTopic: aiAnalysis.website_topic || '',
      searchIntent: aiAnalysis.search_intent || '',
      optimizedTitle: aiAnalysis.optimized_title || '',
      optimizedDescription: aiAnalysis.optimized_description || '',
      recommendations: aiRecommendations
    },

    crawlDetails: null,
    checks: normalizedChecks,
    recommendations
  };
}

// Run website SEO analysis
export async function analyzeWebsite(url, onProgress = null) {
  if (onProgress) {
    onProgress('Connecting to FastAPI backend...', 20);
  }

  const response = await fetch(`${API_BASE_URL}/api/analyze`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ url: url.trim() })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data?.error?.message ||
      data?.detail?.[0]?.msg ||
      data?.detail ||
      `SEO analysis failed (${response.status})`
    );
  }

  if (onProgress) {
    onProgress('Processing SEO audit and Gemini AI insights...', 85);
  }

  const result = adaptBackendResponse(data);

  if (onProgress) {
    onProgress('SEO analysis completed!', 100);
  }

  return result;
}

// Backend does not currently provide analysis history
export async function getRecentAnalyses() {
  return [];
}
