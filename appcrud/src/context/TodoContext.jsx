// src/context/TodoContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const TodoContext = createContext();

const API_BASE = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Tự động thêm token vào header nếu có
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Xử lý lỗi 401 → tự động logout
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.get('/todos');
      setTodos(res.data);
      setUser({ loggedIn: true });
    } catch (err) {
      setError(err.response?.data?.detail || 'Lỗi tải danh sách công việc');
      if (err.response?.status === 401) setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (localStorage.getItem('token')) {
      fetchTodos();
    } else {
      setLoading(false);
    }
  }, []);

  const addTodo = async (title) => {
    if (!title.trim()) return;

    const tempTodo = { title: title.trim(), completed: false };
    setTodos((prev) => [tempTodo, ...prev]);

    try {
      const res = await api.post('/todos', { title: title.trim() });
      setTodos((prev) => prev.map((t) => (t === tempTodo ? res.data : t)));
    } catch (err) {
      setError('Thêm thất bại');
      fetchTodos();
    }
  };

  const updateTodo = async (id, updates) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );

    try {
      await api.put(`/todos/${id}`, updates);
    } catch (err) {
      setError('Cập nhật thất bại');
      fetchTodos();
    }
  };

  const deleteTodo = async (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));

    try {
      await api.delete(`/todos/${id}`);
    } catch (err) {
      setError('Xóa thất bại');
      fetchTodos();
    }
  };

const register = async (username, password, email = null, name = null) => {
  try {
    const res = await axios.post(`${API_BASE}/auth/register`, {
      username,
      password,
      email,
      name,
    });
    localStorage.setItem('token', res.data.access_token);
    setUser({ username, name, email });
    await fetchTodos();
    return { success: true };
  } catch (err) {
    let errorMessage = 'Đăng ký thất bại';
    if (err.response?.data?.detail) {
      errorMessage = err.response.data.detail;
      if (Array.isArray(errorMessage)) {
        errorMessage = errorMessage.map(e => e.msg || e.message).join(', ');
      }
    }
    return { success: false, message: errorMessage };
  }
};

const login = async (username, password) => {
  try {
    const res = await axios.post(`${API_BASE}/auth/login`, {
      username,
      password,
    });
    localStorage.setItem('token', res.data.access_token);
    setUser({ username });
    await fetchTodos();
    return { success: true };
  } catch (err) {
    let errorMessage = 'Sai tài khoản hoặc mật khẩu';
    if (err.response?.data?.detail) {
      errorMessage = err.response.data.detail;
      if (Array.isArray(errorMessage)) {
        errorMessage = errorMessage.map(e => e.msg || e.message).join(', ');
      }
    }
    return { success: false, message: errorMessage };
  }
};

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setTodos([]);
    window.location.href = '/';
  };

  return (
    <TodoContext.Provider
      value={{
        todos,
        loading,
        error,
        user,
        addTodo,
        updateTodo,
        deleteTodo,
        refetch: fetchTodos,
        login,
        register,
        logout,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export const useTodo = () => useContext(TodoContext);