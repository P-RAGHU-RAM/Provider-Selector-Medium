import React from 'react';
import ProviderDashboard from './ProviderDashboard';
import SelectorDashboard from './SelectorDashboard';

const DashboardPage = () => {
    // Get user info from local storage
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    // Conditionally render the correct dashboard based on the user's role
    if (userInfo?.role === 'Provider') {
        return <ProviderDashboard />;
    } else if (userInfo?.role === 'Selector') {
        return <SelectorDashboard />;
    } else {
        // Handle cases where role is not defined or user is not logged in properly
        return <div>Error: User role not found. Please log in again.</div>;
    }
};

export default DashboardPage;
