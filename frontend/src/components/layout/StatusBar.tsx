import React, { useState, useEffect } from 'react';
import { Cpu, AudioLines, RefreshCw } from 'lucide-react';
import { api, type StatusResponse } from '../../lib/api';

export const StatusBar: React.FC = () => {
  const [status, setStatus] = useState<StatusResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [changingModel, setChangingModel] = useState<boolean>(false);

  const fetchStatus = async () => {
    setLoading(true);
    try {
      const data = await api.getStatus();
      setStatus(data);
    } catch (error) {
      console.error('Failed to fetch status:', error);
      // In case of error, you might want to set status to indicate error, 
      // but for now leaving it null or keeping old state
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
    // Optionally poll every X seconds, e.g. 30s
    const interval = setInterval(fetchStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleModelChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newModel = e.target.value;
    setChangingModel(true);
    try {
      await api.setModel(newModel);
      setStatus(prev => prev ? { ...prev, model: newModel } : prev);
    } catch (error) {
      console.error('Failed to set model:', error);
    } finally {
      setChangingModel(false);
    }
  };

  const ollamaReady = status?.ollama ?? false;
  const whisperReady = status?.whisper ?? false;
  const modelName = status?.model || 'qwen2.5:3b';
  const availableModels = status?.models || [];

  return (
    <div className="h-[28px] bg-bg-elevated/80 border-t border-border-default flex items-center px-4 gap-5 shrink-0 select-none">
      {/* Whisper status */}
      <div className="flex items-center gap-2">
        <AudioLines size={11} className="text-text-muted" />
        <div className={`w-[6px] h-[6px] rounded-full ${whisperReady ? 'bg-status-success' : 'bg-status-error'}`} />
        <span className="text-[11px] text-text-muted font-medium">
          Whisper: {whisperReady ? 'ready' : 'not ready'}
        </span>
      </div>

      {/* Separator */}
      <div className="w-px h-3 bg-border-strong" />

      {/* Ollama status */}
      <div 
        className={`flex items-center gap-2 ${loading ? 'opacity-70' : 'cursor-pointer hover:bg-bg-hover'} px-1 py-0.5 rounded transition-colors`}
        onClick={fetchStatus}
        title="Click to refresh status"
      >
        {loading ? (
          <RefreshCw size={11} className="text-text-muted animate-spin" />
        ) : (
          <Cpu size={11} className="text-text-muted" />
        )}
        <div className={`w-[6px] h-[6px] rounded-full ${ollamaReady ? 'bg-status-success' : 'bg-status-error'}`} />
        <span className={`text-[11px] font-medium ${ollamaReady ? 'text-text-muted' : 'text-status-error'}`}>
          Ollama: {ollamaReady ? 'ready' : 'not ready'}
        </span>
      </div>

      {/* Separator */}
      <div className="w-px h-3 bg-border-strong" />

      {/* Model Selection */}
      <div className="flex items-center gap-2 relative">
        {changingModel && <RefreshCw size={10} className="text-text-muted animate-spin absolute -left-4" />}
        {availableModels.length > 0 ? (
          <select 
            value={modelName}
            onChange={handleModelChange}
            disabled={changingModel}
            className="text-[11px] text-text-secondary font-mono bg-transparent border-none outline-none cursor-pointer appearance-none pr-4 focus:ring-0"
            style={{ 
              backgroundImage: `url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%238B93A8%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right center',
              backgroundSize: '8px auto'
            }}
            title="Select Ollama Model"
          >
            {/* If current model is not in available models, still show it as an option */}
            {!availableModels.includes(modelName) && (
              <option value={modelName} className="bg-bg-elevated text-text-primary">
                {modelName}
              </option>
            )}
            {availableModels.map(model => (
              <option key={model} value={model} className="bg-bg-elevated text-text-primary">
                {model}
              </option>
            ))}
          </select>
        ) : (
          <span className="text-[11px] text-text-secondary font-mono">
            {modelName}
          </span>
        )}
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Version */}
      <span className="text-[10px] text-text-secondary font-mono">
        v0.1.0
      </span>
    </div>
  );
};
