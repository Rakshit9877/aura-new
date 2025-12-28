# Deployment Guide - A.U.R.A

## 🌐 Production URLs

| Service | URL | Platform |
|---------|-----|----------|
| Frontend | https://aura-emotion-client.netlify.app | Netlify |
| Backend API | https://aura-server-f2jk.onrender.com | Render |
| ML Service | (Render) | Render |

---

## 🚀 Deployment Process

### Frontend (Netlify) - Using Kiro Powers

Kiro Powers made Netlify deployment seamless:

```bash
# Activated Netlify deployment power in Kiro
# Created netlify.toml configuration
# Deployed with single command

netlify deploy --prod --dir=dist
```

**Configuration** (`client/netlify.toml`):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

**Environment Variables** (`.env.production`):
```
VITE_API_URL=https://aura-server-f2jk.onrender.com/api
VITE_SOCKET_URL=https://aura-server-f2jk.onrender.com
VITE_AUTH0_DOMAIN=dev-ftau7lxxt78y6kwc.us.auth0.com
VITE_AUTH0_CLIENT_ID=Kl1Gbu0FrS4W5BW61UEmy9b8BvKT5mh6
VITE_AUTH0_AUDIENCE=https://my-api
```

---

### Backend (Render)

**Service Configuration**:
| Setting | Value |
|---------|-------|
| Name | aura-server |
| Root Directory | server |
| Runtime | Node |
| Build Command | npm install |
| Start Command | npm start |

**Environment Variables**:
- `NODE_ENV`: production
- `PORT`: 10000
- `MONGODB_URI`: MongoDB Atlas connection string
- `JWT_SECRET`: Authentication secret
- `OPENROUTER_API_KEY`: LLM API key
- `GROQ_API_KEY`: Whisper STT key
- `ELEVENLABS_API_KEY`: TTS API key
- `CLIENT_URL`: Netlify frontend URL

---

### ML Service (Render)

**Service Configuration**:
| Setting | Value |
|---------|-------|
| Name | aura-ml |
| Root Directory | ml-service |
| Runtime | Python |
| Build Command | pip install -r requirements.txt |
| Start Command | uvicorn app.main:app --host 0.0.0.0 --port $PORT |

---

## 🔧 Infrastructure as Code

Created `render.yaml` for reproducible deployments:

```yaml
services:
  - type: web
    name: aura-server
    runtime: node
    rootDir: server
    buildCommand: npm install
    startCommand: npm start
    
  - type: web
    name: aura-ml
    runtime: python
    rootDir: ml-service
    buildCommand: pip install -r requirements.txt
    startCommand: uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

---

## ✅ Deployment Checklist

- [x] Frontend deployed to Netlify
- [x] Backend deployed to Render
- [x] ML service deployed to Render
- [x] Environment variables configured
- [x] CORS settings updated
- [x] Auth0 callback URLs configured
- [x] Health checks passing
- [x] SSL/HTTPS enabled (automatic)

---

## 🔍 Monitoring

**Health Check Endpoints**:
- Backend: `GET /health`
- ML Service: `GET /health`

**Logs**:
- Netlify: Dashboard → Deploys → Deploy logs
- Render: Dashboard → Service → Logs

---

## 💡 Kiro Powers Usage

The **Netlify Deployment Power** in Kiro was used to:

1. Install and configure Netlify CLI
2. Create `netlify.toml` configuration
3. Link project to Netlify account
4. Deploy to production with proper build settings

This streamlined what would typically be a multi-step manual process into a guided, automated workflow.
