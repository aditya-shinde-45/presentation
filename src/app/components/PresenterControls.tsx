import { Eye, EyeOff, Maximize, Download } from 'lucide-react';

interface PresenterControlsProps {
  showNotes: boolean;
  onToggleNotes: () => void;
}

export function PresenterControls({ showNotes, onToggleNotes }: PresenterControlsProps) {
  const handleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      // Fullscreen API may be blocked by permissions policy or browser security
      console.warn('Fullscreen not available:', error);
    }
  };

  return (
    <div className="fixed top-4 right-4 flex items-center gap-2 z-50">
      {/* Toggle speaker notes */}
      <button
        onClick={onToggleNotes}
        className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-lg hover:shadow-xl transition-all"
        title={showNotes ? 'Hide speaker notes' : 'Show speaker notes'}
      >
        {showNotes ? (
          <>
            <EyeOff className="w-4 h-4 text-[#1F7A6B]" />
            <span className="text-sm text-[#1A1A1A]">Hide Notes</span>
          </>
        ) : (
          <>
            <Eye className="w-4 h-4 text-[#1F7A6B]" />
            <span className="text-sm text-[#1A1A1A]">Show Notes</span>
          </>
        )}
      </button>

      {/* Fullscreen toggle */}
      <button
        onClick={handleFullscreen}
        className="flex items-center justify-center w-10 h-10 bg-white rounded-full shadow-lg hover:shadow-xl transition-all"
        title="Toggle fullscreen"
      >
        <Maximize className="w-4 h-4 text-[#1F7A6B]" />
      </button>
    </div>
  );
}