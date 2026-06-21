import { useState, useRef, useCallback } from 'react';
import { useMeetingStore } from '../store/meetingStore';
import { encodeWAV } from '../lib/wavEncoder';
import { api } from '../lib/api';
import { useToastStore } from '../store/toastStore';

export function useRecorder() {
  const status = useMeetingStore(state => state.status);
  const setStatus = useMeetingStore(state => state.setStatus);
  const setTranscript = useMeetingStore(state => state.setTranscript);
  const setNotes = useMeetingStore(state => state.setNotes);
  const setCurrentMeeting = useMeetingStore(state => state.setCurrentMeeting);
  
  const addToast = useToastStore(state => state.addToast);
  const removeToast = useToastStore(state => state.removeToast);
  
  const [stream, setStream] = useState<MediaStream | null>(null);
  
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const audioChunks = useRef<Blob[]>([]);

  const startRecording = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setStream(mediaStream);
      
      const recorder = new MediaRecorder(mediaStream, { mimeType: 'audio/webm;codecs=opus' });
      mediaRecorder.current = recorder;
      audioChunks.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioChunks.current.push(e.data);
        }
      };

      recorder.start(1000); // emit chunk every second
      setStatus('recording');
      
    } catch (err) {
      console.error("Failed to start recording", err);
      setStatus('error');
      addToast({ type: 'error', message: 'Microphone access denied or unavailable.' });
    }
  }, [setStatus, addToast]);

  const stopRecording = useCallback(() => {
    return new Promise<void>((resolve, reject) => {
      if (!mediaRecorder.current || mediaRecorder.current.state === 'inactive') {
        resolve();
        return;
      }

      mediaRecorder.current.onstop = async () => {
        const processToastId = Math.random().toString();
        try {
          setStatus('processing');
          addToast({ id: processToastId, type: 'processing', message: 'Processing meeting audio...' });
          
          if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
          }

          const webmBlob = new Blob(audioChunks.current, { type: 'audio/webm;codecs=opus' });
          const arrayBuffer = await webmBlob.arrayBuffer();
          
          const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
          const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
          
          const float32Array = audioBuffer.getChannelData(0);
          const sampleRate = audioBuffer.sampleRate;
          
          const wavBlob = encodeWAV(float32Array, sampleRate);
          
          const meetingId = await api.createMeeting('');
          setCurrentMeeting(meetingId);
          
          const transcriptText = await api.transcribe(wavBlob, meetingId);
          setTranscript(transcriptText);
          
          const notesData = await api.process(meetingId, transcriptText, '');
          setNotes({
            summary: notesData.summary,
            key_points: notesData.key_points,
            action_items: notesData.action_items,
            decisions: notesData.decisions,
            flashcards: notesData.flashcards
          });
          
          setStatus('done');
          removeToast(processToastId);
          addToast({ type: 'success', message: 'Meeting notes generated successfully!' });
          resolve();
        } catch (err) {
          console.error("Processing failed", err);
          setStatus('error');
          removeToast(processToastId);
          addToast({ type: 'error', message: 'Failed to process meeting audio.' });
          reject(err);
        }
      };

      mediaRecorder.current.stop();
    });
  }, [setStatus, setTranscript, setNotes, setCurrentMeeting, stream, addToast, removeToast]);

  return {
    status,
    stream,
    startRecording,
    stopRecording
  };
}
