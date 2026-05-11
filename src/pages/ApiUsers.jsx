import React, { useState, useEffect } from 'react';

function SkeletonCard() {
  return (
    <div className="card p-5 space-y-3">
      <div className="flex items-center gap-3">
        <div className="skeleton w-11 h-11 rounded-xl" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-4 w-32 rounded" />
          <div className="skeleton h-3 w-24 rounded" />
        </div>
      </div>
      <div className="skeleton h-3 w-full rounded" />
      <div className="skeleton h-3 w-3/4 rounded" />
    </div>
  );
}

export default function ApiUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 9;

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch('https://dummyjson.com/users?limit=30')
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(data => {
        setUsers(data.users);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filtered = users.filter(u =>
    `${u.firstName} ${u.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.company?.name?.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 page-enter">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-3xl font-display font-bold text-gray-900 dark:text-white">API Users</h1>
          <span className="badge bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" />
            DummyJSON Live
          </span>
        </div>
        <p className="text-gray-500 dark:text-gray-400">
          Real-time data fetched from{' '}
          <a href="https://dummyjson.com/users" target="_blank" rel="noopener noreferrer" className="text-primary-600 dark:text-primary-400 hover:underline">
            dummyjson.com/users
          </a>
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-md">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
          className="input-field pl-10"
        />
      </div>

      {/* Error */}
      {error && (
        <div className="card border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 p-5 text-red-700 dark:text-red-300 mb-6">
          <strong>Failed to fetch users:</strong> {error}
          <p className="text-sm mt-1 opacity-80">Check your internet connection and try reloading.</p>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {loading
          ? Array.from({ length: 9 }).map((_, i) => <SkeletonCard key={i} />)
          : paginated.map((user, i) => (
            <div
              key={user.id}
              className="card p-5 hover:shadow-card-hover transition-all animate-fade-in"
              style={{ animationDelay: `${i * 50}ms`, animationFillMode: 'both' }}
            >
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={user.image}
                  alt={user.firstName}
                  className="w-11 h-11 rounded-xl object-cover"
                  onError={e => { e.target.style.display = 'none'; }}
                />
                <div>
                  <h3 className="font-display font-semibold text-gray-900 dark:text-white text-sm">
                    {user.firstName} {user.lastName}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{user.company?.title}</p>
                </div>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                  <span>📧</span>
                  <span className="truncate">{user.email}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                  <span>🏢</span>
                  <span className="truncate">{user.company?.name}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                  <span>📍</span>
                  <span>{user.address?.city}, {user.address?.state}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                  <span>🎓</span>
                  <span>{user.university}</span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <span className="text-xs font-mono text-gray-400">#{user.id}</span>
                <span className={`badge text-xs ${user.role === 'admin' ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300'}`}>
                  {user.role}
                </span>
              </div>
            </div>
          ))
        }
      </div>

      {!loading && paginated.length === 0 && !error && (
        <div className="card p-12 text-center">
          <div className="text-4xl mb-3">🔍</div>
          <p className="text-gray-500 dark:text-gray-400">No users found for "{search}"</p>
        </div>
      )}

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-8">
          <button onClick={() => setPage(p => p - 1)} disabled={page === 1}
            className="px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-medium disabled:opacity-40 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
            ← Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button key={p} onClick={() => setPage(p)}
              className={`w-9 h-9 rounded-xl text-sm font-medium transition-all ${p === page ? 'bg-primary-600 text-white shadow-primary' : 'border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
              {p}
            </button>
          ))}
          <button onClick={() => setPage(p => p + 1)} disabled={page === totalPages}
            className="px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-medium disabled:opacity-40 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
