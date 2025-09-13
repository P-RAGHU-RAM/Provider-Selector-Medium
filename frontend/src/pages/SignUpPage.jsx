import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom'; // Import Link
import './SignUpPage.css';

const SignUpPage = () => {
    // ... existing states ...
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [mobile, setMobile] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState('Selector');
    const [message, setMessage] = useState('');


    const submitHandler = async (e) => {
        // ... existing submit handler logic ...
        e.preventDefault();
        setMessage('');

        if (password !== confirmPassword) {
            setMessage('Passwords do not match');
            return;
        }
        if (!email && !mobile) {
            setMessage('Please provide either an email or a mobile number.');
            return;
        }

        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                },
            };
            const userData = { name, email, mobile, password, role };
            await axios.post('/api/users/register', userData, config);
            setMessage('Registration successful! Please log in.');
            setTimeout(() => {
                window.location.href = '/login';
            }, 2000);
        } catch (error) {
            setMessage(error.response?.data?.message || 'An error occurred. Please try again.');
        }
    };

    return (
        <div className="signup-container">
            <form className="signup-form" onSubmit={submitHandler}>
                <h2>Create Account</h2>

                {message && <p className={message.includes('successful') ? 'message-success' : 'message-error'}>{message}</p>}

                {/* ... existing form inputs ... */}
                <div className="form-group">
                    <label>Full Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Email Address</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label>Mobile Number</label>
                    <input
                        type="tel"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                    />
                </div>
                <p className="form-note">At least one of Email or Mobile is required.</p>
                <div className="form-group">
                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Confirm Password</label>
                    <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group-role">
                    <label>Select Your Role:</label>
                    <div>
                        <input
                            type="radio"
                            id="selector"
                            name="role"
                            value="Selector"
                            checked={role === 'Selector'}
                            onChange={(e) => setRole(e.target.value)}
                        />
                        <label htmlFor="selector">Selector (You will select items)</label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            id="provider"
                            name="role"
                            value="Provider"
                            checked={role === 'Provider'}
                            onChange={(e) => setRole(e.target.value)}
                        />
                        <label htmlFor="provider">Provider (You will upload items)</label>
                    </div>
                </div>


                <button type="submit" className="signup-button">Sign Up</button>
                {/* Add a link to the login page */}
                <div className="switch-page">
                    Already have an account? <Link to="/login">Login</Link>
                </div>
            </form>
        </div>
    );
};

export default SignUpPage;

