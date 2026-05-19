import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error('Failed to load tasks');
    }
  };

  const handleStatusChange = async (taskId, status) => {
    try {
      await api.patch(`/tasks/${taskId}/status`, { status });
      fetchTasks();
    } catch (err) {
      console.error('Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.error('Failed to delete task');
    }
  };

  const filteredTasks = filter === 'all' ? tasks : tasks.filter(t => t.status === filter);
  const columns = ['todo', 'in-progress', 'in-review', 'done'];

  return (
    <div>
      <div className="page-header">
        <h1>All Tasks</h1>
        <div style={{ display: 'flex', gap: '8px' }}>
          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
            style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #ddd' }}
          >
            <option value="all">All Status</option>
            {columns.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="card-grid">
        {filteredTasks.map(task => (
          <div key={task._id} className="card">
            <h3>{task.title}</h3>
            <p>{task.description || 'No description'}</p>
            {task.project && <p style={{ fontSize: '0.8rem', color: '#888' }}>Project: {task.project.name}</p>}
            <div className="card-meta">
              <span className={`badge badge-${task.status}`}>{task.status}</span>
              <span className={`badge badge-${task.priority}`}>{task.priority}</span>
            </div>
            <div style={{ marginTop: '12px', display: 'flex', gap: '8px', alignItems: 'center' }}>
              <select
                value={task.status}
                onChange={(e) => handleStatusChange(task._id, e.target.value)}
                style={{ padding: '4px 8px', borderRadius: '4px', border: '1px solid #ddd', fontSize: '0.8rem' }}
              >
                {columns.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <button className="btn btn-danger btn-sm" onClick={() => handleDelete(task._id)}>Delete</button>
            </div>
          </div>
        ))}
        {filteredTasks.length === 0 && <p>No tasks found. Create tasks within a project.</p>}
      </div>
    </div>
  );
};

export default Tasks;
