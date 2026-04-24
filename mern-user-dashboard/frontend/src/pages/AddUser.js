import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { createUser } from '../api';
import './UserForm.css';

function AddUser() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', email: '', gender: 'Male', status: 'Active' });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    return e;
  };

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setErrors(er => ({ ...er, [e.target.name]: '' }));
  };

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (f) { setFile(f); setPreview(URL.createObjectURL(f)); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (file) fd.append('profilePic', file);
      await createUser(fd);
      toast.success('User created!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create user');
    }
    setLoading(false);
  };

  return (
    <div className="form-page page-fade">
      <div className="form-card">
        <div className="form-header">
          <Link to="/" className="back-btn">← Back</Link>
          <h2>Add New User</h2>
          <p>Fill in the details below to create a new user account</p>
        </div>

        <form onSubmit={handleSubmit} className="user-form">
          {/* Avatar Upload */}
          <div className="avatar-upload">
            <div className="avatar-preview">
              {preview ? <img src={preview} alt="preview" /> : <span className="avatar-placeholder">👤</span>}
            </div>
            <label className="upload-label">
              <input type="file" accept="image/*" onChange={handleFile} hidden />
              <span className="btn btn-outline">Upload Photo</span>
            </label>
          </div>

          <div className="form-grid">
            <div className={`form-field ${errors.fullName ? 'error' : ''}`}>
              <label>Full Name *</label>
              <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="e.g. John Doe" />
              {errors.fullName && <span className="field-error">{errors.fullName}</span>}
            </div>

            <div className={`form-field ${errors.email ? 'error' : ''}`}>
              <label>Email Address *</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="e.g. john@email.com" />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className="form-field">
              <label>Gender</label>
              <select name="gender" value={form.gender} onChange={handleChange}>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            <div className="form-field">
              <label>Status</label>
              <select name="status" value={form.status} onChange={handleChange}>
                <option>Active</option>
                <option>InActive</option>
              </select>
            </div>
          </div>

          <div className="form-actions">
            <Link to="/" className="btn btn-outline">Cancel</Link>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Creating...' : 'Create User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddUser;
