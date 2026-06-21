import whisper
import torch
from pathlib import Path
from backend.config import WHISPER_MODEL, TEMP_DIR, WHISPER_CACHE_DIR
from backend.models.schemas import TranscribeResponse

_model = None

def get_model():
    global _model
    if not _model:
        WHISPER_CACHE_DIR.mkdir(parents=True, exist_ok=True)
        _model = whisper.load_model(WHISPER_MODEL, download_root=str(WHISPER_CACHE_DIR))
    return _model

def transcribe(wav_path: Path) -> TranscribeResponse:
    model = get_model()
    use_fp16 = torch.cuda.is_available()
    result = model.transcribe(str(wav_path), fp16=use_fp16)
    
    duration_sec = 0
    if "segments" in result and len(result["segments"]) > 0:
        duration_sec = int(result["segments"][-1]["end"])
        
    return TranscribeResponse(
        transcript=result.get("text", ""),
        duration_sec=duration_sec
    )

def save_audio(file_bytes: bytes, filename: str) -> Path:
    TEMP_DIR.mkdir(parents=True, exist_ok=True)
    wav_path = TEMP_DIR / filename
    with open(wav_path, "wb") as f:
        f.write(file_bytes)
    return wav_path

def cleanup_audio(wav_path: Path):
    if wav_path.exists():
        wav_path.unlink()
