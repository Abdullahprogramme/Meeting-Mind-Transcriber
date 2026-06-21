# MeetingMind

**MeetingMind** is a fully local, completely free desktop application designed to be your intelligent meeting and lecture assistant. It records audio, transcribes it on your machine using OpenAI Whisper, and generates structured notes using Qwen2.5:3b via Ollama. 

No cloud. No subscriptions. No API keys. Your data never leaves your machine.

## ✨ Features

- **Fully Offline & Private:** Everything runs entirely on your local hardware—microphone capture, transcription, and LLM processing.
- **Intelligent Summarisation:** Automatically generates:
  - 📝 A prose summary
  - 📌 Key points
  - ✅ Action items (with task owners and deadlines)
  - ⚖️ Decisions made
  - 🗂️ Study flashcards
- **High-Quality Export:** Save your meeting notes as well-formatted Markdown (`.md`) or styled PDF files.
- **Built-in Storage:** A local SQLite database seamlessly tracks your meeting history so you never lose past notes.
- **Premium Interface:** A calm, distraction-free "tool for thinkers" built with React, Tailwind CSS, and Framer Motion.

## 🛠 Tech Stack

- **Frontend:** Electron, React 18, TypeScript, Vite, Tailwind CSS v4, Framer Motion
- **Backend:** Python 3.11+, FastAPI, Uvicorn, SQLite
- **AI / ML Core:** 
  - [OpenAI Whisper](https://github.com/openai/whisper) (runs locally) for audio transcription
  - [Ollama](https://ollama.ai/) running `qwen2.5:3b` for note generation

## 🚀 Getting Started

### Prerequisites

1. **Python 3.11+** installed.
2. **Node.js** (v18+) and npm installed.
3. **FFmpeg** installed and accessible in your system's PATH.
4. **Ollama** installed and running on your machine.
   - Run `ollama pull qwen2.5:3b` in your terminal to download the language model.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/meetingmind.git
   cd meetingmind
   ```

2. **Setup the Python Backend:**
   ```bash
   python -m venv .venv
   
   # Activate virtual environment
   # On Windows:
   .venv\Scripts\activate
   # On macOS/Linux:
   source .venv/bin/activate
   
   pip install -r requirements.txt
   ```

3. **Setup the Frontend:**
   ```bash
   cd frontend
   npm install
   ```

### Running the App (Development)

With the virtual environment activated, you can run the entire application in development mode directly from the `frontend` directory:

```bash
cd frontend
npm run dev
```

This starts the Vite dev server and the Electron application concurrently. *(Note: The Python backend must be started separately in development, or packaged inside the Electron app for production).*

### Building for Production

To package the application into a standalone executable (e.g., `.exe`, `.dmg`):

```bash
cd frontend
npm run build
```

The output will be generated inside `frontend/dist-electron-build/`.

## 📜 License

This project is open-source and free to use.
