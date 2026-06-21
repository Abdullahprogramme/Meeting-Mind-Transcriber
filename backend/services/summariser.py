import ollama
from dataclasses import dataclass
from typing import List, Dict
from datetime import datetime
from backend.config import OLLAMA_MODEL
from backend.prompts.templates import NOTES_PROMPT, TITLE_PROMPT, STATUS_CHECK_PROMPT

@dataclass
class NotesResult:
    summary: str
    key_points: List[str]
    action_items: List[str]
    decisions: List[str]
    flashcards: List[Dict[str, str]]

def check_ollama() -> bool:
    try:
        ollama.list()
        return True
    except Exception:
        return False

def _parse_notes(raw: str) -> NotesResult:
    summary = ""
    key_points = []
    action_items = []
    decisions = []
    flashcards = []
    
    current_section = None
    lines = raw.split("\n")
    
    for line in lines:
        stripped = line.strip()
        if stripped == "=== SUMMARY ===":
            current_section = "SUMMARY"
            continue
        elif stripped == "=== KEY POINTS ===":
            current_section = "KEY_POINTS"
            continue
        elif stripped == "=== ACTION ITEMS ===":
            current_section = "ACTION_ITEMS"
            continue
        elif stripped == "=== DECISIONS ===":
            current_section = "DECISIONS"
            continue
        elif stripped == "=== FLASHCARDS ===":
            current_section = "FLASHCARDS"
            continue
            
        if not stripped:
            if current_section == "SUMMARY" and summary:
                summary += "\n"
            continue
            
        if current_section == "SUMMARY":
            summary += line + " "
        elif current_section == "KEY_POINTS":
            if stripped.startswith("-"):
                key_points.append(stripped.lstrip("- ").strip())
            else:
                key_points.append(stripped)
        elif current_section == "ACTION_ITEMS":
            if stripped.startswith("-"):
                action_items.append(stripped.lstrip("- ").strip())
            else:
                action_items.append(stripped)
        elif current_section == "DECISIONS":
            if stripped.startswith("-"):
                decisions.append(stripped.lstrip("- ").strip())
            else:
                decisions.append(stripped)
        elif current_section == "FLASHCARDS":
            if stripped.startswith("Q:"):
                flashcards.append({"question": stripped[2:].strip(), "answer": ""})
            elif stripped.startswith("A:") and len(flashcards) > 0:
                flashcards[-1]["answer"] = stripped[2:].strip()

    return NotesResult(
        summary=summary.strip(),
        key_points=key_points,
        action_items=action_items,
        decisions=decisions,
        flashcards=flashcards
    )

def generate_notes(transcript: str) -> NotesResult:
    prompt = NOTES_PROMPT.format(transcript=transcript)
    response = ollama.chat(
        model=OLLAMA_MODEL,
        messages=[{"role": "user", "content": prompt}],
        stream=False
    )
    return _parse_notes(response["message"]["content"])

def generate_title(transcript: str) -> str:
    excerpt = transcript[:500]
    prompt = TITLE_PROMPT.format(excerpt=excerpt)
    try:
        response = ollama.chat(
            model=OLLAMA_MODEL,
            messages=[{"role": "user", "content": prompt}],
            stream=False
        )
        return response["message"]["content"].strip()
    except Exception:
        return f"Meeting — {datetime.now().strftime('%b %d %Y')}"
