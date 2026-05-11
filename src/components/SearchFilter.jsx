import React from 'react';
import { useCandidates } from '../context/CandidateContext';
import { STATUSES } from '../data/candidates';

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

export default function SearchFilter() {
  const { search, setSearch, statusFilter, setStatusFilter, filtered } = useCandidates();

  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-6">
      {/* Search */}
      <div className="relative flex-1">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
          <SearchIcon />
        </span>
        <input
          type="text"
          placeholder="Search by name, email or college..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="input-field pl-10"
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            ✕
          </button>
        )}
      </div>

      {/* Status filter */}
      <div className="flex gap-2 flex-wrap sm:flex-nowrap">
        {STATUSES.map(status => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
              statusFilter === status
                ? 'bg-primary-600 text-white shadow-primary'
                : 'bg-white dark:bg-surface-dark-card border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-surface-dark-hover'
            }`}
          >
            {status}
          </button>
        ))}
      </div>
    </div>
  );
}
