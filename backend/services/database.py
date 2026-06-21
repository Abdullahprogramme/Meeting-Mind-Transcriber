import sqlite3
import json
from pathlib import Path
from backend.config import DB_PATH

def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    migration_file = Path(__file__).parent.parent / "db" / "migrations" / "001_initial.sql"
    with open(migration_file, "r", encoding="utf-8") as f:
        sql = f.read()
    
    with get_connection() as conn:
        conn.executescript(sql)

def save_meeting(meeting) -> int:
    sql = """
        INSERT INTO meetings (
            title, recorded_at, duration_sec, transcript, summary, 
            key_points, action_items, decisions, flashcards, 
            export_md_path, export_pdf_path
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """
    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute(sql, (
            meeting.title,
            meeting.recorded_at,
            meeting.duration_sec,
            meeting.transcript,
            meeting.summary,
            json.dumps(meeting.key_points) if meeting.key_points is not None else None,
            json.dumps(meeting.action_items) if meeting.action_items is not None else None,
            json.dumps(meeting.decisions) if meeting.decisions is not None else None,
            json.dumps(meeting.flashcards) if meeting.flashcards is not None else None,
            meeting.export_md_path,
            meeting.export_pdf_path
        ))
        return cursor.lastrowid

def update_meeting(id: int, **fields):
    if not fields:
        return
    
    # Handle json dumps for list/dict fields
    json_fields = ["key_points", "action_items", "decisions", "flashcards"]
    for k in json_fields:
        if k in fields and fields[k] is not None:
            if not isinstance(fields[k], str):
                fields[k] = json.dumps(fields[k])

    set_clause = ", ".join([f"{k} = ?" for k in fields.keys()])
    values = list(fields.values())
    values.append(id)
    
    sql = f"UPDATE meetings SET {set_clause} WHERE id = ?"
    with get_connection() as conn:
        conn.execute(sql, values)

def _row_to_dict(row: sqlite3.Row) -> dict:
    d = dict(row)
    # Decode JSON fields
    for k in ["key_points", "action_items", "decisions", "flashcards"]:
        if d.get(k):
            try:
                d[k] = json.loads(d[k])
            except json.JSONDecodeError:
                d[k] = []
    return d

def get_all_meetings() -> list:
    sql = "SELECT * FROM meetings ORDER BY recorded_at DESC"
    with get_connection() as conn:
        cursor = conn.execute(sql)
        return [_row_to_dict(row) for row in cursor.fetchall()]

def get_meeting(id: int) -> dict | None:
    sql = "SELECT * FROM meetings WHERE id = ?"
    with get_connection() as conn:
        cursor = conn.execute(sql, (id,))
        row = cursor.fetchone()
        if row:
            return _row_to_dict(row)
        return None

def delete_meeting(id: int):
    # Need to delete export files
    meeting = get_meeting(id)
    if meeting:
        if meeting.get("export_md_path"):
            md_file = Path(meeting["export_md_path"])
            if md_file.exists():
                md_file.unlink()
        if meeting.get("export_pdf_path"):
            pdf_file = Path(meeting["export_pdf_path"])
            if pdf_file.exists():
                pdf_file.unlink()
                
    sql = "DELETE FROM meetings WHERE id = ?"
    with get_connection() as conn:
        conn.execute(sql, (id,))
