from pathlib import Path

# User data directory
APP_DIR = Path.home() / ".meetingmind"

# File paths
DB_PATH = APP_DIR / "meetings.db"
EXPORTS_DIR = APP_DIR / "exports"
TEMP_DIR = APP_DIR / "temp"

# Models and endpoints
WHISPER_MODEL = "base"
# Use the default whisper cache directory where models are actually downloaded
WHISPER_CACHE_DIR = Path.home() / ".cache" / "whisper"
OLLAMA_MODEL = "qwen2.5:3b"
OLLAMA_URL = "http://localhost:11434"

def ensure_dirs():
    """Create necessary application directories if they do not exist."""
    APP_DIR.mkdir(parents=True, exist_ok=True)
    EXPORTS_DIR.mkdir(parents=True, exist_ok=True)
    TEMP_DIR.mkdir(parents=True, exist_ok=True)
