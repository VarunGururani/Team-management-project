import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', priority: 'medium' });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await api.get('/projects');
      setProjects(res.data);
    } catch (err) {
      console.error('Failed to load projects');
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/projects', form);
      setShowModal(false);
      setForm({ name: '', description: '', priority: 'medium' });
      fetchProjects();
    } catch (err) {
      console.error('Failed to create project');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      await api.delete(`/projects/${id}`);
      fetchProjects();
    } catch (err) {
      console.error('Failed to delete project');
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Projects</h1>
        <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}>
          + New Project
        </button>
      </div>

      <div className="card-grid">
        {projects.map(project => (
          <div key={project._id} className="card">
            <h3><Link to={`/projects/${project._id}`}>{project.name}</Link></h3>
            <p>{project.description || 'No description'}</p>
            <div className="card-meta">
              <span className={`badge badge-${project.status}`}>{project.status}</span>
              <span className={`badge badge-${project.priority}`}>{project.priority}</span>
            </div>
            <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
              <Link to={`/projects/${project._id}`} className="btn btn-primary btn-sm">View</Link>
              <button className="btn btn-danger btn-sm" onClick={() => handleDelete(project._id)}>Delete</button>
            </div>
          </div>
        ))}
        {projects.length === 0 && <p>No projects yet. Click "+ New Project" to get started.</p>}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Create Project</h2>
            <form onSubmit={handleCreate}>
              <div className="form-group">
                <label>Project Name</label>
                <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea rows="3" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Priority</label>
                <select value={form.priority} onChange={e => setForm({...form, priority: e.target.value})}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="submit" className="btn btn-success">Create</button>
                <button type="button" className="btn" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
