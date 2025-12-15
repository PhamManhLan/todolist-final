from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from src.config.database import get_db
from src.models.user import User
from src.schemas.user import UserCreate, Token
from src.utils.jwt import create_access_token

router = APIRouter(tags=["auth"])

@router.post("/register", response_model=Token)
def register(user_data: UserCreate, db: Session = Depends(get_db)):
    new_user = User(
        username=user_data.username,
        password=user_data.password,  # Lưu plain text
        email=user_data.email,
        name=user_data.name
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    access_token = create_access_token(data={"sub": str(new_user.id)})
    return {"access_token": access_token, "token_type": "bearer"}

@router.post("/login", response_model=Token)
def login(user_data: UserCreate, db: Session = Depends(get_db)):  # ← Dùng model thay tham số riêng
    user = db.query(User).filter(User.username == user_data.username).first()
    if not user or user.password != user_data.password:  # plain text so sánh
        raise HTTPException(status_code=401, detail="Sai tài khoản hoặc mật khẩu")

    access_token = create_access_token(data={"sub": str(user.id)})
    return {"access_token": access_token, "token_type": "bearer"}