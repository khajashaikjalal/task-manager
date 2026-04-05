import React, { useState, useEffect } from 'react';
import TaskCard from './components/TaskCard';

function App() {
    const [tasks, setTasks] = useState([]);
    const [newTaskTitle, setNewTaskTitle] = useState('');

    // 1. READ: Fetch all tasks from the backend when the app loads
    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/tasks');
            const data = await response.json();
            setTasks(data); // Put the real data from Spring Boot into React's memory
        } catch (error) {
            console.error("Failed to fetch tasks. Is the Spring Boot server running?", error);
        }
    };

    // 2. CREATE: Add a new task to the database
    const handleAddTask = async (e) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;

        try {
            const response = await fetch('http://localhost:8080/api/tasks', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: newTaskTitle,
                    description: 'Added from the React web interface!',
                    completed: false
                })
            });
            if (response.ok) {
                setNewTaskTitle('');
                fetchTasks(); // Instantly refresh the visual list from the database
            }
        } catch (error) {
            console.error("Failed to create task:", error);
        }
    };

    // 3. DELETE: Remove a task
    const handleDeleteTask = async (id) => {
        try {
            await fetch(`http://localhost:8080/api/tasks/${id}`, { method: 'DELETE' });
            fetchTasks(); // Refresh the list
        } catch (error) {
            console.error("Failed to delete task:", error);
        }
    };

    // 4. UPDATE: Toggle complete status
    const handleToggleComplete = async (task) => {
        try {
            await fetch(`http://localhost:8080/api/tasks/${task.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...task,
                    completed: !task.completed
                })
            });
            fetchTasks(); // Refresh the list
        } catch (error) {
            console.error("Failed to update task:", error);
        }
    };

    return (
        <div className="app-container">
            <header className="header">
                <h1>Task Manager</h1>
                <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Full Stack Connected!</p>
            </header>

            <form onSubmit={handleAddTask} style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <input
                    type="text"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="What needs to be done?"
                    style={{ padding: '0.75rem', borderRadius: '8px', border: 'none', flexGrow: 1, outline: 'none' }}
                />
                <button type="submit" className="btn">
                    + Add
                </button>
            </form>

            <div className="task-list">
                {tasks.map(task => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        onDelete={handleDeleteTask}
                        onToggle={handleToggleComplete}
                    />
                ))}
                {tasks.length === 0 && <p style={{ textAlign: 'center' }}>No tasks found. Create one!</p>}
            </div>
        </div>
    );
}

export default App;
