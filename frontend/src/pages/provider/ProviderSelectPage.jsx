import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ProviderSelectPage.css'; // Using its own stylesheet for consistency

const ProviderSelectPage = () => {
    const [itemsByProvider, setItemsByProvider] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedItems, setSelectedItems] = useState([]);
    const [message, setMessage] = useState({ text: '', type: '' });

    const fetchItems = async () => {
        try {
            setLoading(true);
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            const config = {
                headers: {
                    Authorization: `Bearer ${userInfo.token}`,
                },
            };

            // This same endpoint automatically filters out the provider's own items on the backend
            const { data } = await axios.get('/api/items', config);

            const groupedItems = data.reduce((acc, item) => {
                const providerId = item.uploadedBy._id;
                if (!acc[providerId]) {
                    acc[providerId] = {
                        providerName: item.uploadedBy.name,
                        providerContact: item.uploadedBy.email || item.uploadedBy.mobile,
                        items: [],
                    };
                }
                acc[providerId].items.push(item);
                return acc;
            }, {});

            setItemsByProvider(groupedItems);
        } catch (err) {
            setError('Failed to fetch items. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const handleCheckboxChange = (itemId) => {
        setSelectedItems(prevSelected =>
            prevSelected.includes(itemId)
                ? prevSelected.filter(id => id !== itemId)
                : [...prevSelected, itemId]
        );
    };

    const handleConfirmSelection = async () => {
        if (selectedItems.length === 0) {
            setMessage({ type: 'error', text: 'Please select at least one item.' });
            setTimeout(() => setMessage({ text: '', type: '' }), 3000);
            return;
        }

        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${userInfo.token}`,
                },
            };

            await axios.post('/api/selections', { itemIds: selectedItems }, config);

            setMessage({ type: 'success', text: 'Selection confirmed successfully!' });
            setSelectedItems([]);
            fetchItems(); // Refresh the list
            setTimeout(() => setMessage({ text: '', type: '' }), 3000);

        } catch (err) {
            const errorMsg = err.response?.data?.message || 'An error occurred while confirming selection.';
            setMessage({ type: 'error', text: errorMsg });
            setTimeout(() => setMessage({ text: '', type: '' }), 3000);
        }
    };

    const getAttributeKeys = (items) => {
        const allKeys = new Set();
        items.forEach(item => {
            if (item.attributes) {
                Object.keys(item.attributes).forEach(key => allKeys.add(key));
            }
        });
        return Array.from(allKeys);
    };

    return (
        <div>
            <h2>Select Items from Other Providers</h2>
            {message.text && <div className={`message ${message.type}`}>{message.text}</div>}
            {loading && <p>Loading items...</p>}
            {error && <p className="error-message">{error}</p>}

            {!loading && Object.keys(itemsByProvider).length === 0 && (
                <p>No items from other providers are currently available.</p>
            )}

            {Object.values(itemsByProvider).map((providerGroup, index) => {
                const attributeKeys = getAttributeKeys(providerGroup.items);
                return (
                    <div key={index} className="provider-group">
                        <h3>Provider: {providerGroup.providerName}</h3>
                        <p className="provider-contact">Contact: {providerGroup.providerContact}</p>
                        <div className="table-responsive">
                            <table className="items-table">
                                <thead>
                                    <tr>
                                        <th>Select</th>
                                        <th>Item Name</th>
                                        {attributeKeys.map(key => <th key={key}>{key}</th>)}
                                    </tr>
                                </thead>
                                <tbody>
                                    {providerGroup.items.map(item => (
                                        <tr key={item._id}>
                                            <td>
                                                <input
                                                    type="checkbox"
                                                    checked={selectedItems.includes(item._id)}
                                                    onChange={() => handleCheckboxChange(item._id)}
                                                />
                                            </td>
                                            <td>{item.name}</td>
                                            {attributeKeys.map(key => <td key={key}>{item.attributes[key] || 'N/A'}</td>)}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                );
            })}

            {!loading && Object.keys(itemsByProvider).length > 0 && (
                <div className="confirm-section">
                    <button onClick={handleConfirmSelection} className="confirm-button">
                        Confirm Selection
                    </button>
                </div>
            )}
        </div>
    );
};

export default ProviderSelectPage;

