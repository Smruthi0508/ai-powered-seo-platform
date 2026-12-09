# 🌿 RankPulse

### AI-Powered SEO and Search Ranking Platform

**Analyze. Optimize. Rank.**

An intelligent SEO analysis platform combining automated website auditing with Google Gemini AI to transform technical SEO findings into actionable optimization strategies.

![Platform](https://img.shields.io/badge/Platform-AI%20Powered-527C68?style=for-the-badge)
![Frontend](https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Backend](https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![AI](https://img.shields.io/badge/AI-Google%20Gemini-8E75B2?style=for-the-badge)

---

## ✨ About RankPulse

**RankPulse by Veyor Labs** is an AI-powered website SEO analysis and optimization platform designed to make search engine optimization more accessible, understandable, and actionable.

The platform evaluates on-page and technical SEO factors, identifies potential optimization issues, calculates a custom SEO health score, and leverages Google's Gemini AI to generate contextual insights and practical recommendations.

RankPulse combines a Python-based SEO analysis engine with generative AI to help users understand website SEO health and discover opportunities for improvement.

---

## 🚀 Platform Highlights

| Feature | Description |
| :--- | :--- |
| 🔍 Website Analyzer | Analyze publicly accessible websites using their URLs. |
| 📊 SEO Health Score | Calculate a custom SEO score out of 100 with a corresponding grade. |
| 📋 Detailed Audit Reports | Review 10 SEO checkpoints, passed checks, warnings, and failures. |
| 🧠 Gemini AI Insights | Generate contextual website analysis and optimization suggestions. |
| ✍️ Metadata Optimization | Receive optimized page title and meta description suggestions. |
| 💡 Smart Recommendations | Explore five AI-generated, prioritized recommendations. |
| 📈 Dashboard | View website audit statistics and recent analysis history. |
| ✅ Progress Tracking | Track recommendations marked as resolved. |
| 🔄 Data Persistence | Retain audit information and recommendation progress across normal browser refreshes using local storage. |
| 📑 Multiple Website Audits | Analyze different websites and access their saved reports through audit history. |

---

## 🖥️ Inside RankPulse

The platform is organized into five primary workspaces:

### 01 — Dashboard

A centralized overview of SEO health scores, audit statistics, website analysis history, and recently analyzed websites.

### 02 — Website Analyzer

Submit a publicly accessible website URL and initiate an automated SEO evaluation.

### 03 — SEO Audit Report

Explore the SEO health score, detailed audit checkpoints, metadata, heading structure, image accessibility, hyperlink analysis, and technical SEO findings.

### 04 — AI Recommendations

Review Gemini-powered website insights, optimized metadata, and five prioritized recommendations. Users can copy suggestions and track their resolution progress.

### 05 — About Project

Explore the platform's objectives, architecture, technology stack, analysis methodology, and development roadmap.

---

## 🔬 SEO Analysis Engine

RankPulse evaluates **10 SEO checkpoints**, combining five on-page SEO factors with five technical SEO factors.

### On-Page SEO Checks

| SEO Factor | What It Evaluates |
| :--- | :--- |
| Page Title | Presence and length of the HTML page title. |
| Meta Description | Availability and length of the meta description. |
| H1 Heading | Presence and number of primary H1 headings. |
| Image Alt Text | Availability of alternative text for images. |
| Link Analysis | Detection and classification of internal and external hyperlinks. |

### Technical SEO Checks

| SEO Factor | What It Evaluates |
| :--- | :--- |
| HTTPS Security | Whether the website uses HTTPS. |
| Canonical URL | Presence and basic validity of canonical URL declarations. |
| Mobile Viewport | Presence of the mobile viewport meta tag. |
| Robots Directives | Detection of indexing restrictions such as noindex directives. |
| XML Sitemap | Attempts to detect and validate sitemap availability through robots.txt and the root sitemap.xml location. |

### SEO Health Score

The analysis engine uses a weighted, rule-based scoring system to calculate a custom score out of 100.

| Grade | Score Range |
| :--- | :--- |
| A | 90–100 |
| B | 80–89 |
| C | 70–79 |
| D | 60–69 |
| F | Below 60 |

The scoring system considers applicable checks and their assigned weights. Checks that cannot be evaluated may be classified as not applicable.

> **Important:** RankPulse's SEO health score is an internally developed evaluation based on implemented rules. It is not an official Google score and does not represent actual Google search rankings.

---

## 🧠 AI-Powered Intelligence

RankPulse integrates Google's Gemini API to transform website audit findings into meaningful SEO guidance.

**AI capabilities include:**

- Website topic identification.
- Likely search intent analysis.
- SEO title optimization.
- Meta description generation.
- Five prioritized SEO recommendations.
- Contextual suggestions based on extracted website content and audit findings.

**AI Model:** `gemini-3.5-flash-lite`

The AI service works alongside the Python SEO engine, combining rule-based website analysis with generative AI insights.

AI-generated recommendations provide suggestions based on the information available to the model. They should be reviewed before implementation.

---

## 🏗️ System Architecture

The following diagram illustrates the RankPulse analysis workflow:

```text
                   USER
                    |
                    v
             REACT FRONTEND
               (Vite UI)
                    |
                    v
              FASTAPI BACKEND
                    |
          +---------+---------+
          |                   |
          v                   v
      SEO ENGINE         CONTENT EXTRACTION
       (Python)           (BeautifulSoup)
          |                   |
          +---------+---------+
                    |
                    v
              AUDIT RESULTS
                    |
                    v
               GOOGLE GEMINI
                    |
                    v
            AI INSIGHTS AND
            RECOMMENDATIONS
                    |
                    v
            RANKPULSE DASHBOARD
```

---

## 🛠️ Technology Stack

| Category | Technology |
| :--- | :--- |
| Frontend | React.js |
| Build Tool | Vite |
| Styling | CSS |
| Icons | Lucide React |
| Backend | Python |
| API Framework | FastAPI |
| Web Extraction | BeautifulSoup4 |
| HTTP Requests | Requests |
| AI Integration | Google Gemini API |
| Environment Configuration | Python dotenv |
| Version Control | Git and GitHub |

---

## 📁 Project Structure

```text
seo-platform/
│
├── docs/
│   └── screenshots/
│       ├── 01-Dashboard.png
│       ├── 02-Website_Analyzer.png
│       ├── 03-SEO_AuditReport.png
│       ├── 04-AI_Recommendation.png
│       └── 05-About_Project.png
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── common/
│   │   └── layout/
│   │
│   ├── services/
│   └── ...
│
├── main.py
├── seo_analyzer.py
├── ai_service.py
├── requirements.txt
│
├── package.json
├── vite.config.js
├── index.html
├── .gitignore
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

- Python 3.10 or later.
- Node.js and npm.
- Google Gemini API key.

### 1. Clone the Repository

```bash
git clone https://github.com/Smruthi0508/ai-powered-seo-platform.git

cd ai-powered-seo-platform
```

### 2. Backend Setup

Create and activate a Python virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows:

```bash
.venv\Scripts\activate
```

Install the backend dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file in the project root and configure your Gemini API key:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Keep your `.env` file private and never commit API keys to GitHub.

Start the FastAPI backend:

```bash
uvicorn main:app --reload
```

Backend URL:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 3. Frontend Setup

Open a new terminal in the project directory.

Install frontend dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173`

---

## 🔗 API Endpoints

RankPulse provides REST API endpoints through FastAPI.

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/` | API home endpoint. |
| GET | `/api/v1/health` | Backend health check. |
| POST | `/api/analyze` | Analyze a website URL and generate SEO insights. |

Interactive API documentation is available through Swagger UI at `/docs`.

---

## 🌐 Live Deployment

| Component | Platform | URL |
| :--- | :--- | :--- |
| Frontend | Vercel | https://rankpulse-pi.vercel.app/ |
| Backend | Render | https://rankpulse-api-1soh.onrender.com/ |
| API Documentation | FastAPI Swagger | https://rankpulse-api-1soh.onrender.com/docs |

**Note:** The backend is hosted on a free Render instance, which may take a little time to respond after periods of inactivity.

---

## 🔐 Security and Responsible Usage

- Gemini API credentials are managed through environment variables.
- API keys should never be exposed in frontend code or public repositories.
- RankPulse is intended for analyzing publicly accessible websites.
- Website analysis results depend on the content and accessibility of the target website.
- AI-generated suggestions should be reviewed before applying changes to a website.

---

## ⚠️ Current Limitations

- RankPulse calculates its own SEO health score; it does not provide an official Google ranking score.
- It does not currently retrieve live Google search rankings or keyword search-volume data.
- It does not perform a comprehensive website crawl or backlink analysis.
- Link analysis identifies and classifies hyperlinks but does not verify every destination's availability.
- AI recommendations are suggestions and are not independently verified fixes.
- Marking a recommendation as resolved tracks progress but does not modify the target website or verify the actual fix.
- Audit history and recommendation progress are stored in browser local storage, not in a cloud database or user account.
- User login and authentication are not currently implemented.

---

## 🔮 Future Enhancements

- User authentication and personalized dashboards.
- Cloud-based audit history and data synchronization.
- Advanced keyword research and tracking.
- Google Search Console integration.
- Backlink analysis.
- Comprehensive multi-page website crawling.
- Automated SEO monitoring and scheduled reports.
- PDF export for SEO audit reports.

---

## 📸 Project Screenshots

### 1. Dashboard

![RankPulse Dashboard](docs/screenshots/01-Dashboard.png)

### 2. Website Analyzer

![Website Analyzer](docs/screenshots/02-Website_Analyzer.png)

### 3. SEO Audit Report

![SEO Audit Report](docs/screenshots/03-SEO_AuditReport.png)

### 4. AI Recommendations

![AI Recommendations](docs/screenshots/04-AI_Recommendation.png)

### 5. About Project

![About Project](docs/screenshots/05-About_Project.png)

---

## 👥 Project Team

| Name | Role |
| :--- | :--- |
| Smruthi Nagesh Hegde | Frontend Developer & AI Integration |
| Soujanya V N | Project Research & Documentation |
| Sukanya S Lamani | Backend Developer |

**Project:** RankPulse – AI-Powered SEO Analysis & Optimization Platform

**Organization:** Veyor Labs

---

<p align="center">
  <strong>RankPulse by Veyor Labs</strong>
  <br>
  Analyze. Optimize. Rank.
</p>