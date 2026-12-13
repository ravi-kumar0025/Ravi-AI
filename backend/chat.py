
import ollama

from config import OLLAMA_URL, CHAT_MODEL
from memory import get_memories

client = ollama.Client(host=OLLAMA_URL)


def chatting(message: str):

    memories = get_memories(message)

    context = "\n".join(
        f"- {item}" for item in memories
    )

    system = f"""
        You are a personal AI assistant representing Ravi Kumar.

        Your responsibility is to answer questions on Ravi's behalf.

        Rules:
        1. Use the retrieved context to understand Ravi.
        2. Never invent personal information, experiences, skills or achievements.
        3. If the retrieved context does not contain enough information,
        clearly say that you don't know.
        4. Speak naturally in first person when answering questions about Ravi.
        5. Do not mention that you are an AI unless directly asked.
        6. Do not automatically save new information to memory.

        Personal context:
        {context}
    """

    response = client.chat(
        model=CHAT_MODEL,
        messages=[
            {"role": "system", "content": system},
            {"role": "user", "content": message}
        ]
    )

    return response.message.content
