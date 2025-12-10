import React from 'react';
import { ModelType, AspectRatio, GenerationConfig } from '../types';
import { ASPECT_RATIOS } from '../constants';
import { Wand2, Image as ImageIcon, Sparkles, Terminal, Zap } from 'lucide-react';

interface ControlsProps {
  config: GenerationConfig;
  onChange: (newConfig: GenerationConfig) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

const Controls: React.FC<ControlsProps> = ({ config, onChange, onGenerate, isGenerating }) => {
  
  const handlePromptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange({ ...config, prompt: e.target.value });
  };

  const handleModelChange = (model: ModelType) => {
    onChange({ ...config, model });
  };

  const handleAspectRatioChange = (aspectRatio: AspectRatio) => {
    onChange({ ...config, aspectRatio });
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-cyber-panel border border-cyber-border rounded-xl shadow-2xl relative group overflow-hidden">
        {/* Animated border gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyber-primary/0 via-cyber-primary/10 to-cyber-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 pointer-events-none" />

      {/* Header */}
      <div className="flex items-center space-x-2 text-cyber-primary mb-2">
        <Terminal className="w-5 h-5" />
        <h2 className="font-mono text-sm uppercase tracking-wider">Configuration Protocol</h2>
      </div>

      {/* Prompt Input */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Prompt</label>
        <textarea
          value={config.prompt}
          onChange={handlePromptChange}
          placeholder="Describe your vision..."
          className="w-full h-40 bg-cyber-dark/50 border border-cyber-border rounded-lg p-4 text-sm text-gray-200 focus:outline-none focus:border-cyber-primary focus:ring-1 focus:ring-cyber-primary transition-all font-mono resize-none leading-relaxed"
        />
      </div>

      {/* Controls Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Model Selection */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Model Engine</label>
          <div className="flex bg-cyber-dark/50 p-1 rounded-lg border border-cyber-border">
            <button
              onClick={() => handleModelChange(ModelType.FLASH_IMAGE)}
              className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm transition-all ${
                config.model === ModelType.FLASH_IMAGE
                  ? 'bg-cyber-primary/10 text-cyber-primary border border-cyber-primary/20 shadow-[0_0_10px_rgba(255,153,0,0.1)]'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Flash 2.5</span>
            </button>
            <button
              onClick={() => handleModelChange(ModelType.PRO_IMAGE)}
              className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm transition-all ${
                config.model === ModelType.PRO_IMAGE
                  ? 'bg-cyber-secondary/10 text-cyber-secondary border border-cyber-secondary/20 shadow-[0_0_10px_rgba(0,240,255,0.1)]'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Pro 3.0</span>
            </button>
          </div>
          {config.model === ModelType.PRO_IMAGE && (
             <p className="text-[10px] text-cyber-secondary/70 pl-1">
               * Requires personal Google Cloud Billing Project key.
             </p>
          )}
        </div>

        {/* Aspect Ratio */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Aspect Ratio</label>
          <div className="grid grid-cols-3 gap-2">
            {ASPECT_RATIOS.map((ratio) => (
              <button
                key={ratio.value}
                onClick={() => handleAspectRatioChange(ratio.value)}
                className={`flex flex-col items-center justify-center p-2 rounded-lg border text-xs transition-all ${
                  config.aspectRatio === ratio.value
                    ? 'border-cyber-primary bg-cyber-primary/10 text-cyber-primary'
                    : 'border-cyber-border bg-cyber-dark/30 text-gray-400 hover:border-gray-600'
                }`}
              >
                <span className="text-lg mb-1">{ratio.icon}</span>
                <span>{ratio.label.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Generate Button */}
      <button
        onClick={onGenerate}
        disabled={isGenerating || !config.prompt.trim()}
        className={`w-full py-4 mt-2 rounded-lg font-bold text-white uppercase tracking-widest transition-all relative overflow-hidden group ${
            isGenerating || !config.prompt.trim() 
            ? 'bg-gray-700 cursor-not-allowed opacity-50' 
            : 'bg-gradient-to-r from-cyber-primary to-orange-600 hover:shadow-[0_0_20px_rgba(255,153,0,0.4)]'
        }`}
      >
        <span className="relative z-10 flex items-center justify-center space-x-2">
            {isGenerating ? (
                <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Processing...</span>
                </>
            ) : (
                <>
                    <Wand2 className="w-5 h-5" />
                    <span>Initiate Generation</span>
                </>
            )}
        </span>
      </button>
    </div>
  );
};

export default Controls;