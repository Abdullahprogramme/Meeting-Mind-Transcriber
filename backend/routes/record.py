from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from pydantic import BaseModel
from backend.models.schemas import TranscribeResponse, MeetingRecord
from backend.services import transcriber, database
from datetime import datetime

router = APIRouter()

class NewMeetingRequest(BaseModel):
    title: str = ""

@router.post("/transcribe", response_model=TranscribeResponse)
async def transcribe_audio(audio: UploadFile = File(...), meeting_id: int = Form(...)):
    try:
        audio_bytes = await audio.read()
        filename = f"{meeting_id}_{audio.filename}"
        wav_path = transcriber.save_audio(audio_bytes, filename)
        
        result = transcriber.transcribe(wav_path)
        
        database.update_meeting(
            id=meeting_id,
            transcript=result.transcript,
            duration_sec=result.duration_sec
        )
        
        transcriber.cleanup_audio(wav_path)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/meeting/new")
def create_meeting(request: NewMeetingRequest):
    meeting = MeetingRecord(
        title=request.title,
        recorded_at=datetime.now().isoformat()
    )
    meeting_id = database.save_meeting(meeting)
    return {"meeting_id": meeting_id}
