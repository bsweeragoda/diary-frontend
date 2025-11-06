import React, { useEffect, useState } from 'react';
import API from '../api/axiosConfig';
import { useNavigate, useParams } from 'react-router-dom';

export default function DiaryForm() {
  const [form, setForm] = useState({ date: '', title: '', description: '', mood: 'Neutral' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const nav = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (!id) return;
    (async function () {
      setLoading(true);
      try {
        const res = await API.get('/diary');
        const item = res.data.find(x => x._id === id);
        if (!item) {
          alert('Entry not found');
          nav('/dashboard');
          return;
        }
        setForm({
          date: item.date ? new Date(item.date).toISOString().slice(0, 10) : '',
          title: item.title,
          description: item.description,
          mood: item.mood || 'Neutral'
        });
      } catch (err) {
        alert('Could not load entry');
      } finally {
        setLoading(false);
      }
    })();
  }, [id, nav]);

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const payload = { ...form };
      if (!payload.date) delete payload.date;
      if (id) {
        await API.put(`/diary/${id}`, payload);
      } else {
        await API.post('/diary', payload);
      }
      nav('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Save failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center px-4 py-10 bg-gray-50 min-h-screen">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          {id ? 'Edit Diary Entry' : "Add Today's Details"}
        </h2>

        <form onSubmit={onSubmit} className="space-y-5">
          {/* Date */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Date</label>
            <input
              name="date"
              type="date"
              value={form.date}
              onChange={onChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
          </div>

          {/* Title */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Title</label>
            <input
              name="title"
              value={form.title}
              onChange={onChange}
              required
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              placeholder="Enter a short title..."
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={onChange}
              required
              rows={6}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition resize-none"
              placeholder="Write your thoughts here..."
            />
          </div>

          {/* Mood */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Mood</label>
            <select
              name="mood"
              value={form.mood}
              onChange={onChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            >
              <option>Happy</option>
              <option>Sad</option>
              <option>Neutral</option>
              <option>Excited</option>
              <option>Tired</option>
            </select>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-lg">
              {error}
            </div>
          )}

          {/* Buttons */}
          <div className="flex items-center justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => nav('/dashboard')}
              className="text-gray-600 hover:text-gray-800 transition font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="bg-indigo-600 text-white font-medium px-5 py-2 rounded-lg shadow-md hover:bg-indigo-700 disabled:bg-indigo-400 transition"
            >
              {loading ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
