# 🌿 RankPulse

### AI-Powered SEO Analysis & Optimization Platform

\<p align="center">
&#x20; \<strong>Analyze. Optimize. Rank.\</strong>
\</p>

\<p align="center">
&#x20; An intelligent SEO analysis platform combining automated website auditing with Google Gemini AI to turn technical SEO findings into actionable optimization strategies.
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/Platform-AI%20Powered-527C68?style=for-the-badge](https://img.shields.io/badge/Platform-AI%20Powered-527C68?style=for-the-badge)" alt="AI Powered">
&#x20; \<img src="[https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=black](https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge\&logo=react\&logoColor=black)" alt="React">
&#x20; \<img src="[https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white](https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge\&logo=fastapi\&logoColor=white)" alt="FastAPI">
&#x20; \<img src="[https://img.shields.io/badge/AI-Google%20Gemini-8E75B2?style=for-the-badge](https://img.shields.io/badge/AI-Google%20Gemini-8E75B2?style=for-the-badge)" alt="Google Gemini">
\</p>

---

## ✨ About RankPulse

**RankPulse by Veyor Labs** is an AI-powered website SEO analysis and optimization platform designed to make search engine optimization more accessible, understandable, and actionable.

The platform evaluates website on-page SEO factors, identifies optimization issues, calculates a custom SEO health score, and leverages Google's Gemini AI to generate contextual insights and practical recommendations.

Whether you're evaluating a website's SEO health or looking for ways to improve its on-page structure, RankPulse brings essential analysis and intelligent guidance together in one workspace.

---

## 🚀 Platform Highlights

| Feature                  | Description                                                        |
| :----------------------- | :----------------------------------------------------------------- |
| 🔍 Website Analyzer      | Analyze publicly accessible websites through their URLs.           |
| 📊 SEO Health Score      | Get a custom SEO score out of 100 with a corresponding grade.      |
| 📋 Audit Reports         | Review detailed SEO checks, warnings, and failed checks.           |
| 🧠 Gemini AI Insights    | Generate contextual website analysis and optimization suggestions. |
| ✍️ Metadata Optimization | Receive improved page title and meta description suggestions.      |
| 💡 Smart Recommendations | Explore five AI-generated, prioritized recommendations.            |
| 📈 Dashboard             | View audit summaries and recent analysis information.              |
| ✅ Progress Tracking      | Track recommendations marked as resolved.                          |

---

## 🖥️ Inside RankPulse

The platform is organized into five primary workspaces:

### 01 — Dashboard

A centralized overview of website SEO health, audit statistics, and recent website analyses.

### 02 — Website Analyzer

Submit a website URL and initiate an automated SEO evaluation.

### 03 — SEO Audit Report

Explore SEO scores, page metadata, heading structure, image accessibility, and hyperlink analysis.

### 04 — AI Recommendations

Review Gemini-powered insights, optimized metadata, and prioritized improvement suggestions.

### 05 — About Project

Explore the platform's architecture, technology stack, objectives, and development roadmap.

---

## 🔬 SEO Analysis Engine

RankPulse currently evaluates five essential on-page SEO factors:

| SEO Factor       | What It Evaluates                        |
| :--------------- | :--------------------------------------- |
| Page Title       | Title presence and length.               |
| Meta Description | Availability of a page meta description. |
| H1 Heading       | Presence of the primary page heading.    |
| Image Alt Text   | Images with missing alternative text.    |
| Hyperlinks       | Detected internal and external links.    |

The analysis engine combines these checks into a custom SEO health score.

> **Important:** RankPulse's SEO health score is an internal evaluation based on implemented rules. It is not an official Google ranking score.

---

## 🧠 AI-Powered Intelligence

RankPulse integrates Google's Gemini API to transform audit findings into meaningful SEO guidance.

**AI capabilities include:**

- Website topic identification.
- Search intent analysis.
- SEO title optimization.
- Meta description generation.
- Five prioritized SEO recommendations.
- Contextual suggestions based on extracted website content and audit findings.

**AI Model:** `gemini-3.5-flash-lite`

The AI service works alongside the Python SEO engine, combining rule-based analysis with generative AI insights.

---

## 🏗️ System Architecture

\<p align="center">
&#x20; \<strong>How RankPulse Works\</strong>
\</p>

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
          +--------+--------+
          |                 |
          v                 v
      SEO ENGINE       CONTENT EXTRACTION
       (Python)        (BeautifulSoup)
          |                 |
          +--------+--------+
                   |
                   v
              AUDIT RESULTS
                   |
                   v
              GOOGLE GEMINI
                   |
                   v
             AI INSIGHTS &
            RECOMMENDATIONS
                   |
                   v
            RANKPULSE DASHBOARD
```

---

## 🛠️ Technology Stack

\<p align="center">
&#x20; \<img src="[https://skillicons.dev/icons?i=react,vite,python,fastapi,css,git,github](https://skillicons.dev/icons?i=react,vite,python,fastapi,css,git,github)" alt="Technology Stack">
\</p>

| Category                  | Technology        |
| :------------------------ | :---------------- |
| Frontend                  | React.js          |
| Build Tool                | Vite              |
| Styling                   | CSS               |
| Icons                     | Lucide React      |
| Backend                   | Python            |
| API Framework             | FastAPI           |
| Web Extraction            | BeautifulSoup4    |
| HTTP Requests             | Requests          |
| AI Integration            | Google Gemini API |
| Environment Configuration | Python dotenv     |
| Version Control           | Git & GitHub      |

---

## 📁 Project Structure

```text
seo-platform/
│
├── backend/
│
├── src/
│   ├── components/
│   │   ├── common/
│   │   └── layout/
│   │
│   ├── context/
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── WebsiteAnalyzer.jsx
│   │   ├── AuditReport.jsx
│   │   ├── Recommendations.jsx
│   │   └── About.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   └── index.css
│
├── ai_service.py
├── main.py
├── seo_analyzer.py
├── requirements.txt
├── package.json
├── .env
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

- Python 3.10+
- Node.js and npm
- Git
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/Smruthi0508/ai-powered-seo-platform.git
cd ai-powered-seo-platform
```

### 2. Install backend dependencies

```bash
python -m venv venv
```

Activate the environment on Windows:

```bash
venv\Scripts\activate
```

Install the required packages:

```bash
pip install -r requirements.txt
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Replace the placeholder with your own Gemini API key.

**Security:** Never commit your actual `.env` file or expose your API key publicly.

### 4. Run the backend

From the directory containing `main.py`:

```bash
python -m uvicorn main:app --reload
```

Backend:

`http://127.0.0.1:8000`

Interactive API documentation:

`http://127.0.0.1:8000/docs`

### 5. Run the frontend

Open a second terminal in the project root:

```bash
npm install
npm run dev
```

Frontend:

`http://localhost:5173`

---

## 🔗 API Reference

| Method | Endpoint         | Description                    |
| :----- | :--------------- | :----------------------------- |
| GET    | `/`              | Backend root endpoint.         |
| GET    | `/api/v1/health` | Backend health check.          |
| POST   | `/api/analyze`   | Website SEO analysis endpoint. |

Interactive documentation is available through FastAPI Swagger UI at `/docs`.

---

## 🔐 Security & Responsible Usage

- API credentials are stored in environment variables.
- Environment files are excluded from version control.
- Website analysis is intended for publicly accessible URLs.
- URL validation is implemented in the backend.
- Audit results represent RankPulse's own analysis, not guaranteed search engine performance.

---

## 🗺️ Development Roadmap

| Development Area                  | Status      |
| :-------------------------------- | :---------- |
| React dashboard and navigation    | Completed   |
| Python SEO analysis engine        | Implemented |
| FastAPI backend integration       | Implemented |
| Gemini AI integration             | Implemented |
| Audit report interface            | Implemented |
| AI recommendation interface       | Implemented |
| Advanced keyword research         | Planned     |
| Google Search Console integration | Planned     |
| Competitor analysis               | Planned     |
| Backlink monitoring               | Planned     |
| Advanced website crawling         | Planned     |

---

## 🔮 Future Scope

RankPulse aims to evolve into a more comprehensive SEO intelligence platform through:

- Advanced keyword research and analysis.
- Competitor website benchmarking.
- Google Search Console integration.
- Backlink analysis and monitoring.
- Website-wide technical SEO crawling.
- Historical audit comparisons.
- Advanced SEO performance analytics.
- Automated optimization workflows.

---

## 🎯 Project Vision

To bridge the gap between technical SEO analysis and practical optimization by combining automated evaluation with AI-powered intelligence.

RankPulse aims to help website owners understand SEO issues, identify opportunities, and make more informed optimization decisions.

---

\<p align="center">   \<strong>RANKPULSE\</strong>   \<br>   \<em>by Veyor Labs\</em>   \<br>\<br>   \<strong>Analyze. Optimize. Rank.\</strong>   \<br>\<br>   Built with React, Python, FastAPI & Google Gemini AI. \</p>
