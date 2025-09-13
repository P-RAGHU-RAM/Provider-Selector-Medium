import React, { useState } from 'react';
import axios from 'axios';
import './UploadPage.css';

const UploadPage = () => {
    const [items, setItems] = useState([{}]);
    const [attributes, setAttributes] = useState(['name']);
    const [message, setMessage] = useState({ text: '', type: '' });

    const handleAddItem = () => {
        setItems([...items, {}]);
    };

    const handleAddAttribute = () => {
        const newAttribute = prompt('Enter new attribute name:');
        if (newAttribute && !attributes.includes(newAttribute)) {
            setAttributes([...attributes, newAttribute]);
        }
    };

    const handleInputChange = (index, attr, value) => {
        const updatedItems = [...items];
        updatedItems[index] = { ...updatedItems[index], [attr]: value };
        setItems(updatedItems);
    };

    const handleUpload = async () => {
        // --- DEBUGGING STEP 1 ---
        // This will show us the exact state of your items table.
        console.log('--- Debugging Upload ---');
        console.log('1. Initial items state from table:', JSON.stringify(items, null, 2));

        const itemsToUpload = items.filter(
            (item) => item.name && typeof item.name === 'string' && item.name.trim() !== ''
        );

        // --- DEBUGGING STEP 2 ---
        // This shows us what's left after filtering out empty rows.
        console.log('2. Items after filtering for valid names:', JSON.stringify(itemsToUpload, null, 2));


        if (itemsToUpload.length === 0) {
            setMessage({ type: 'error', text: 'Please add at least one item with a name.' });
            setTimeout(() => setMessage({ text: '', type: '' }), 3000);
            return;
        }

        const formattedItems = itemsToUpload.map(item => {
            const { name, ...otherAttrs } = item;
            return { name, attributes: otherAttrs };
        });

        // --- DEBUGGING STEP 3 ---
        // This is the final data that gets sent to the server.
        console.log('3. Final data being sent to the server:', JSON.stringify(formattedItems, null, 2));

        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${userInfo.token}`,
                },
            };

            await axios.post('/api/items', formattedItems, config);

            setMessage({ type: 'success', text: 'Items uploaded successfully!' });
            setItems([{}]); // Reset form
            setTimeout(() => setMessage({ text: '', type: '' }), 3000);

        } catch (err) {
            const errorMsg = err.response?.data?.message || 'An error occurred during upload.';
            setMessage({ type: 'error', text: errorMsg });
            setTimeout(() => setMessage({ text: '', type: '' }), 3000);
        }
    };

    return (
        <div className="upload-container">
            <h2>Upload New Items</h2>
            {message.text && <div className={`message ${message.type}`}>{message.text}</div>}
            <p>Use the arrow buttons to add new items (rows) or new attributes (columns).</p>

            <div className="dynamic-table-container">
                <table className="upload-table">
                    <thead>
                        <tr>
                            {attributes.map(attr => <th key={attr}>{attr}</th>)}
                            <th className="action-cell">
                                <button onClick={handleAddAttribute} title="Add Attribute (Column)">→</button>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item, index) => (
                            <tr key={index}>
                                {attributes.map(attr => (
                                    <td key={attr}>
                                        <input
                                            type="text"
                                            placeholder={attr}
                                            value={item[attr] || ''}
                                            onChange={(e) => handleInputChange(index, attr, e.target.value)}
                                        />
                                    </td>
                                ))}
                                <td className="action-cell"></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="add-item-row">
                    <button onClick={handleAddItem} title="Add Item (Row)">↓</button>
                </div>
            </div>

            <div className="upload-actions">
                <button onClick={handleUpload} className="upload-button">Upload All Items</button>
            </div>
        </div>
    );
};

export default UploadPage;

