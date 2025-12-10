import React from 'react';
import { Download, ExternalLink, ImageIcon, Maximize2 } from 'lucide-react';

interface ResultViewerProps {
  imageData: string | null;
  isLoading: boolean;
}

const ResultViewer: React.FC<ResultViewerProps> = ({ imageData, isLoading }) => {
  const handleDownload = () => {
    if (imageData) {
      const link = document.createElement('a');
      link.href = imageData;
      link.download = `zencoder-art-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="h-full min-h-[500px] flex flex-col bg-cyber-panel border border-cyber-border rounded-xl shadow-2xl relative overflow-hidden group">
        {/* Header */}
        <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center z-20 bg-gradient-to-b from-black/60 to-transparent">
             <div className="flex items-center space-x-2 text-cyber-secondary">
                <ImageIcon className="w-5 h-5" />
                <h2 className="font-mono text-sm uppercase tracking-wider">Output Stream</h2>
            </div>
            {imageData && (
                <button 
                    onClick={handleDownload}
                    className="p-2 bg-black/40 hover:bg-cyber-primary/20 text-white rounded-full backdrop-blur-md transition-colors border border-white/10 hover:border-cyber-primary"
                    title="Download Asset"
                >
                    <Download className="w-4 h-4" />
                </button>
            )}
        </div>

      <div className="flex-1 flex items-center justify-center p-1 relative">
        {isLoading ? (
          <div className="flex flex-col items-center space-y-4">
             {/* Cyberpunk Loading Animation */}
             <div className="relative w-24 h-24">
                <div className="absolute inset-0 border-t-4 border-cyber-primary rounded-full animate-spin" />
                <div className="absolute inset-2 border-r-4 border-cyber-secondary rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
                <div className="absolute inset-4 border-b-4 border-cyber-accent rounded-full animate-spin" style={{ animationDuration: '0.8s' }} />
             </div>
             <p className="font-mono text-cyber-primary animate-pulse text-sm">RENDERING ASSETS...</p>
          </div>
        ) : imageData ? (
          <div className="relative w-full h-full flex items-center justify-center bg-black/50 rounded-lg overflow-hidden border border-cyber-border/30">
            <img 
                src={imageData} 
                alt="Generated Art" 
                className="max-w-full max-h-full object-contain shadow-2xl"
            />
            
            {/* Overlay Grid Effect */}
             <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[size:100%_4px] pointer-events-none opacity-10 mix-blend-overlay" />
          </div>
        ) : (
          <div className="text-center text-gray-500 space-y-4 max-w-sm">
             <div className="w-20 h-20 mx-auto rounded-full bg-cyber-dark border border-cyber-border flex items-center justify-center">
                <ImageIcon className="w-8 h-8 opacity-20" />
             </div>
             <div>
                <p className="font-mono text-sm uppercase tracking-wider mb-2">Awaiting Input</p>
                <p className="text-xs opacity-60">Configure parameters and initiate sequence to visualize data.</p>
             </div>
          </div>
        )}
      </div>
      
      {/* Decorative corners */}
      <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-cyber-secondary/30 rounded-br-lg pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-cyber-primary/30 rounded-bl-lg pointer-events-none" />
    </div>
  );
};

export default ResultViewer;