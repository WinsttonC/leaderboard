import json
import os
from datetime import datetime
from pathlib import Path

from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_FILE = Path(__file__).parent / "data.json"
UPLOAD_DIR = Path(__file__).parent / "uploads"

ALLOWED_FORMATS = {"image/jpeg", "image/png", "image/webp"}
MAX_FILE_SIZE = 10 * 1024 * 1024

def read_data():
    with open(DATA_FILE, "r", encoding="utf-8") as f:
        return json.load(f)

def write_data(data):
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

@app.get("/api/participants")
def get_participants():
    data = read_data()
    return data

@app.post("/api/add-points")
async def add_points(
    participant_name: str = Form(...),
    points: int = Form(...),
    file: UploadFile = File(...)
):
    if file.content_type not in ALLOWED_FORMATS:
        raise HTTPException(status_code=400, detail="Неподдерживаемый формат файла")
    
    contents = await file.read()
    if len(contents) > MAX_FILE_SIZE:
        raise HTTPException(status_code=400, detail="Файл слишком большой")
    
    data = read_data()
    
    participant = next((p for p in data["participants"] if p["name"] == participant_name), None)
    if not participant:
        raise HTTPException(status_code=404, detail="Участник не найден")
    
    participant["points"] += points
    
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    safe_name = participant_name.replace(" ", "_")
    file_ext = Path(file.filename).suffix
    new_filename = f"{timestamp}_{safe_name}_{points}{file_ext}"
    file_path = UPLOAD_DIR / new_filename
    
    with open(file_path, "wb") as f:
        f.write(contents)
    
    write_data(data)
    
    return {"message": "Успешно!", "participant": participant}
