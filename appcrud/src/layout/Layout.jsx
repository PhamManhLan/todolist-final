import { Outlet, Link } from 'react-router-dom';
import { useTodo } from '../context/TodoContext';

export default function Layout() {
  const { user, logout } = useTodo();

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-600 text-white p-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Todo App CRUD</h1>
          <nav className="flex items-center gap-6">
            <Link to="/" className="hover:underline">Home</Link>
            <Link to="/todos" className="hover:underline">Todos</Link>

            {user ? (
              <>
                <span className="font-medium">Xin chào!</span>
                <button
                  onClick={logout}
                  className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
                >
                  Đăng xuất
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:underline">Đăng nhập</Link>
                <Link to="/register" className="hover:underline">Đăng ký</Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto p-6">
        <Outlet />
      </main>
    </div>
  );
}