from fastapi import APIRouter
from backend.models.schemas import StatusResponse, ModelRequest
import backend.config as config
from backend.services.summariser import check_ollama
from pathlib import Path
import ollama

router = APIRouter()

@router.get("/status", response_model=StatusResponse)
def get_status():
    whisper_cache = config.WHISPER_CACHE_DIR
    whisper_ready = False
    if whisper_cache.exists():
        if list(whisper_cache.glob("*.pt")):
            whisper_ready = True

    # Fallback: try to verify whisper module is importable even if cache dir check failed
    if not whisper_ready:
        try:
            import whisper
            whisper_ready = True  # Module is available; model will auto-download on first use
        except ImportError:
            pass

            
    ollama_ready = check_ollama()
    db_ready = config.DB_PATH.exists()
    
    available_models = []
    if ollama_ready:
        try:
            res = ollama.list()
            # `res.models` or `res['models']` depending on the ollama-python client version.
            # Usually it's an object with `models` attribute containing objects with `model` attribute.
            # Let's handle both dict and object just in case.
            models_list = res.get('models', []) if isinstance(res, dict) else getattr(res, 'models', [])
            for m in models_list:
                name = m.get('model') if isinstance(m, dict) else getattr(m, 'model', str(m))
                if name:
                    available_models.append(name)
        except Exception:
            pass

    return StatusResponse(
        whisper=whisper_ready,
        ollama=ollama_ready,
        model=config.OLLAMA_MODEL,
        models=available_models,
        db=db_ready
    )

@router.post("/model")
def set_model(request: ModelRequest):
    config.OLLAMA_MODEL = request.model
    return {"status": "success", "model": config.OLLAMA_MODEL}
