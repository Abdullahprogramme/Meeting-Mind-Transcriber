import { create } from 'zustand'
import axios from 'axios'

const API_BASE = 'http://127.0.0.1:8766/api';

export interface MeetingRecord {
  id: number;
  title: string;
  recorded_at: string;
  duration_sec: number;
}

export interface Notes {
  summary: string;
  key_points: string[];
  action_items: string[];
  decisions: string[];
  flashcards: { question: string; answer: string }[];
}

interface MeetingStore {
  currentMeetingId: number | null;
  status: "idle" | "recording" | "processing" | "done" | "error";
  transcript: string;
  notes: Notes | null;
  meetings: MeetingRecord[];
  
  setStatus: (s: "idle" | "recording" | "processing" | "done" | "error") => void;
  setTranscript: (t: string) => void;
  setNotes: (n: Notes | null) => void;
  setCurrentMeeting: (id: number | null) => void;
  
  loadHistory: () => Promise<void>;
  loadMeeting: (id: number) => Promise<void>;
  deleteMeeting: (id: number) => Promise<void>;
  createNewMeeting: () => void;
  updateMeetingTitle: (id: number, title: string) => Promise<void>;
}

export const useMeetingStore = create<MeetingStore>((set, get) => ({
  currentMeetingId: null,
  status: "idle",
  transcript: "",
  notes: null,
  meetings: [],
  
  setStatus: (status) => set({ status }),
  setTranscript: (transcript) => set({ transcript }),
  setNotes: (notes) => set({ notes }),
  setCurrentMeeting: (currentMeetingId) => set({ currentMeetingId }),
  
  loadHistory: async () => {
    try {
      const res = await axios.get(`${API_BASE}/history`);
      set({ meetings: res.data.meetings });
    } catch (err) {
      console.error("Failed to load history", err);
    }
  },
  
  loadMeeting: async (id: number) => {
    try {
      const res = await axios.get(`${API_BASE}/history/${id}`);
      const m = res.data;
      set({
        currentMeetingId: id,
        status: "done",
        transcript: m.transcript,
        notes: {
          summary: m.summary,
          key_points: m.key_points || [],
          action_items: m.action_items || [],
          decisions: m.decisions || [],
          flashcards: m.flashcards || []
        }
      });
    } catch (err) {
      console.error("Failed to load meeting", err);
    }
  },
  
  deleteMeeting: async (id: number) => {
    try {
      await axios.delete(`${API_BASE}/history/${id}`);
      get().loadHistory();
      if (get().currentMeetingId === id) {
        get().createNewMeeting();
      }
    } catch (err) {
      console.error("Failed to delete meeting", err);
    }
  },
  
  createNewMeeting: () => {
    set({
      currentMeetingId: null,
      status: "idle",
      transcript: "",
      notes: null
    });
  },

  updateMeetingTitle: async (id: number, title: string) => {
    try {
      await axios.put(`${API_BASE}/history/${id}`, { title });
      get().loadHistory();
    } catch (err) {
      console.error("Failed to update title", err);
    }
  }
}));
