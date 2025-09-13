import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ViewSelectionsPage.css';

const ViewSelectionsPage = () => {
    const [selections, setSelections] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [viewMode, setViewMode] = useState('byItem'); // 'byItem' or 'byClient'

    useEffect(() => {
        const fetchSelections = async () => {
            try {
                setLoading(true);
                const userInfo = JSON.parse(localStorage.getItem('userInfo'));
                const config = {
                    headers: {
                        Authorization: `Bearer ${userInfo.token}`,
                    },
                };

                const { data } = await axios.get('/api/selections/my', config);
                setSelections(data);
            } catch (err) {
                setError('Failed to fetch selections.');
            } finally {
                setLoading(false);
            }
        };

        fetchSelections();
    }, []);

    const renderByItem = () => {
        const itemsMap = new Map();
        selections.forEach(sel => {
            sel.items.forEach(item => {
                if (!itemsMap.has(item._id)) {
                    itemsMap.set(item._id, { ...item, selectors: [] });
                }
                itemsMap.get(item._id).selectors.push(sel.selector);
            });
        });
        const itemsArray = Array.from(itemsMap.values());

        return (
            <table className="selections-table">
                <thead>
                    <tr>
                        <th>Item Name</th>
                        <th>Attributes</th>
                        <th>Selected By</th>
                    </tr>
                </thead>
                <tbody>
                    {itemsArray.map(item => (
                        <tr key={item._id}>
                            <td>{item.name}</td>
                            <td>
                                {Object.entries(item.attributes).map(([key, value]) => (
                                    <div key={key}><strong>{key}:</strong> {value}</div>
                                ))}
                            </td>
                            <td>
                                {item.selectors.map(selector => (
                                    <div key={selector._id} className="selector-info">
                                        {selector.name} ({selector.email || selector.mobile})
                                    </div>
                                ))}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        );
    };

    const renderByClient = () => {
        const clientsMap = new Map();
        selections.forEach(sel => {
            const selectorId = sel.selector._id;
            if (!clientsMap.has(selectorId)) {
                clientsMap.set(selectorId, { ...sel.selector, items: [] });
            }
            clientsMap.get(selectorId).items.push(...sel.items);
        });
        const clientsArray = Array.from(clientsMap.values());

        return (
            <table className="selections-table">
                <thead>
                    <tr>
                        <th>Client Name</th>
                        <th>Contact</th>
                        <th>Items Selected</th>
                    </tr>
                </thead>
                <tbody>
                    {clientsArray.map(client => (
                        <tr key={client._id}>
                            <td>{client.name}</td>
                            <td>{client.email || client.mobile}</td>
                            <td>
                                {client.items.map(item => (
                                    <div key={item._id} className="item-info">
                                        <strong>{item.name}</strong>
                                        <small>
                                            {Object.entries(item.attributes).map(([k, v]) => `${k}: ${v}`).join(', ')}
                                        </small>
                                    </div>
                                ))}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        );
    };

    return (
        <div className="view-selections-container">
            <h2>View Selections</h2>
            <div className="view-toggle">
                <button onClick={() => setViewMode('byItem')} className={viewMode === 'byItem' ? 'active' : ''}>
                    View by Item
                </button>
                <button onClick={() => setViewMode('byClient')} className={viewMode === 'byClient' ? 'active' : ''}>
                    View by Client
                </button>
            </div>

            {loading && <p>Loading selections...</p>}
            {error && <p className="error-message">{error}</p>}

            {!loading && selections.length === 0 && (
                <p>No items have been selected yet.</p>
            )}

            {!loading && selections.length > 0 && (
                <div className="table-responsive">
                    {viewMode === 'byItem' ? renderByItem() : renderByClient()}
                </div>
            )}
        </div>
    );
};

export default ViewSelectionsPage;

