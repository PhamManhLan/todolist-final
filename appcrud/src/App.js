import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TodoProvider } from './context/TodoContext';
import Layout from './layout/Layout';
import Home from './pages/Home';
import Todos from './pages/Todos';
import NotFound from './pages/NotFound';
import Login from './pages/Login';
import Register from './pages/Register'

export default function App() {
  return (
    <TodoProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/todos" element={<Todos />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TodoProvider>
  );
}