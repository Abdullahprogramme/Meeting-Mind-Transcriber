from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Dict
from backend.models.schemas import MeetingRecord
from backend.services import database

router = APIRouter()

@router.get("/history", response_model=Dict[str, List[MeetingRecord]])
def get_history():
    meetings = database.get_all_meetings()
    return {"meetings": meetings}

@router.get("/history/{id}", response_model=MeetingRecord)
def get_meeting(id: int):
    meeting = database.get_meeting(id)
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")
    return meeting

@router.delete("/history/{id}")
def delete_meeting(id: int):
    database.delete_meeting(id)
    return {"deleted": True}

class TitleUpdateRequest(BaseModel):
    title: str

@router.put("/history/{id}")
def update_title(id: int, request: TitleUpdateRequest):
    database.update_meeting(id=id, title=request.title)
    return {"updated": True}
