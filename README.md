# Ravi AI — Personal Portfolio Assistant

A locally powered AI chatbot that makes exploring my portfolio interactive. Built with **FastAPI, React, Ollama, Mem0, and Qdrant**, Ravi AI answers questions about my background, technical skills, projects, and experience through a conversational interface.

Rather than relying entirely on an LLM's general knowledge, the assistant uses a dedicated personal knowledge base as its primary source of information, supplemented by Mem0-based memory retrieval.

## Overview

Ravi AI combines local language model inference, retrieval-based memory, and persistent conversation storage to provide a personalized portfolio experience.

**Key Features**

- **Conversational Interface:** Interact with my portfolio through a simple chat interface.
- **Local LLM Inference:** Generate responses using Qwen 2.5 3B through Ollama.
- **Personal Knowledge Base:** Use structured Markdown content as the primary source for portfolio-related answers.
- **Long-Term Memory:** Retrieve relevant information using Mem0 and Qdrant.
- **Conversation Persistence:** Store chat messages and conversation history in SQLite.
- **REST API:** Handle frontend communication through FastAPI.
- **Containerized Infrastructure:** Run Ollama and Qdrant using Docker Compose.

## Architecture

```text
                       User
                        |
                        v
                React Frontend
                (Vite + Tailwind)
                        |
                        v
                  FastAPI Backend
                        |
                        v
                    Chat Logic
                        |
             +----------+----------+
             |                     |
             v                     v
       Personal Context          Mem0
       (Markdown File)             |
             |                     v
             |                  Qdrant
             |                     |
             |                     v
             |              Retrieved Memories
             |                     |
             +----------+----------+
                        |
                        v
                     Ollama
                        |
                        v
                   Qwen 2.5 3B
                        |
                        v
                  Generated Response
                        |
              +---------+---------+
              |                   |
              v                   v
         React Frontend       SQLite
                              (History)
```

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite |
| Styling | Tailwind CSS |
| Backend | Python, FastAPI |
| Language Model | Qwen 2.5 3B |
| Model Runtime | Ollama |
| Memory Framework | Mem0 |
| Vector Database | Qdrant |
| Embedding Model | Qwen3 Embedding |
| Conversation Storage | SQLite |
| Infrastructure | Docker Compose |

## Project Structure

```text
ravi-ai/
│
├── backend/
│   ├── main.py
│   ├── config.py
│   ├── chat.py
│   ├── memory.py
│   ├── database.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   │   └── img.png
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── knowledge/
│   └── personal_context.md
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

**Privacy note:** `knowledge/personal_context.md` and `frontend/public/img.png` are personal files and are intentionally excluded from the public Git repository.

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Python 3.10+
- Node.js and npm
- Docker Desktop
- Git

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/ravi-ai.git

cd ravi-ai
```

Replace `YOUR_USERNAME` with your GitHub username.

### 2. Start infrastructure

Ravi AI uses Docker Compose to run Ollama and Qdrant.

Start the containers:

```bash
docker compose up -d
```

Download the required models inside the Ollama container:

```bash
docker exec -it ravi-ai-ollama ollama pull qwen2.5:3b

docker exec -it ravi-ai-ollama ollama pull qwen3-embedding:latest
```

Verify that both models are available:

```bash
docker exec -it ravi-ai-ollama ollama list
```

**Service endpoints**

| Service | Address |
|---|---|
| Ollama | `http://localhost:11434` |
| Qdrant | `http://localhost:6333` |

### 3. Configure personal information

Create the following file:

```text
knowledge/personal_context.md
```

Add your portfolio information, including:

- Personal introduction
- Education and academic background
- Technical skills
- Projects and their technical implementations
- Achievements and experience

This Markdown file acts as the primary knowledge source for portfolio-related questions.

The file is intentionally excluded from GitHub. You must provide your own copy when setting up the project.

### 4. Set up the backend

Navigate to the backend directory:

```bash
cd backend
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

The backend will be available at:

```text
http://localhost:8000
```

Interactive API documentation:

```text
http://localhost:8000/docs
```

### 5. Set up the frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

## API Reference

The FastAPI backend exposes the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Check backend status |
| `POST` | `/chat` | Send a message and receive an AI response |
| `GET` | `/history/{conversation_id}` | Retrieve conversation history |

### Chat Endpoint

**Request**

```http
POST /chat
Content-Type: application/json
```

```json
{
  "message": "Tell me about your projects",
  "conversation_id": null
}
```

The `conversation_id` is optional. If omitted, the backend generates a new conversation ID.

**Response**

```json
{
  "response": "Here is an overview of my projects...",
  "conversation_id": "generated-conversation-id"
}
```

Reuse the returned conversation ID to associate subsequent messages with the same conversation.

## Configuration

The backend supports the following environment-based configuration values:

| Variable | Default |
|---|---|
| `USER_ID` | `rk1` |
| `OLLAMA_URL` | `http://localhost:11434` |
| `CHAT_MODEL` | `qwen2.5:3b` |
| `EMBED_MODEL` | `qwen3-embedding:latest` |
| `QDRANT_HOST` | `localhost` |
| `QDRANT_PORT` | `6333` |
| `COLLECTION_NAME` | `ravi_ai_memory` |

These values are defined in `backend/config.py` and can be overridden through environment variables.

## Data Storage

Ravi AI uses separate storage systems for different responsibilities:

| Component | Responsibility |
|---|---|
| Qdrant | Vector storage for Mem0 memories |
| SQLite | Persistent conversation history |
| Markdown | Primary portfolio knowledge source |
| Ollama | Local language model and embedding inference |

The Qdrant collection is named `ravi_ai_memory` to keep this project's memory storage separate from other experiments.

## Privacy

The project is designed around local infrastructure.

- Language model inference runs through a locally hosted Ollama instance.
- Vector memory is stored in a locally hosted Qdrant instance.
- Conversation history is stored in a local SQLite database.
- Personal portfolio information is maintained in a separate Markdown file.

The following files and directories are excluded from version control:

- `knowledge/` — personal portfolio information.
- `frontend/public/img.png` — personal profile image.
- `.env` — environment variables and secrets.
- `*.db` — local SQLite databases.
- Python environments and Node.js dependencies.

**Note:** Local deployment does not automatically guarantee complete privacy. Review the configuration and any external integrations before deploying or sharing an instance.

## Current Scope

Ravi AI currently focuses on providing a lightweight conversational interface for portfolio exploration.

The implementation prioritizes:

- Accurate portfolio-grounded responses.
- Local language model inference.
- Context-aware memory retrieval.
- Persistent conversation history.
- A simple and maintainable application architecture.

## Future Improvements

Potential areas for further development include:

- Improved conversation context handling.
- More efficient knowledge retrieval.
- Streaming responses.
- Production deployment and security hardening.
- Improved memory management.

## Author

**Ravi Kumar**


- [LinkedIn](https://www.linkedin.com/in/ravi-kumar-31b205329/)