from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from src.config.database import get_db
from src.models.todo import Todo
from src.schemas.todo import TodoCreate, TodoOut, TodoUpdate
from src.middlewares.auth import get_current_user

router = APIRouter(tags=["todos"])

@router.get("/", response_model=list[TodoOut])
def get_todos(current_user: int = Depends(get_current_user), db: Session = Depends(get_db)):
    todos = db.query(Todo).filter(Todo.user_id == current_user).order_by(Todo.created_at.desc()).all()
    return todos

@router.post("/", response_model=TodoOut, status_code=201)
def create_todo(todo: TodoCreate, current_user: int = Depends(get_current_user), db: Session = Depends(get_db)):
    new_todo = Todo(**todo.dict(), user_id=current_user)
    db.add(new_todo)
    db.commit()
    db.refresh(new_todo)
    return new_todo

@router.put("/{todo_id}", response_model=TodoOut)
def update_todo(todo_id: int, todo_update: TodoUpdate, current_user: int = Depends(get_current_user), db: Session = Depends(get_db)):
    todo = db.query(Todo).filter(Todo.id == todo_id, Todo.user_id == current_user).first()
    if not todo:
        raise HTTPException(status_code=404, detail="Không tìm thấy todo")

    update_data = todo_update.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(todo, key, value)

    db.commit()
    db.refresh(todo)
    return todo

@router.delete("/{todo_id}", status_code=200)
def delete_todo(todo_id: int, current_user: int = Depends(get_current_user), db: Session = Depends(get_db)):
    todo = db.query(Todo).filter(Todo.id == todo_id, Todo.user_id == current_user).first()
    if not todo:
        raise HTTPException(status_code=404, detail="Không tìm thấy todo")

    db.delete(todo)
    db.commit()
    return {"message": "Xóa thành công"}