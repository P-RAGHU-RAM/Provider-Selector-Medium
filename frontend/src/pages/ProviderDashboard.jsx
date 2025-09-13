import React, { useState } from 'react';
import Header from '../components/Header';
import UploadPage from './provider/UploadPage';
import ViewSelectionsPage from './provider/ViewSelectionsPage';
import ProviderSelectPage from './provider/ProviderSelectPage';
import './ProviderDashboard.css';

const ProviderDashboard = () => {
    const [activeView, setActiveView] = useState('upload'); // 'upload', 'view', 'select'

    const renderActiveView = () => {
        switch (activeView) {
            case 'upload':
                return <UploadPage />;
            case 'view':
                return <ViewSelectionsPage />;
            case 'select':
                return <ProviderSelectPage />;
            default:
                return <UploadPage />;
        }
    };

    return (
        <div>
            <Header />
            <div className="provider-dashboard">
                <nav className="provider-nav">
                    <button
                        onClick={() => setActiveView('upload')}
                        className={activeView === 'upload' ? 'active' : ''}
                    >
                        Upload Items
                    </button>
                    <button
                        onClick={() => setActiveView('view')}
                        className={activeView === 'view' ? 'active' : ''}
                    >
                        View Selections
                    </button>
                    <button
                        onClick={() => setActiveView('select')}
                        className={activeView === 'select' ? 'active' : ''}
                    >
                        Select Items
                    </button>
                </nav>
                <main className="provider-content">
                    {renderActiveView()}
                </main>
            </div>
        </div>
    );
};

export default ProviderDashboard;

