
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, HttpUrl

from seo_analyzer import analyze_website
from ai_service import generate_ai_recommendations


app = FastAPI(
    title="AI-Powered SEO Optimization Platform",
    description="AI-powered Website SEO Analysis API",
    version="2.1.0"
)


# Allow React frontend connections
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://rankpulse-pi.vercel.app"
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)


# Request model
class WebsiteRequest(BaseModel):
    url: HttpUrl


@app.get("/")
def home():
    return {
        "message": "AI-Powered SEO Backend is running successfully!"
    }


@app.get("/api/v1/health")
def health_check():
    return {
        "status": "ok",
        "ai_enabled": True
    }


# Website SEO analysis API
@app.post("/api/analyze")
def analyze_url(request: WebsiteRequest):

    try:
        # Step 1: Perform rule-based SEO analysis
        result = analyze_website(str(request.url))

        # Step 2: Extract webpage content for Gemini
        page_content = result.pop("page_content", "")

        # Step 3: Generate AI recommendations using
        # both SEO audit results and actual webpage content
        ai_result = generate_ai_recommendations(
            result,
            page_content
        )

        # Step 4: Attach Gemini results to the audit
        result["ai_insights"] = ai_result

        # Step 5: Return final SEO analysis
        # Extracted webpage content is not exposed to the frontend
        return result

    except ValueError as error:
        return JSONResponse(
            status_code=400,
            content={
                "error": {
                    "code": "ANALYSIS_FAILED",
                    "message": str(error)
                }
            }
        )

    except RuntimeError as error:
        return JSONResponse(
            status_code=502,
            content={
                "error": {
                    "code": "AI_GENERATION_FAILED",
                    "message": str(error)
                }
            }
        )

    except Exception:
        return JSONResponse(
            status_code=500,
            content={
                "error": {
                    "code": "ANALYSIS_FAILED",
                    "message": "SEO analysis failed. Please try again."
                }
            }
        )
