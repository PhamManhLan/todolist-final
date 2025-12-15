import TodoItem from './TodoItem';
import { useTodo } from '../context/TodoContext';

export default function TodoList() {
  const { todos, loading, error } = useTodo();

  if (loading) return <p className="text-center py-10">Đang tải...</p>;
  if (error) return <p className="text-red-500 text-center">{error}</p>;

  return (
    <ul className="space-y-3">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
      {todos.length === 0 && (
        <p className="text-center text-gray-500 py-10">Chưa có công việc nào</p>
      )}
    </ul>
  );
}