import React, { useState, useEffect } from 'react';
import type { ScriptDisplayProps } from '../types';

const ScriptDisplay: React.FC<ScriptDisplayProps> = ({ script, onGenerateVideo, isGeneratingVideo }) => {
  const [copyButtonText, setCopyButtonText] = useState('Copy Script');

  useEffect(() => {
    if (script) {
      setCopyButtonText('Copy Script');
    }
  }, [script]);

  const handleCopy = () => {
    navigator.clipboard.writeText(script).then(() => {
      setCopyButtonText('Copied!');
      setTimeout(() => setCopyButtonText('Copy Script'), 2000);
    }).catch(err => {
      console.error('Failed to copy script: ', err);
      setCopyButtonText('Failed to copy');
    });
  };

  return (
    <div className="mt-8 bg-slate-800/60 p-6 rounded-2xl shadow-2xl border border-slate-700 relative">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
        <h2 className="text-xl font-semibold text-slate-200">Generated Script</h2>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleCopy}
            className="bg-slate-700 hover:bg-slate-600 text-slate-300 font-semibold py-2 px-4 rounded-lg transition duration-200 text-sm flex items-center space-x-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            <span>{copyButtonText}</span>
          </button>
           <button
            onClick={onGenerateVideo}
            disabled={isGeneratingVideo}
            className="flex justify-center items-center py-2 px-4 border border-transparent rounded-lg shadow-md text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 focus:ring-offset-slate-900 disabled:bg-slate-600 disabled:cursor-not-allowed transition duration-300 ease-in-out"
          >
            {isGeneratingVideo ? (
              <>
                 <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating Video...
              </>
            ) : (
                '🎬 Generate Video'
            )}
          </button>
        </div>
      </div>
      <pre className="bg-slate-900/70 p-4 rounded-lg text-slate-300 whitespace-pre-wrap font-mono text-sm leading-relaxed max-h-[60vh] overflow-y-auto border border-slate-700">
        {script}
      </pre>
    </div>
  );
};

export default ScriptDisplay;
