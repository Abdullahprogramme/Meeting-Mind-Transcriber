from fastapi import APIRouter, HTTPException
from backend.models.schemas import ProcessRequest, ProcessResponse
from backend.services import summariser, database

router = APIRouter()

@router.post("/process", response_model=ProcessResponse)
def process_transcript(request: ProcessRequest):
    try:
        notes = summariser.generate_notes(request.transcript)
        
        title = request.title
        if not title:
            title = summariser.generate_title(request.transcript)
            
        database.update_meeting(
            id=request.meeting_id,
            title=title,
            summary=notes.summary,
            key_points=notes.key_points,
            action_items=notes.action_items,
            decisions=notes.decisions,
            flashcards=notes.flashcards
        )
        
        return ProcessResponse(
            meeting_id=request.meeting_id,
            summary=notes.summary,
            key_points=notes.key_points,
            action_items=notes.action_items,
            decisions=notes.decisions,
            flashcards=notes.flashcards
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
