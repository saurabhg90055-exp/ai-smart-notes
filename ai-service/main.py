from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware # <--- NEW IMPORT

app = FastAPI()

# <--- NEW CODE: Allow React (Port 5173) to talk to us
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allows all origins (for now)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Note(BaseModel):
    text: str

@app.post("/summarize")
def summarize_note(note: Note):
    # Dummy AI Logic
    word_count = len(note.text.split())
    summary = f"AI says: You wrote {word_count} words. It looks like a great note!"
    return {"summary": summary}

@app.get("/")
def home():
    return {"message": "AI Brain is active!"}