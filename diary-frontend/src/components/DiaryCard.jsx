import React from 'react';
import { Link } from 'react-router-dom';

export default function DiaryCard({ diary, onDelete }) {
  const short = diary.description?.length > 150
    ? diary.description.slice(0, 150) + '...'
    : diary.description;
  const date = diary.date ? new Date(diary.date).toLocaleDateString() : '';

  return (
    <article className="bg-white border border-slate-100 rounded-lg shadow-sm p-4 flex flex-col h-full">
      <header className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-medium text-slate-800">{diary.title}</h3>
          <p className="text-xs text-slate-500 mt-1">{date} • <span className="capitalize">{diary.mood}</span></p>
        </div>
      </header>

      <p className="text-slate-700 mt-3 flex-grow">{short}</p>

      <footer className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link to={`/diary/edit/${diary._id}`} className="text-sm px-3 py-1 border border-indigo-600 text-indigo-600 rounded hover:bg-indigo-50">Edit</Link>
          <button onClick={onDelete} className="text-sm px-3 py-1 border border-rose-500 text-rose-600 rounded hover:bg-rose-50">Delete</button>
        </div>
        <span className="text-xs text-slate-400">{new Date(diary.createdAt).toLocaleString()}</span>
      </footer>
    </article>
  );
}
