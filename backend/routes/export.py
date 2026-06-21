from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from pydantic import BaseModel
from backend.services import exporter, database
import os
import shutil

router = APIRouter()

class SaveToRequest(BaseModel):
    destination: str

@router.post("/export/{id}/save_to")
def save_to_route(id: int, format: str, req: SaveToRequest):
    meeting = database.get_meeting(id)
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")
        
    if format == "markdown":
        filepath = exporter.export_markdown(meeting)
    else:
        filepath = exporter.export_pdf(meeting)
        
    try:
        shutil.copy(str(filepath), req.destination)
        return {"success": True}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/export/{id}/markdown")
def export_markdown_route(id: int):
    meeting = database.get_meeting(id)
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")
        
    md_path = exporter.export_markdown(meeting)
    
    database.update_meeting(id=id, export_md_path=str(md_path))
    
    return FileResponse(
        path=md_path, 
        filename=os.path.basename(md_path),
        media_type="text/markdown"
    )

@router.get("/export/{id}/pdf")
def export_pdf_route(id: int):
    meeting = database.get_meeting(id)
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")
        
    pdf_path = exporter.export_pdf(meeting)
    
    database.update_meeting(id=id, export_pdf_path=str(pdf_path))
    
    return FileResponse(
        path=pdf_path, 
        filename=os.path.basename(pdf_path),
        media_type="application/pdf"
    )
