# System Architecture - A.U.R.A

## 🏗️ High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT (React)                          │
│                    Netlify CDN Deployment                       │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐ │
│  │   Auth0     │  │  WebSocket  │  │  MediaPipe (Browser)    │ │
│  │   Login     │  │   Client    │  │  - Face Detection       │ │
│  └─────────────┘  └─────────────┘  │  - Eye Contact Tracking │ │
│                                     └─────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND SERVER (Node.js)                     │
│                      Render Deployment                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐ │
│  │  Express    │  │  Socket.IO  │  │  External APIs          │ │
│  │  REST API   │  │  Real-time  │  │  - OpenRouter (LLM)     │ │
│  └─────────────┘  └─────────────┘  │  - Groq (Whisper STT)   │ │
│                                     │  - ElevenLabs (TTS)     │ │
│  ┌─────────────┐  ┌─────────────┐  └─────────────────────────┘ │
│  │  MongoDB    │  │  Auth0 JWT  │                               │
│  │  Atlas      │  │  Validation │                               │
│  └─────────────┘  └─────────────┘                               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    ML SERVICES (Python/FastAPI)                 │
│                       Render Deployment                         │
│  ┌──────────────────────────┐  ┌──────────────────────────────┐│
│  │    PERCEPTION LAYER      │  │      DECISION LAYER          ││
│  │  - Text Analysis         │  │  - Confidence Scoring        ││
│  │  - Audio Processing      │  │  - Clarity Scoring           ││
│  │  - Sentiment Detection   │  │  - Empathy Scoring           ││
│  │  - Feature Extraction    │  │  - Communication Score       ││
│  └──────────────────────────┘  └──────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## 📦 Service Breakdown

### 1. Client (React + Vite)
- **Purpose**: User interface for interview sessions
- **Key Technologies**: React 18, TailwindCSS, Socket.IO Client, MediaPipe
- **Deployment**: Netlify CDN
- **Features**:
  - Real-time video preview with face detection
  - Voice recording and playback
  - Chat interface with AI interviewer
  - Session management and history

### 2. Backend Server (Node.js + Express)
- **Purpose**: API gateway, session orchestration, AI integration
- **Key Technologies**: Express, Socket.IO, Mongoose, JWT
- **Deployment**: Render Web Service
- **Responsibilities**:
  - User authentication (Auth0)
  - Session state management
  - AI interviewer conversation flow
  - Speech-to-text and text-to-speech orchestration
  - ML service coordination

### 3. ML Decision Layer (Python + FastAPI)
- **Purpose**: Objective skill scoring
- **Key Technologies**: FastAPI, scikit-learn, NumPy
- **Deployment**: Render Web Service
- **Characteristics**:
  - Stateless and deterministic
  - No LLM calls (pure ML inference)
  - ~10ms response time

### 4. Perception Layer (Python + FastAPI)
- **Purpose**: Feature extraction from multimodal inputs
- **Key Technologies**: FastAPI, PyTorch, Transformers, librosa
- **Features**:
  - Text: Semantic relevance, sentiment, linguistic patterns
  - Audio: Speech rate, pitch, energy, emotion detection
  - Video: Gaze tracking, facial expressions

## 🔄 Data Flow

```
User speaks → Audio captured → Whisper STT → Text
                                    ↓
                            AI generates response
                                    ↓
                            ElevenLabs TTS → Audio playback
                                    ↓
                         Session ends → Perception analysis
                                    ↓
                         Decision Layer → Scores + Feedback
```

## 🔐 Security Architecture

- Auth0 for authentication (OAuth 2.0 / OIDC)
- JWT validation on all protected routes
- Environment variables for secrets (never in code)
- CORS configured for specific origins
- HTTPS enforced in production
