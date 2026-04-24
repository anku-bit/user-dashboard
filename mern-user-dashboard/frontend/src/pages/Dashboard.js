import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getUsers, deleteUser, updateStatus, exportCSV } from '../api';
import './Dashboard.css';

const AVATAR_COLORS = ['#4f8ef7','#7c5cfc','#22c55e','#f59e0b','#ef4444','#ec4899','#14b8a6'];
const getColor = (name) => AVATAR_COLORS[name?.charCodeAt(0) % AVATAR_COLORS.length] || '#4f8ef7';
const initials = (name) => name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2) || '??';

function Dashboard() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [gender, setGender] = useState('All');
  const [status, setStatus] = useState('All');
  const [sort, setSort] = useState('');
  const [page, setPage] = useState(1);
  const [deleteModal, setDeleteModal] = useState(null);
  const [statusDropdown, setStatusDropdown] = useState(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getUsers({ search, gender, status, sort, page, limit: 5 });
      setUsers(res.data.users);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } catch {
      toast.error('Failed to fetch users');
    }
    setLoading(false);
  }, [search, gender, status, sort, page]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const handleSearch = () => { setSearch(searchInput); setPage(1); };
  const handleKeyDown = (e) => { if (e.key === 'Enter') handleSearch(); };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateStatus(id, newStatus);
      toast.success('Status updated');
      setStatusDropdown(null);
      fetchUsers();
    } catch { toast.error('Update failed'); }
  };

  const handleDelete = async () => {
    try {
      await deleteUser(deleteModal);
      toast.success('User deleted');
      setDeleteModal(null);
      fetchUsers();
    } catch { toast.error('Delete failed'); }
  };

  const handleSort = () => {
    if (sort === '') setSort('asc');
    else if (sort === 'asc') setSort('desc');
    else setSort('');
  };

  return (
    <div className="dashboard page-fade">
      {/* Header */}
      <div className="dash-header">
        <div>
          <h1 className="dash-title">User Management</h1>
          <p className="dash-subtitle">{total} total users registered</p>
        </div>
        <div className="dash-header-actions">
          <a href={exportCSV()} className="btn btn-outline" download>
            <span>↓</span> Export CSV
          </a>
          <Link to="/add-user" className="btn btn-primary">
            <span>+</span> Add User
          </Link>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="filters-bar">
        <div className="search-group">
          <input
            className="search-input"
            placeholder="Search by name..."
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="btn btn-primary" onClick={handleSearch}>Search</button>
        </div>

        <div className="filter-group">
          <span className="filter-label">Gender</span>
          {['All','Male','Female'].map(g => (
            <button
              key={g}
              className={`filter-btn ${gender === g ? 'active' : ''}`}
              onClick={() => { setGender(g); setPage(1); }}
            >{g}</button>
          ))}
        </div>

        <div className="filter-group">
          <span className="filter-label">Status</span>
          {['All','Active','InActive'].map(s => (
            <button
              key={s}
              className={`filter-btn ${status === s ? 'active' : ''}`}
              onClick={() => { setStatus(s); setPage(1); }}
            >{s}</button>
          ))}
        </div>

        <button className="sort-btn" onClick={handleSort} title="Sort by name">
          <span>⇅</span>
          Sort {sort === 'asc' ? '(A→Z)' : sort === 'desc' ? '(Z→A)' : ''}
        </button>
      </div>

      {/* Table */}
      <div className="table-card">
        <table className="user-table">
          <thead>
            <tr>
              <th>#</th>
              <th>User</th>
              <th>Email</th>
              <th>Gender</th>
              <th>Status</th>
              <th>Profile</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="7" className="loading-row">
                <div className="spinner"></div>
              </td></tr>
            ) : users.length === 0 ? (
              <tr><td colSpan="7" className="empty-row">No users found</td></tr>
            ) : users.map((user, i) => (
              <tr key={user._id} className="user-row">
                <td className="row-id">{(page - 1) * 5 + i + 1}</td>
                <td>
                  <div className="user-name-cell">
                    {user.profilePic ? (
                      <img src={`http://localhost:5000${user.profilePic}`} alt="" className="table-avatar" />
                    ) : (
                      <div className="table-avatar-initial" style={{ background: getColor(user.fullName) }}>
                        {initials(user.fullName)}
                      </div>
                    )}
                    <span className="user-fullname">{user.fullName}</span>
                  </div>
                </td>
                <td className="row-email">{user.email}</td>
                <td>
                  <span className={`gender-badge ${user.gender?.toLowerCase()}`}>{user.gender?.charAt(0)}</span>
                </td>
                <td>
                  <div className="status-wrapper" style={{ position: 'relative' }}>
                    <button
                      className={`status-badge ${user.status === 'Active' ? 'active' : 'inactive'}`}
                      onClick={() => setStatusDropdown(statusDropdown === user._id ? null : user._id)}
                    >
                      <span className="status-dot"></span>
                      {user.status} ▾
                    </button>
                    {statusDropdown === user._id && (
                      <div className="status-dropdown">
                        {['Active','InActive'].map(s => (
                          <div key={s} className="status-option" onClick={() => handleStatusChange(user._id, s)}>{s}</div>
                        ))}
                      </div>
                    )}
                  </div>
                </td>
                <td>
                  {user.profilePic ? (
                    <img src={`http://localhost:5000${user.profilePic}`} alt="" className="profile-thumb" />
                  ) : (
                    <div className="profile-thumb-default" style={{ background: getColor(user.fullName) }}>
                      {initials(user.fullName)}
                    </div>
                  )}
                </td>
                <td>
                  <div className="action-btns">
                    <button className="action-btn edit" onClick={() => navigate(`/edit-user/${user._id}`)} title="Edit">✎</button>
                    <button className="action-btn delete" onClick={() => setDeleteModal(user._id)} title="Delete">✕</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pages > 1 && (
        <div className="pagination">
          <button className="page-btn" onClick={() => setPage(p => Math.max(1, p-1))} disabled={page === 1}>‹</button>
          {Array.from({ length: pages }, (_, i) => (
            <button key={i+1} className={`page-btn ${page === i+1 ? 'active' : ''}`} onClick={() => setPage(i+1)}>{i+1}</button>
          ))}
          <button className="page-btn" onClick={() => setPage(p => Math.min(pages, p+1))} disabled={page === pages}>›</button>
        </div>
      )}

      {/* Delete Modal */}
      {deleteModal && (
        <div className="modal-overlay" onClick={() => setDeleteModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-icon">⚠</div>
            <h3>Delete User?</h3>
            <p>This action cannot be undone.</p>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setDeleteModal(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
