// Main library exports for StoryShot module
export { StoryShot, createStoryShot } from './StoryShot';
export type { StoryShotConfig, StoryShotScript } from './StoryShot';
export { StoryShotWidget } from './StoryShotWidget';
export type { StoryShotWidgetProps } from './StoryShotWidget';

// Re-export types
export { VideoLength } from '../types';
export type { 
  StoryInputFormProps,
  ScriptDisplayProps,
  VideoDisplayProps,
  LayoutProps 
} from '../types';

// Re-export components for individual use
export { default as StoryInputForm } from '../components/StoryInputForm';
export { default as ScriptDisplay } from '../components/ScriptDisplay';
export { default as VideoDisplay } from '../components/VideoDisplay';
export { default as LoadingSpinner } from '../components/LoadingSpinner';
export { default as Layout } from '../components/Layout';