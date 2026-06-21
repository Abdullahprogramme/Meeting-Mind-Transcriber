import React, { useEffect, useRef } from 'react';

interface AudioVisualiserProps {
  isRecording: boolean;
  stream: MediaStream | null;
}

export const AudioVisualiser: React.FC<AudioVisualiserProps> = ({ isRecording, stream }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array | null>(null);

  useEffect(() => {
    let audioContext: AudioContext;
    let source: MediaStreamAudioSourceNode;

    if (isRecording && stream) {
      audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      analyserRef.current = audioContext.createAnalyser();
      analyserRef.current.fftSize = 64;

      source = audioContext.createMediaStreamSource(stream);
      source.connect(analyserRef.current);

      const bufferLength = analyserRef.current.frequencyBinCount;
      dataArrayRef.current = new Uint8Array(bufferLength);

      const draw = () => {
        if (!canvasRef.current || !analyserRef.current || !dataArrayRef.current) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        analyserRef.current.getByteFrequencyData(dataArrayRef.current as any);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const barCount = bufferLength;
        const totalBarWidth = canvas.width / barCount;
        const barWidth = totalBarWidth * 0.65;
        const gap = totalBarWidth * 0.35;
        let x = gap / 2;

        for (let i = 0; i < barCount; i++) {
          const value = dataArrayRef.current[i];
          const percent = value / 255;
          const height = Math.max(3, percent * canvas.height * 0.9);
          const y = (canvas.height - height) / 2;

          // Gradient from accent to accent-dim based on intensity
          const alpha = 0.4 + percent * 0.6;
          ctx.fillStyle = `rgba(124, 92, 252, ${alpha})`;
          ctx.beginPath();
          ctx.roundRect(x, y, barWidth, height, 2);
          ctx.fill();

          x += barWidth + gap;
        }

        animationRef.current = requestAnimationFrame(draw);
      };

      draw();
    }

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      if (audioContext && audioContext.state !== 'closed') {
        audioContext.close();
      }
    };
  }, [isRecording, stream]);

  if (!isRecording) {
    return <div className="w-[260px] h-[48px]" />;
  }

  return (
    <div className="w-[260px] h-[48px] flex items-center justify-center rounded-md overflow-hidden">
      <canvas
        ref={canvasRef}
        width={260}
        height={48}
        className="opacity-100 transition-opacity duration-300"
      />
    </div>
  );
};
