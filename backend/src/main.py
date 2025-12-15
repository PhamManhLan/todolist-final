from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from src.config.database import engine, Base
from src.controllers import auth, todo

# Tạo bảng tự động khi khởi động (dev only)
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Todo App CRUD with SQLAlchemy")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/auth")
app.include_router(todo.router, prefix="/api/todos")

@app.get("/")
def home():
    return {"message": "Todo Backend với SQLAlchemy đang chạy!"}