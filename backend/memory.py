import ollama
from mem0 import Memory

from config import (
    USER_ID,
    OLLAMA_URL,
    CHAT_MODEL,
    EMBED_MODEL,
    QDRANT_HOST,
    QDRANT_PORT,
    COLLECTION_NAME
)

client = ollama.Client(host=OLLAMA_URL)

dims = len(
    client.embed(
        model=EMBED_MODEL,
        input="test"
    ).embeddings[0]
)

config = {
    "version": "v1.1",
    "vector_store": {
        "provider": "qdrant",
        "config": {
            "collection_name": COLLECTION_NAME,
            "host": QDRANT_HOST,
            "port": QDRANT_PORT,
            "embedding_model_dims": dims
        }
    },
    "llm": {
        "provider": "ollama",
        "config": {
            "model": CHAT_MODEL,
            "temperature": 0,
            "ollama_base_url": OLLAMA_URL
        }
    },
    "embedder": {
        "provider": "ollama",
        "config": {
            "model": EMBED_MODEL,
            "ollama_base_url": OLLAMA_URL
        }
    }
}

memory = Memory.from_config(config)


def get_memories(query: str):
    result = memory.search(
        query,
        filters={"user_id": USER_ID}
    )

    return [
        item["memory"]
        for item in result.get("results", [])
        if item.get("memory")
    ]
