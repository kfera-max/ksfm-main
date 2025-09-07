# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

StoryShot AI is a web application that generates YouTube Shorts scripts and videos using Google's Gemini AI. It creates compelling video scripts with scene-by-scene breakdowns, supporting multiple languages and story structures, with optional video generation capabilities.

## Tech Stack

- **Frontend**: React 19 with TypeScript
- **Build Tool**: Vite
- **AI Services**: 
  - Google Gemini AI (@google/generative-ai) for script generation
  - Google Veo AI (@google/genai) for video generation attempts
- **Styling**: Inline Tailwind CSS classes (no config file)
- **Path Aliases**: `@/` maps to project root

## Development Commands

```bash
# Install dependencies
npm install

# Run development server (opens on port 3000)
npm run dev

# Build for production
npm run build

# Preview production build  
npm run preview
```

## Environment Configuration

Create `.env.local` file with:
```
GEMINI_API_KEY=your_gemini_api_key_here
```

The Vite configuration maps this to both `process.env.API_KEY` and `process.env.GEMINI_API_KEY` for use throughout the application.

## Architecture

### Core Service Layer

**`lib/StoryShot.ts`**
- Main AI service class encapsulating all Gemini interactions
- `generateScript()`: Creates 8-second segment-based scripts with language and structure options
- `generateVideo()`: Attempts Veo API video generation with fallback to detailed storyboards
- Supports 10 story structures (hook-to-end, dramatic twist, emotional journey, etc.)
- Supports 8 languages (Korean, English, Japanese, Chinese, Spanish, French, German, Russian)

**`services/geminiService.ts`**
- Wrapper service exposing StoryShot functionality to components
- Handles API key validation and error states
- Provides `generateStoryScript()` and `generateVideoFromScript()` methods

### Video Length & Segmentation System

All videos are composed of 8-second segments:
- **8s video**: 1 segment
- **16s video**: 2 seamlessly connected segments  
- **24s video**: 3 seamlessly connected segments

Each segment maintains:
- Character consistency across the entire story
- Smooth narrative transitions between segments
- Scene continuity with logical progression

### Component Structure

**Core Components:**
- `App.tsx`: Main orchestrator managing script/video generation state
- `SeamlessVideoDisplay.tsx`: Complex component handling multi-segment video display with storyboard visualization
- `StoryInputForm.tsx`: User input for topic, video length, language, and story structure selection
- `ScriptDisplay.tsx`: Renders generated scripts with copy functionality
- `SaveOptions.tsx`: Handles saving scripts and videos

### Type System

All types defined in `types/index.ts`:
- `VideoLength`: Enum for 8s, 16s, 24s durations
- `StoryLanguage`: Enum for 8 supported languages
- `StoryStructure`: Enum for 10 story structure templates
- `VideoSegment`: Interface for segment data including transitions

### Video Generation Flow

1. **Script Generation**: Gemini generates scene-by-scene scripts in chosen language/structure
2. **Segment Parsing**: Scripts parsed into 8-second segments with transitions
3. **Video Generation** (per segment):
   - Primary: Attempts Veo API generation (currently in preview)
   - Fallback: Generates detailed storyboard with AI image prompts
   - Returns encoded storyboard data or placeholder
4. **Display**: SeamlessVideoDisplay renders storyboards with frame-by-frame visualization

### Storyboard System

When Veo API is unavailable, the system generates rich storyboards with:
- 4 keyframes per 8-second segment (one every 2 seconds)
- Detailed image generation prompts for each frame
- Color palettes, lighting descriptions, and motion notes
- Transition descriptions between frames
- Sound effect annotations

The storyboard data is encoded as base64 JSON and displayed with an interactive UI showing frame details on hover.

## Key Implementation Patterns

### Multi-Language Support
All content generation respects the selected language, with prompts and outputs fully localized. Language-specific examples are provided in the prompt templates.

### Seamless Segment Transitions
Scripts explicitly include transition text between segments to ensure narrative flow. The system validates character consistency and scene continuity across segments.

### Error Handling
- Graceful API key validation with user-friendly messages
- Fallback strategies for video generation failures
- Detailed error reporting in UI components

### Performance Optimizations
- Lazy segment generation (on-demand)
- Code splitting for React and Gemini libraries
- Source maps enabled for debugging