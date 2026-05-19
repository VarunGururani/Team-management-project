import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ projects: 0, tasks: 0, completed: 0, inProgress: 0 });
  const [recentTasks, setRecentTasks] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsRes, tasksRes] = await Promise.all([
          api.get('/projects'),
          api.get('/tasks')
        ]);

        const tasks = tasksRes.data;
        setStats({
          projects: projectsRes.data.length,
          tasks: tasks.length,
          completed: tasks.filter(t => t.status === 'done').length,
          inProgress: tasks.filter(t => t.status === 'in-progress').length
        });
        setRecentTasks(tasks.slice(0, 5));
      } catch (err) {
        console.error('Failed to load dashboard data');
      }
    };
    fetchData();
  }, []);

  return (
    <div className="dashboard">
      <h1>Welcome back, {user?.name}!</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>{stats.projects}</h3>
          <p>Total Projects</p>
        </div>
        <div className="stat-card">
          <h3>{stats.tasks}</h3>
          <p>Total Tasks</p>
        </div>
        <div className="stat-card">
          <h3>{stats.inProgress}</h3>
          <p>In Progress</p>
        </div>
        <div className="stat-card">
          <h3>{stats.completed}</h3>
          <p>Completed</p>
        </div>
      </div>

      <div className="page-header">
        <h2>Recent Tasks</h2>
        <Link to="/tasks" className="btn btn-primary btn-sm">View All</Link>
      </div>

      <div className="card-grid">
        {recentTasks.map(task => (
          <div key={task._id} className="card">
            <h3>{task.title}</h3>
            <p>{task.description || 'No description'}</p>
            <div className="card-meta">
              <span className={`badge badge-${task.status}`}>{task.status}</span>
              <span className={`badge badge-${task.priority}`}>{task.priority}</span>
            </div>
          </div>
        ))}
        {recentTasks.length === 0 && <p>No tasks yet. Create a project and start adding tasks!</p>}
      </div>
    </div>
  );
};

export default Dashboard;
