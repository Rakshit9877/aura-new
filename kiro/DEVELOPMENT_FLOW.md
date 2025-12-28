# Development Flow - A.U.R.A

## 🗓️ Development Timeline

### Phase 1: Foundation (Day 1)
**Goal**: Set up project structure and core infrastructure

**Tasks Completed**:
- [x] Initialize React client with Vite
- [x] Set up Node.js/Express backend
- [x] Configure MongoDB Atlas connection
- [x] Implement Auth0 authentication
- [x] Create basic UI components

**Kiro Usage**: 
- Project scaffolding decisions
- Technology stack selection
- Folder structure planning

---

### Phase 2: AI Integration (Day 1-2)
**Goal**: Implement conversational AI interviewer

**Tasks Completed**:
- [x] Integrate OpenRouter API
- [x] Design interviewer system prompt
- [x] Implement conversation state management
- [x] Add Socket.IO for real-time communication

**Kiro Usage**:
- Prompt engineering iterations
- API integration patterns
- Error handling strategies

---

### Phase 3: Voice Features (Day 2)
**Goal**: Add speech-to-text and text-to-speech

**Tasks Completed**:
- [x] Integrate Groq Whisper for STT
- [x] Integrate ElevenLabs for TTS
- [x] Implement browser audio recording
- [x] Handle audio streaming and playback

**Kiro Usage**:
- Audio processing flow design
- Latency optimization planning
- Browser compatibility research

---

### Phase 4: ML Services (Day 2-3)
**Goal**: Build perception and decision layers

**Tasks Completed**:
- [x] Create FastAPI perception service
- [x] Implement text feature extraction
- [x] Build audio analysis pipeline
- [x] Create ML decision layer for scoring
- [x] Train scoring models on synthetic data

**Kiro Usage**:
- Feature contract definition
- ML pipeline architecture
- Model training strategy

---

### Phase 5: Frontend Polish (Day 3)
**Goal**: Complete UI/UX implementation

**Tasks Completed**:
- [x] Interview session page
- [x] Real-time chat interface
- [x] Video preview with MediaPipe
- [x] Results and feedback display
- [x] Session history page

**Kiro Usage**:
- Component structure planning
- State management decisions
- Responsive design approach

---

### Phase 6: Deployment (Day 3)
**Goal**: Deploy all services to production

**Tasks Completed**:
- [x] Deploy client to Netlify (via Kiro Powers)
- [x] Deploy backend to Render
- [x] Deploy ML service to Render
- [x] Configure environment variables
- [x] Update CORS and API URLs

**Kiro Usage**:
- Deployment configuration with Kiro Powers
- Environment variable management
- Production checklist

---

## 🔧 Technical Decisions Made with Kiro

### Decision 1: Microservices vs Monolith
**Context**: How to structure the backend?
**Decision**: Microservices (Server + ML Decision + Perception)
**Rationale**: 
- Independent scaling
- Technology flexibility (Node.js + Python)
- Easier maintenance

### Decision 2: Browser-based Video Analysis
**Context**: Where to run video analysis?
**Decision**: Client-side with MediaPipe
**Rationale**:
- Reduces server load
- Lower latency
- Privacy (video stays on device)

### Decision 3: Deterministic Scoring
**Context**: How to ensure fair scoring?
**Decision**: Pure ML models, no LLM in scoring
**Rationale**:
- Reproducible results
- Faster inference
- No API cost per score

---

## 📈 Iteration Log

| Date | Change | Reason |
|------|--------|--------|
| Day 1 | Switched from OpenAI to OpenRouter | Cost optimization, model flexibility |
| Day 2 | Added Groq for STT | Faster than OpenAI Whisper API |
| Day 2 | Moved video analysis to browser | Server couldn't handle video processing |
| Day 3 | Simplified perception layer | Focus on core metrics first |
| Day 3 | Used Kiro Powers for Netlify | Streamlined deployment process |
