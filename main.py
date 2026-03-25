from fastapi import FastAPI
from pydantic import BaseModel
import base64
import os
from dotenv import load_dotenv
from openai import OpenAI
import exifread
import requests

load_dotenv()
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

app = FastAPI()

class Request(BaseModel):
    path: str

async def analyze_with_ai(image_base64):
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{
            "role": "user",
            "content": [
                {"type": "text", "text": "Detect if this image is fake or real. Give clear reasons."},
                {
                    "type": "image_url",
                    "image_url": {
                        "url": f"data:image/jpeg;base64,{image_base64}"
                    }
                }
            ]
        }]
    )
    return response.choices[0].message.content

def extract_metadata(path):
    try:
        with open(path, 'rb') as f:
            tags = exifread.process_file(f)
            return {k: str(v) for k, v in tags.items()}
    except:
        return {}

def reverse_search(image_url):
    try:
        res = requests.get("https://serpapi.com/search", params={
            "engine": "google_reverse_image",
            "image_url": image_url,
            "api_key": "YOUR_SERPAPI_KEY"
        })
        data = res.json()
        return len(data.get("image_results", []))
    except:
        return 0

def compute_score(ai_text, metadata, reverse_hits):
    score = 0
    # AI signal
    if "fake" in ai_text.lower():
        score += 40
    # Metadata signal
    if len(metadata) == 0:
        score += 20
    # Reverse search signal
    if reverse_hits > 3:
        score += 30
    return min(score, 100)

@app.post("/analyze")
async def analyze(req: Request):
    try:
        # Read image file
        with open(req.path, "rb") as f:
            image_bytes = f.read()
            
        base64_img = base64.b64encode(image_bytes).decode()
        
        ai_text = await analyze_with_ai(base64_img)
        metadata = extract_metadata(req.path)
        
        # NOTE: for now pass dummy URL
        reverse_hits = 0
        
        score = compute_score(ai_text, metadata, reverse_hits)
        status = "fake" if score > 60 else "uncertain" if score > 40 else "real"
        
        return {
            "status": status,
            "confidence": score,
            "ai_analysis": ai_text,
            "metadata_found": len(metadata),
            "reverse_hits": reverse_hits
        }
    except Exception as e:
        return {"error": str(e)}