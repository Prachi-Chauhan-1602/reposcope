import re
import httpx
from fastapi import HTTPException
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="RepoScope API",
    description="AI-powered Codebase Intelligence Platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get("/")
def root():
    return {
        "message": "Welcome to RepoScope API!",
        "status": "running"
    }

@app.get("/health")
def health():
    return {"status": "healthy"}

@app.get("/api/repositories/preview")
async def preview_repository(url: str):

    pattern = r"^https?://github\.com/([^/]+)/([^/#?]+?)/?$"
    match = re.match(pattern, url.strip())

    if not match:
        raise HTTPException(
            status_code=400,
            detail="Please enter a valid GitHub repository URL."
        )

    owner, repo = match.groups()

    async with httpx.AsyncClient(
        timeout=10.0,
        follow_redirects=True
    ) as client:
        response = await client.get(
            f"https://api.github.com/repos/{owner}/{repo}",
            headers={"Accept": "application/vnd.github+json"}
        )

    if response.status_code == 404:
        raise HTTPException(
            status_code=404,
            detail="Repository not found or not publicly accessible."
        )

    if response.status_code != 200:
        if response.status_code != 200:
            print("GitHub API Status:", response.status_code)
            print("GitHub API Response:", response.text)

            raise HTTPException(
                status_code=502,
                detail=f"GitHub API returned status {response.status_code}"
        )

    data = response.json()

    return {
        "name": data["name"],
        "full_name": data["full_name"],
        "description": data["description"],
        "language": data["language"],
        "stars": data["stargazers_count"],
        "url": data["html_url"],
        "visibility": data["visibility"]
    }
