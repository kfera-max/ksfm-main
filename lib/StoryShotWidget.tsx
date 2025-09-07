import React, { useState, useCallback } from 'react';
import { StoryShot } from './StoryShot';
import { VideoLength } from '../types';
import StoryInputForm from '../components/StoryInputForm';
import ScriptDisplay from '../components/ScriptDisplay';
import LoadingSpinner from '../components/LoadingSpinner';
import VideoDisplay from '../components/VideoDisplay';

export interface StoryShotWidgetProps {
  apiKey: string;
  onScriptGenerated?: (script: string) => void;
  onVideoGenerated?: (videoUrl: string) => void;
  theme?: 'light' | 'dark';
  className?: string;
}

/**
 * Standalone StoryShot widget that can be embedded in any React application
 */
export const StoryShotWidget: React.FC<StoryShotWidgetProps> = ({
  apiKey,
  onScriptGenerated,
  onVideoGenerated,
  theme = 'dark',
  className = ''
}) => {
  const [script, setScript] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isGeneratingVideo, setIsGeneratingVideo] = useState<boolean>(false);
  const [videoError, setVideoError] = useState<string | null>(null);

  const storyShot = React.useMemo(() => {
    return new StoryShot({ apiKey });
  }, [apiKey]);

  const handleGenerateScript = useCallback(async (topic: string, length: VideoLength) => {
    setIsLoading(true);
    setScript('');
    setError('');
    setVideoUrl(null);
    setVideoError(null);
    
    try {
      const generatedScript = await storyShot.generateScript(topic, length);
      if(generatedScript.startsWith('Error:')) {
        setError(generatedScript);
        setScript('');
      } else {
        setScript(generatedScript);
        onScriptGenerated?.(generatedScript);
      }
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Failed to generate script: ${errorMessage}`);
      setScript('');
    } finally {
      setIsLoading(false);
    }
  }, [storyShot, onScriptGenerated]);

  const handleGenerateVideo = useCallback(async () => {
    if (!script) {
      setVideoError("Cannot generate a video without a script.");
      return;
    }
    
    setIsGeneratingVideo(true);
    setVideoUrl(null);
    setVideoError(null);

    try {
      const url = await storyShot.generateVideo(script);
      setVideoUrl(url);
      onVideoGenerated?.(url);
    } catch(e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setVideoError(errorMessage);
    } finally {
      setIsGeneratingVideo(false);
    }
  }, [script, storyShot, onVideoGenerated]);

  const WelcomeMessage = () => (
    <div className="mt-8 text-center bg-slate-800/40 p-8 rounded-2xl border border-slate-700">
      <h2 className="text-2xl font-bold text-slate-100 mb-2">Welcome to StoryShot AI</h2>
      <p className="text-slate-400 max-w-2xl mx-auto">
        Simply enter a topic for your video, choose a desired length, and let our AI craft a compelling YouTube Shorts script for you in seconds.
      </p>
    </div>
  );

  return (
    <div className={`storyshot-widget ${theme} ${className}`}>
      <div className="max-w-4xl mx-auto">
        <StoryInputForm onGenerate={handleGenerateScript} isLoading={isLoading} />
        
        {error && (
          <div className="mt-8 bg-red-900/50 border border-red-700 text-red-200 p-4 rounded-lg">
            <p className="font-bold">An error occurred:</p>
            <p>{error}</p>
          </div>
        )}

        {isLoading && <LoadingSpinner />}

        {!isLoading && !error && script && (
          <ScriptDisplay 
            script={script} 
            onGenerateVideo={handleGenerateVideo}
            isGeneratingVideo={isGeneratingVideo}
          />
        )}

        <VideoDisplay 
          videoUrl={videoUrl}
          isGeneratingVideo={isGeneratingVideo}
          videoError={videoError}
        />

        {!isLoading && !error && !script && <WelcomeMessage />}
      </div>
    </div>
  );
};

export default StoryShotWidget;