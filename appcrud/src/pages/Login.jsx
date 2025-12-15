import { useState } from 'react';
import { useTodo } from '../context/TodoContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const { login } = useTodo();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const result = await login(username, password);
    setLoading(false);

    if (result.success) {
        setMessage('Đăng nhập thành công! Đang chuyển hướng...');
        setTimeout(() => navigate('/todos'), 1000);
    } else {
        setMessage('Lỗi: ' + result.message);
    }
    };

    return (
    <div className="max-w-md mx-auto mt-20 bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-center mb-8">Đăng nhập</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
        <input
            type="text"
            placeholder="Tài khoản (username)"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
            type="password"
            placeholder="Mật khẩu"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-3 border rounded-lg focus-outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:opacity-70"
        >
            {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
        </button>
        </form>

        {message && (
        <p className={`text-center mt-4 ${message.includes('thành công') ? 'text-green-600' : 'text-red-600'}`}>
            {message}
        </p>
        )}

        <p className="text-center mt-6">
        Chưa có tài khoản? <Link to="/register" className="text-blue-600 hover:underline">Đăng ký ngay</Link>
        </p>
    </div>
    );
}