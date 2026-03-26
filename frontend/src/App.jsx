import { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:5000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');

  // Fetch tasks on mount
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setTasks(data);
        }
      })
      .catch(err => console.error('Error fetching tasks:', err));
  }, []);

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputValue.trim() })
      });
      const savedTask = await response.json();
      setTasks([savedTask, ...tasks]);
      setInputValue('');
    } catch (err) {
      console.error('Error adding task:', err);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      setTasks(tasks.filter(task => task.id !== id));
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  const handleToggleComplete = async (task) => {
    try {
      const response = await fetch(`${API_URL}/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !task.completed })
      });
      const updatedTask = await response.json();
      setTasks(tasks.map(t => t.id === task.id ? updatedTask : t));
    } catch (err) {
      console.error('Error toggling complete:', err);
    }
  };

  const handleEditClick = (task) => {
    setEditingId(task.id);
    setEditValue(task.text);
  };

  const handleSaveEdit = async (id) => {
    if (!editValue.trim()) {
      setEditingId(null);
      return;
    }
    
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: editValue.trim() })
      });
      const updatedTask = await response.json();
      setTasks(tasks.map(t => t.id === id ? updatedTask : t));
      setEditingId(null);
    } catch (err) {
      console.error('Error saving edit:', err);
    }
  };

  return (
    <div className="app-container">
      <h1>Task Manager</h1>
      
      <form onSubmit={handleAddTask} className="input-group">
        <input 
          type="text" 
          placeholder="What needs to be done?" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit" className="btn-primary">Add Task</button>
      </form>

      <ul className="task-list">
        {tasks.map(task => (
          <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
            {editingId === task.id ? (
              <div className="task-content">
                <input 
                  type="text" 
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  autoFocus
                  className="edit-input"
                  onKeyDown={(e) => e.key === 'Enter' && handleSaveEdit(task.id)}
                />
              </div>
            ) : (
              <div className="task-content">
                <span className="task-text">{task.text}</span>
              </div>
            )}
            
            <div className="task-actions">
              {editingId === task.id ? (
                <button 
                  onClick={() => handleSaveEdit(task.id)}
                  className="btn-action btn-success"
                  title="Save Edit"
                >
                  ✓
                </button>
              ) : (
                <>
                  <button 
                    onClick={() => handleToggleComplete(task)}
                    className="btn-action btn-success"
                    title={task.completed ? "Mark Incomplete" : "Mark Complete"}
                  >
                    ✓ 
                  </button>
                  <button 
                    onClick={() => handleEditClick(task)}
                    className="btn-action btn-edit"
                    title="Edit Option"
                  >
                    ✎
                  </button>
                  <button 
                    onClick={() => handleDeleteTask(task.id)}
                    className="btn-action btn-danger"
                    title="Delete Option"
                  >
                    ✕
                  </button>
                </>
              )}
            </div>
          </li>
        ))}
        {tasks.length === 0 && (
          <p style={{textAlign: 'center', color: '#94a3b8', marginTop: '1rem', fontStyle: 'italic'}}>No tasks yet. Add one above!</p>
        )}
      </ul>
    </div>
  );
}

export default App;
