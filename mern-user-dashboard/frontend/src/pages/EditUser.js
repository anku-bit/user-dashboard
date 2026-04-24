import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getUser, updateUser } from '../api';
import './UserForm.css';

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', email: '', gender: 'Male', status: 'Active' });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    getUser(id).then(res => {
      const u = res.data;
      setForm({ fullName: u.fullName, email: u.email, gender: u.gender, status: u.status });
      if (u.profilePic) setPreview(`http://localhost:5000${u.profilePic}`);
      setFetching(false);
    }).catch(() => { toast.error('User not found'); navigate('/'); });
  }, [id, navigate]);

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
      await updateUser(id, fd);
      toast.success('User updated!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    }
    setLoading(false);
  };

  if (fetching) return <div className="form-page"><div className="form-card" style={{textAlign:'center',padding:'4rem'}}><div className="spinner" style={{margin:'0 auto'}}></div></div></div>;

  return (
    <div className="form-page page-fade">
      <div className="form-card">
        <div className="form-header">
          <Link to="/" className="back-btn">← Back</Link>
          <h2>Edit User</h2>
          <p>Update the user's information below</p>
        </div>

        <form onSubmit={handleSubmit} className="user-form">
          <div className="avatar-upload">
            <div className="avatar-preview">
              {preview ? <img src={preview} alt="preview" /> : <span className="avatar-placeholder">👤</span>}
            </div>
            <label className="upload-label">
              <input type="file" accept="image/*" onChange={handleFile} hidden />
              <span className="btn btn-outline">Change Photo</span>
            </label>
          </div>

          <div className="form-grid">
            <div className={`form-field ${errors.fullName ? 'error' : ''}`}>
              <label>Full Name *</label>
              <input name="fullName" value={form.fullName} onChange={handleChange} />
              {errors.fullName && <span className="field-error">{errors.fullName}</span>}
            </div>

            <div className={`form-field ${errors.email ? 'error' : ''}`}>
              <label>Email Address *</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} />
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
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditUser;
