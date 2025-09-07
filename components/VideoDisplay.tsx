import React, { useState, useEffect } from 'react';
import type { VideoDisplayProps } from '../types';

const videoGenerationMessages = [
    "AI is directing your short film...",
    "Rendering the first scene...",
    "Adding special effects and transitions...",
    "Composing the perfect shot...",
    "Finalizing the video edit...",
    "This can take a few minutes, please wait...",
];

const VideoDisplay: React.FC<VideoDisplayProps> = ({ videoUrl, isGeneratingVideo, videoError }) => {
    const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

    useEffect(() => {
        if (isGeneratingVideo) {
            const intervalId = setInterval(() => {
                setCurrentMessageIndex((prevIndex) => (prevIndex + 1) % videoGenerationMessages.length);
            }, 3000); // Change message every 3 seconds

            return () => clearInterval(intervalId);
        }
    }, [isGeneratingVideo]);
    
    if (!isGeneratingVideo && !videoUrl && !videoError) {
        return null; // Don't render anything if there's no activity
    }

    return (
        <div className="mt-8 bg-slate-800/60 p-6 rounded-2xl shadow-2xl border border-slate-700">
            <h2 className="text-xl font-semibold text-slate-200 mb-4">Video Preview</h2>
            
            {isGeneratingVideo && (
                <div className="flex flex-col justify-center items-center space-y-4 p-8 bg-slate-900/70 rounded-lg border border-slate-700">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
                    <p className="text-slate-400 text-lg text-center">{videoGenerationMessages[currentMessageIndex]}</p>
                </div>
            )}

            {videoError && (
                 <div className="bg-red-900/50 border border-red-700 text-red-200 p-4 rounded-lg">
                    <p className="font-bold">Video Generation Failed:</p>
                    <p>{videoError}</p>
                </div>
            )}

            {videoUrl && !isGeneratingVideo && (
                <div className="bg-slate-900/70 rounded-lg border border-slate-700 overflow-hidden">
                    <video
                        src={videoUrl}
                        controls
                        className="w-full h-auto"
                        onEnded={() => {
                            // Revoke object URL on end to free up memory
                             if (videoUrl.startsWith('blob:')) {
                                URL.revokeObjectURL(videoUrl);
                            }
                        }}
                    >
                        Your browser does not support the video tag.
                    </video>
                </div>
            )}
        </div>
    );
};

export default VideoDisplay;
