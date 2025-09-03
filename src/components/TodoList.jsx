import React, { useState, useEffect, useMemo } from 'react';



import EditIcon from './EditIcon';
import TrashIcon from './TrashIcon';
import EditModal from './EditModal';
import CalendarIcon from './CalendarIcon';


export default function TodoList() {
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem('tasks');
        return savedTasks ? JSON.parse(savedTasks) : [];
    });
    
    const [inputValue, setInputValue] = useState('');
    const [priority, setPriority] = useState('medium');
    const [dueDate, setDueDate] = useState('');
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [taskToEdit, setTaskToEdit] = useState(null);

    const [filter, setFilter] = useState('all'); // 'all', 'completed', 'incomplete'

    useEffect(() => { localStorage.setItem('tasks', JSON.stringify(tasks)); }, [tasks]);

    const handleAddTask = (e) => {
        e.preventDefault();
        if (inputValue.trim() === '') return;
        const newTask = { id: Date.now(), text: inputValue, completed: false, priority: priority, dueDate: dueDate };
        setTasks([...tasks, newTask]);
        setInputValue('');
        setDueDate('');
    };

    const handleToggleTask = (id) => { setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)); };
    const handleDeleteTask = (id) => { setTasks(tasks.filter(t => t.id !== id)); };
    const handleOpenModal = (task) => { setTaskToEdit(task); setIsModalOpen(true); };
    const handleCloseModal = () => setIsModalOpen(false);
    const handleUpdateTask = (id, updatedData) => { setTasks(tasks.map(t => t.id === id ? { ...t, ...updatedData } : t)); handleCloseModal(); };

    const incompleteTasks = useMemo(() => {
        const priorityOrder = { high: 1, medium: 2, low: 3 };
        return tasks
            .filter(task => !task.completed)
            .sort((a, b) => {
                if (a.dueDate && b.dueDate) {
                    if (a.dueDate < b.dueDate) return -1;
                    if (a.dueDate > b.dueDate) return 1;
                } else if (a.dueDate) { return -1; }
                  else if (b.dueDate) { return 1; }
                return priorityOrder[a.priority] - priorityOrder[b.priority];
            });
    }, [tasks]);

    const completedTasks = useMemo(() => {
        return tasks.filter(task => task.completed);
    }, [tasks]);
    
    const formatDate = (dateString) => {
        if (!dateString) return null;
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(date);
    };

    const renderTaskList = (taskList) => (
        <ul className="todo-list">
            {taskList.map(task => (
                <li key={task.id} className={`todo-item ${task.completed ? 'completed' : ''}`}>
                    <div className="task-content" onClick={() => handleToggleTask(task.id)}>
                        <span className={`priority-dot ${task.priority}`}></span>
                        <span className="task-text">{task.text}</span>
                    </div>
                    <div className="task-meta">
                         {task.dueDate && (<span className="due-date"><CalendarIcon />{formatDate(task.dueDate)}</span>)}
                        <div className="task-actions">
                            <button onClick={() => handleOpenModal(task)} className="edit-button"><EditIcon /></button>
                            <button onClick={() => handleDeleteTask(task.id)} className="delete-button"><TrashIcon /></button>
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    );


    return (
        <>
            <div className="todo-app-container">
                <div className="todo-card">
                    <h1 className="todo-title">Advanced To-Do List</h1>
                    <form onSubmit={handleAddTask} className="todo-form">
                        <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder="Add a new task..." className="todo-input" />
                        <select value={priority} onChange={(e) => setPriority(e.target.value)} className="todo-select">
                            <option value="high">High</option>
                            <option value="medium">Medium</option>
                            <option value="low">Low</option>
                        </select>
                        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="todo-date-input"/>
                        <button type="submit" className="todo-add-button">Add</button>
                    </form>

                    <div className="filter-container">
                        <button onClick={() => setFilter('all')} className={filter === 'all' ? 'active' : ''}>All Tasks</button>
                        <button onClick={() => setFilter('incomplete')} className={filter === 'incomplete' ? 'active' : ''}>Incomplete</button>
                        <button onClick={() => setFilter('completed')} className={filter === 'completed' ? 'active' : ''}>Completed</button>
                    </div>

                    {(filter === 'all' || filter === 'incomplete') && (
                        <>
                            {incompleteTasks.length > 0 ? renderTaskList(incompleteTasks) : (
                                filter !== 'completed' && <p className="no-tasks-message">You're all caught up!</p>
                            )}
                        </>
                    )}

                    {(filter === 'all' || filter === 'completed') && completedTasks.length > 0 && (
                        <>
                            <h2 className="section-title completed-title">Completed</h2>
                            {renderTaskList(completedTasks)}
                        </>
                    )}
                    
                    {filter === 'completed' && completedTasks.length === 0 && (
                        <p className="no-tasks-message">No tasks completed yet.</p>
                    )}

                </div>
            </div>
            {isModalOpen && taskToEdit && ( <EditModal task={taskToEdit} onClose={handleCloseModal} onSave={handleUpdateTask} /> )}
        </>
    );
}