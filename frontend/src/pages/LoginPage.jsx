import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
// This line imports the CSS and is the primary fix.
import './LoginPage.css';

const LoginPage = () => {
    const [emailOrMobile, setEmailOrMobile] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState({ text: '', type: '' });
    const navigate = useNavigate();

    useEffect(() => {
        if (localStorage.getItem('userInfo')) {
            navigate('/dashboard');
        }
    }, [navigate]);

    const submitHandler = async (e) => {
        e.preventDefault();
        setMessage({ text: '', type: '' });
        try {
            const { data } = await axios.post('/api/users/login', { emailOrMobile, password });
            setMessage({ type: 'success', text: 'Login successful! Redirecting...' });
            localStorage.setItem('userInfo', JSON.stringify(data));
            setTimeout(() => navigate('/dashboard'), 1500);
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'An error occurred during login.';
            setMessage({ type: 'error', text: errorMsg });
            setTimeout(() => setMessage({ text: '', type: '' }), 3000);
        }
    };

    return (
        // Corrected class names to match your CSS file
        <div className="login-container">
            <div className="login-form">
                <h2>Login</h2>
                {message.text && <div className={`message-${message.type}`}>{message.text}</div>}
                <form onSubmit={submitHandler}>
                    <div className="form-group">
                        <label>Email or Mobile</label>
                        <input
                            type="text"
                            value={emailOrMobile}
                            onChange={(e) => setEmailOrMobile(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="login-button">Login</button>
                </form>
                <div className="switch-page">
                    Don't have an account? <Link to="/">Sign Up</Link>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;

