
import os
from dotenv import load_dotenv

load_dotenv()

USER_ID = os.getenv("USER_ID", "rk1")

OLLAMA_URL = os.getenv("OLLAMA_URL", "http://localhost:11434")

CHAT_MODEL = os.getenv("CHAT_MODEL", "qwen2.5:3b")
EMBED_MODEL = os.getenv("EMBED_MODEL", "qwen3-embedding:latest")

QDRANT_HOST = os.getenv("QDRANT_HOST", "localhost")
QDRANT_PORT = int(os.getenv("QDRANT_PORT", "6333"))

COLLECTION_NAME = os.getenv("COLLECTION_NAME", "ravi_ai_memory")
