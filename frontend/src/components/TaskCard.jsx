import React from 'react';

function TaskCard({ task, onDelete, onToggle }) {
    return (
        <div className="task-card">
            <div className="task-content">
                <h3 style={{ textDecoration: task.completed ? 'line-through' : 'none', color: task.completed ? 'var(--text-muted)' : 'var(--text-main)' }}>
                    {task.title}
                </h3>
                <p>{task.description}</p>
            </div>
            <div className="task-actions">
                {task.completed ? (
                    <button className="btn btn-success" style={{ opacity: 0.5 }} onClick={() => onToggle(task)}>Done</button>
                ) : (
                    <button className="btn btn-success" onClick={() => onToggle(task)}>Complete</button>
                )}
                <button className="btn btn-danger" onClick={() => onDelete(task.id)}>Delete</button>
            </div>
        </div>
    );
}

export default TaskCard;
