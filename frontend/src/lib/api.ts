import axios from 'axios';

const API_BASE = 'http://127.0.0.1:8766/api';

export interface StatusResponse {
  whisper: boolean;
  ollama: boolean;
  model: string;
  models: string[];
  db: boolean;
}

export const api = {
  createMeeting: async (title: string = ''): Promise<number> => {
    const res = await axios.post(`${API_BASE}/meeting/new`, { title });
    return res.data.meeting_id;
  },
  
  transcribe: async (audioBlob: Blob, meetingId: number): Promise<string> => {
    const formData = new FormData();
    formData.append('audio', audioBlob, 'audio.wav');
    formData.append('meeting_id', meetingId.toString());
    
    const res = await axios.post(`${API_BASE}/transcribe`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return res.data.transcript;
  },
  
  process: async (meetingId: number, transcript: string, title: string = '') => {
    const res = await axios.post(`${API_BASE}/process`, {
      meeting_id: meetingId,
      transcript,
      title
    });
    return res.data;
  },

  updateTitle: async (meetingId: number, title: string) => {
    await axios.put(`${API_BASE}/history/${meetingId}`, { title });
  },

  getStatus: async (): Promise<StatusResponse> => {
    const res = await axios.get(`${API_BASE}/status`);
    return res.data;
  },

  setModel: async (model: string): Promise<void> => {
    await axios.post(`${API_BASE}/model`, { model });
  }
};
