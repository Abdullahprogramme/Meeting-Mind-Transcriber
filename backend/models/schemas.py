from pydantic import BaseModel
from typing import List, Optional

class TranscribeRequest(BaseModel):
    pass

class TranscribeResponse(BaseModel):
    transcript: str
    duration_sec: int

class ProcessRequest(BaseModel):
    meeting_id: int
    transcript: str
    title: str

class Flashcard(BaseModel):
    question: str
    answer: str

class ProcessResponse(BaseModel):
    meeting_id: int
    summary: str
    key_points: List[str]
    action_items: List[str]
    decisions: List[str]
    flashcards: List[Flashcard]

class MeetingRecord(BaseModel):
    id: Optional[int] = None
    title: str
    recorded_at: str
    duration_sec: Optional[int] = None
    transcript: Optional[str] = None
    summary: Optional[str] = None
    key_points: Optional[List[str]] = None
    action_items: Optional[List[str]] = None
    decisions: Optional[List[str]] = None
    flashcards: Optional[List[Flashcard]] = None
    export_md_path: Optional[str] = None
    export_pdf_path: Optional[str] = None

class StatusResponse(BaseModel):
    whisper: bool
    ollama: bool
    model: str
    models: List[str]
    db: bool

class ModelRequest(BaseModel):
    model: str

class ExportResponse(BaseModel):
    format: str
    filename: str
    download_url: str
