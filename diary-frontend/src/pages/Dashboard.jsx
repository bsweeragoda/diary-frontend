import React, { useEffect, useState, useCallback } from 'react';
import API from '../api/axiosConfig';
import { Link, useNavigate } from 'react-router-dom';
import DiaryCard from '../components/DiaryCard';
import { logout } from '../services/authService';

export default function Dashboard() {
  const [diaries, setDiaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const nav = useNavigate();

  const fetchDiaries = useCallback(async () => {
    try {
      const res = await API.get('/diary');
      setDiaries(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        nav('/login');
      } else {
        console.error(err);
      }
    } finally {
      setLoading(false);
    }
  }, [nav]);

  useEffect(() => { fetchDiaries(); }, [fetchDiaries]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this entry?')) return;
    try {
      await API.delete(`/diary/${id}`);
      setDiaries(prev => prev.filter(d => d._id !== id));
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Your Diary</h1>
          <p className="text-sm text-slate-500 mt-1">All your saved daily notes</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => { logout(); nav('/login'); }}
            className="inline-flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-md text-sm text-slate-700 hover:bg-slate-50 transition"
            aria-label="Logout"
          >
            Logout
          </button>

          <Link
            to="/diary/new"
            className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md text-sm hover:bg-indigo-700 transition"
            aria-label="Add today's details"
          >
            Add Today's Details
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="text-slate-500">Loading...</div>
        </div>
      ) : diaries.length === 0 ? (
        <div className="text-center py-20 text-slate-500">
          No diary entries yet. <Link to="/diary/new" className="text-indigo-600 hover:underline">Add your first entry</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {diaries.map(d => (
            <DiaryCard key={d._id} diary={d} onDelete={() => handleDelete(d._id)} />
          ))}
        </div>
      )}
    </div>
  );
}
