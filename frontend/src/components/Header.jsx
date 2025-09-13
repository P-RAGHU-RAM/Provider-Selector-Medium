import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
    const navigate = useNavigate();
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    // The logout handler function
    const logoutHandler = () => {
        // Remove user information from local storage
        localStorage.removeItem('userInfo');
        // Redirect the user to the login page
        navigate('/login');
    };

    return (
        <header className="header">
            <div className="header-content">
                <h1>Provider-Selector Portal</h1>
                {userInfo && (
                    <div className="header-user-info">
                        <span>Welcome, {userInfo.name} ({userInfo.role})</span>
                        {/* The new logout button */}
                        <button onClick={logoutHandler} className="logout-button">
                            Logout
                        </button>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;

