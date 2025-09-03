import React, { useState } from 'react';


const EditModal = ({ task, onClose, onSave }) => {
    const [editedText, setEditedText] = useState(task.text);
    const [editedPriority, setEditedPriority] = useState(task.priority);
    const [editedDueDate, setEditedDueDate] = useState(task.dueDate);

    const handleSave = (e) => {
        e.preventDefault();
        if (editedText.trim()) {
            onSave(task.id, { text: editedText, priority: editedPriority, dueDate: editedDueDate });
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <h2>Edit Task</h2>
                <form onSubmit={handleSave} className="modal-form">
                    <label>Task Description</label>
                    <input type="text" value={editedText} onChange={(e) => setEditedText(e.target.value)} className="modal-input" autoFocus />
                    
                    <label>Priority</label>
                    <select value={editedPriority} onChange={(e) => setEditedPriority(e.target.value)} className="modal-input">
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>

                    <label>Due Date</label>
                    <input type="date" value={editedDueDate} onChange={(e) => setEditedDueDate(e.target.value)} className="modal-input" />
                    
                    <div className="modal-actions">
                        <button type="button" onClick={onClose} className="modal-button cancel">Cancel</button>
                        <button type="submit" className="modal-button save">Save</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditModal;