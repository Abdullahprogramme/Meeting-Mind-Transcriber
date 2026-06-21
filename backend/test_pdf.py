from backend.services import exporter
from backend.models.schemas import MeetingRecord

meeting = {
    "id": 1,
    "title": "Project Status Update",
    "recorded_at": "2026-06-13T21:51:18",
    "duration_sec": 3,
    "summary": "The meeting covered an overview...",
    "key_points": ["Point 1"],
    "action_items": ["Action 1"],
    "decisions": ["None recorded"],
    "flashcards": [
        {"question": "What needs to be reviewed?", "answer": ""},
        {"question": "How many?", "answer": ""}
    ]
}

try:
    exporter.export_pdf(meeting)
    print("Success")
except Exception as e:
    import traceback
    traceback.print_exc()
