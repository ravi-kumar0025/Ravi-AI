
from uuid import uuid4

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from chat import chatting
from database import init_db, save_message, get_messages

app = FastAPI(
    title="Ravi AI",
    description="Personal AI Assistant",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.on_event("startup")
def startup():
    init_db()


class ChatRequest(BaseModel):
    message: str
    conversation_id: str | None = None


class ChatResponse(BaseModel):
    response: str
    conversation_id: str


@app.get("/")
def home():
    return {"message": "Ravi AI is running!"}


@app.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):
    conversation_id = request.conversation_id or str(uuid4())

    save_message(
        conversation_id,
        "user",
        request.message
    )

    answer = chatting(request.message)

    save_message(
        conversation_id,
        "assistant",
        answer
    )

    return ChatResponse(
        response=answer,
        conversation_id=conversation_id
    )


@app.get("/history/{conversation_id}")
def history(conversation_id: str):
    return {
        "conversation_id": conversation_id,
        "messages": get_messages(conversation_id)
    }
