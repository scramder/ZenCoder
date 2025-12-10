import React, { useState } from 'react';
import Layout from './components/Layout';
import Controls from './components/Controls';
import ResultViewer from './components/ResultViewer';
import { INITIAL_CONFIG } from './constants';
import { GenerationConfig } from './types';
import { generateImage } from './services/geminiService';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [config, setConfig] = useState<GenerationConfig>(INITIAL_CONFIG);
  const [imageData, setImageData] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    setImageData(null); // Clear previous image to show loading state prominently

    try {
      const result = await generateImage(config);
      setImageData(result);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred during generation.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Layout>
        {/* Error Notification */}
        {error && (
            <div className="mb-6 bg-red-900/20 border border-red-500/50 p-4 rounded-lg flex items-center space-x-3 text-red-200 animate-pulse">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm font-medium">{error}</span>
            </div>
        )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Panel: Controls */}
        <div className="lg:col-span-5 xl:col-span-4">
          <Controls 
            config={config} 
            onChange={setConfig} 
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
          />
          
          {/* Aesthetic Filler / Info */}
          <div className="mt-6 p-4 rounded-lg border border-cyber-border/50 bg-cyber-dark/30 text-xs text-gray-500 font-mono">
            <div className="flex justify-between mb-2">
                <span>CPU_LOAD</span>
                <span className="text-cyber-primary">12%</span>
            </div>
             <div className="flex justify-between mb-2">
                <span>MEM_ALLOC</span>
                <span className="text-cyber-secondary">3.4GB</span>
            </div>
            <div className="flex justify-between">
                <span>NET_STATUS</span>
                <span className="text-green-500">CONNECTED</span>
            </div>
          </div>
        </div>

        {/* Right Panel: Visualization */}
        <div className="lg:col-span-7 xl:col-span-8 min-h-[600px]">
          <ResultViewer 
            imageData={imageData} 
            isLoading={isGenerating} 
          />
        </div>
      </div>
    </Layout>
  );
};

export default App;